import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { DATA_VERSION, STORAGE_KEY, seedState } from '../data/seed';

const DemoContext = createContext(null);

export const round2 = (value) => Math.round((Number(value) + Number.EPSILON) * 100) / 100;

const normalizeState = (raw) => {
  const base = seedState();

  if (!raw || typeof raw !== 'object' || raw.version !== DATA_VERSION) {
    return base;
  }

  // Merge defensively so an older saved snapshot cannot break the demo.
  return {
    ...base,
    ...raw,
    products: Array.isArray(raw.products) ? raw.products : base.products,
    categories: Array.isArray(raw.categories) ? raw.categories : base.categories,
    subcategories: Array.isArray(raw.subcategories) ? raw.subcategories : base.subcategories,
    addOns: Array.isArray(raw.addOns) ? raw.addOns : base.addOns,
    deliveryZones: Array.isArray(raw.deliveryZones) ? raw.deliveryZones : base.deliveryZones,
    locations: Array.isArray(raw.locations) ? raw.locations : base.locations,
    customers: Array.isArray(raw.customers) ? raw.customers : base.customers,
    orders: Array.isArray(raw.orders) ? raw.orders : base.orders,
    cart: Array.isArray(raw.cart) ? raw.cart : [],
    favorites: Array.isArray(raw.favorites) ? raw.favorites : [],
    messages: Array.isArray(raw.messages) ? raw.messages : [],
    reservations: Array.isArray(raw.reservations) ? raw.reservations : [],
    session: raw.session ?? null,
  };
};

const readStorage = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? normalizeState(JSON.parse(raw)) : seedState();
  } catch {
    return seedState();
  }
};

const lineKey = (productId, addOnIds, variant) =>
  `${productId}::${[...addOnIds].sort().join(',')}::${variant || ''}`;

const nextOrderId = (orders) => {
  const highest = orders.reduce((max, order) => {
    const numeric = Number(String(order.id).replace(/\D/g, ''));
    return Number.isFinite(numeric) ? Math.max(max, numeric) : max;
  }, 1041);
  return `SN-${highest + 1}`;
};

export function DemoProvider({ children }) {
  const [state, setState] = useState(readStorage);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage can be unavailable (private mode); the demo still works in memory.
    }
  }, [state]);

  useEffect(() => {
    const onStorage = (event) => {
      if (event.key !== STORAGE_KEY || !event.newValue) return;
      try {
        setState(normalizeState(JSON.parse(event.newValue)));
      } catch {
        /* ignore malformed external writes */
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const notify = useCallback((message, tone = 'success') => {
    window.clearTimeout(toastTimer.current);
    setToast({ message, tone, id: Date.now() });
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  const api = useMemo(() => {
    const productById = (id) => state.products.find((product) => product.id === id);
    const addOnById = (id) => state.addOns.find((addOn) => addOn.id === id);
    const categoryById = (id) => state.categories.find((category) => category.id === id);
    const subcategoryById = (id) => state.subcategories.find((sub) => sub.id === id);

    const applicableAddOns = (product) => {
      if (!product) return [];
      return state.addOns.filter((addOn) => {
        if (addOn.scope === 'global') return true;
        if (addOn.scope === 'category') return addOn.categoryId === product.categoryId;
        if (addOn.scope === 'subcategory') return addOn.subcategoryId === product.subcategoryId;
        if (addOn.scope === 'product') return addOn.productId === product.id;
        return false;
      });
    };

    const resolveLine = (line) => {
      const product = productById(line.productId);
      if (!product) return null;
      const chosen = (line.addOnIds || []).map(addOnById).filter(Boolean);
      const addOnTotal = chosen.reduce((sum, addOn) => sum + Number(addOn.price), 0);
      const unitPrice = round2(Number(product.price) - Number(product.discountPrice || 0) + addOnTotal);
      return {
        ...line,
        product,
        addOns: chosen,
        unitPrice,
        total: round2(unitPrice * line.qty),
      };
    };

    const cartLines = state.cart.map(resolveLine).filter(Boolean);
    const subtotal = round2(cartLines.reduce((sum, line) => sum + line.total, 0));
    const cartCount = cartLines.reduce((sum, line) => sum + line.qty, 0);

    const addToCart = ({ productId, qty = 1, addOnIds = [], variant = '' }) => {
      const product = productById(productId);
      if (!product) return { ok: false, message: 'Product not found.' };
      if (product.stock <= 0) return { ok: false, message: `${product.name} is sold out right now.` };

      let result = { ok: true };
      setState((prev) => {
        const key = lineKey(productId, addOnIds, variant);
        const existing = prev.cart.find(
          (line) => lineKey(line.productId, line.addOnIds || [], line.variant) === key,
        );
        const alreadyInCart = prev.cart
          .filter((line) => line.productId === productId)
          .reduce((sum, line) => sum + line.qty, 0);
        const available = Math.max(0, product.stock - alreadyInCart);

        if (available <= 0) {
          result = { ok: false, message: `Only ${product.stock} of ${product.name} available.` };
          return prev;
        }

        const accepted = Math.min(qty, available);
        if (accepted < qty) {
          result = { ok: true, message: `Added ${accepted} — only ${product.stock} in stock.` };
        }

        if (existing) {
          return {
            ...prev,
            cart: prev.cart.map((line) =>
              line.id === existing.id ? { ...line, qty: line.qty + accepted } : line,
            ),
          };
        }

        return {
          ...prev,
          cart: [
            ...prev.cart,
            {
              id: `line-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              productId,
              qty: accepted,
              addOnIds: [...addOnIds].sort(),
              variant,
            },
          ],
        };
      });
      return result;
    };

    const updateLine = (lineId, patch) => {
      setState((prev) => ({
        ...prev,
        cart: prev.cart.map((line) => {
          if (line.id !== lineId) return line;
          const nextQty = patch.qty ?? line.qty;
          const product = prev.products.find((item) => item.id === line.productId);
          const capped = Math.max(1, Math.min(nextQty, product?.stock ?? nextQty));
          return {
            ...line,
            ...patch,
            qty: capped,
            addOnIds: patch.addOnIds ? [...patch.addOnIds].sort() : line.addOnIds,
          };
        }),
      }));
    };

    const removeLine = (lineId) =>
      setState((prev) => ({ ...prev, cart: prev.cart.filter((line) => line.id !== lineId) }));

    const clearCart = () => setState((prev) => ({ ...prev, cart: [] }));

    const toggleFavorite = (productId) => {
      setState((prev) => ({
        ...prev,
        favorites: prev.favorites.includes(productId)
          ? prev.favorites.filter((id) => id !== productId)
          : [...prev.favorites, productId],
      }));
    };

    const login = ({ name, email }) => {
      const cleanEmail = String(email || '').trim().toLowerCase();
      const cleanName = String(name || '').trim() || cleanEmail.split('@')[0] || 'Guest';
      const existing = state.customers.find((customer) => customer.email.toLowerCase() === cleanEmail);
      setState((prev) => ({
        ...prev,
        session: { name: existing?.name ?? cleanName, email: cleanEmail, demo: true },
        customers: existing
          ? prev.customers
          : [
              ...prev.customers,
              {
                id: `c-${Date.now()}`,
                name: cleanName,
                email: cleanEmail,
                phone: '',
                joined: new Date().toISOString().slice(0, 10),
              },
            ],
      }));
    };

    const logout = () => setState((prev) => ({ ...prev, session: null }));

    const placeOrder = ({ customer, fulfillment, payment, zoneId, notes }) => {
      const lines = state.cart
        .map(resolveLine)
        .filter(Boolean);
      if (!lines.length) return { ok: false, message: 'Your cart is empty.' };

      const soldOut = lines.find((line) => line.product.stock < line.qty);
      if (soldOut) {
        return { ok: false, message: `Only ${soldOut.product.stock} of ${soldOut.product.name} left. Update your cart.` };
      }

      const zone = state.deliveryZones.find((item) => item.id === zoneId);
      const deliveryFee = fulfillment === 'pickup' ? 0 : Number(zone?.fee || 0);
      const orderSubtotal = round2(lines.reduce((sum, line) => sum + line.total, 0));
      const total = round2(orderSubtotal + deliveryFee);

      if (fulfillment === 'delivery' && zone && orderSubtotal < zone.minOrder) {
        return {
          ok: false,
          message: `${zone.name} delivery needs a minimum order of EGP ${zone.minOrder}.`,
        };
      }

      const order = {
        id: nextOrderId(state.orders),
        createdAt: new Date().toISOString(),
        customer,
        items: lines.map((line) => ({
          productId: line.productId,
          name: line.product.name,
          image: line.product.image,
          basePrice: line.product.price,
          price: line.unitPrice,
          qty: line.qty,
          variant: line.variant,
          addOns: line.addOns.map((addOn) => ({ id: addOn.id, name: addOn.name, price: addOn.price })),
        })),
        subtotal: orderSubtotal,
        deliveryFee,
        total,
        payment,
        fulfillment,
        zoneId: fulfillment === 'pickup' ? '' : zoneId,
        notes: notes || '',
        status: 'pending',
        demo: true,
      };

      setState((prev) => ({
        ...prev,
        orders: [order, ...prev.orders],
        products: prev.products.map((product) => {
          const bought = lines.find((line) => line.productId === product.id);
          return bought
            ? { ...product, stock: Math.max(0, product.stock - bought.qty) }
            : product;
        }),
        cart: [],
      }));

      return { ok: true, order };
    };

    const updateOrderStatus = (orderId, status) => {
      setState((prev) => {
        const order = prev.orders.find((item) => item.id === orderId);
        if (!order || order.status === status) return prev;

        let products = prev.products;
        const restore = order.status === 'cancelled' && status !== 'cancelled';
        const restock = status === 'cancelled' && order.status !== 'cancelled';

        if (restock || restore) {
          products = products.map((product) => {
            const line = order.items.find((item) => item.productId === product.id);
            if (!line) return product;
            const delta = restock ? line.qty : -line.qty;
            return { ...product, stock: Math.max(0, product.stock + delta) };
          });
        }

        return {
          ...prev,
          products,
          orders: prev.orders.map((item) => (item.id === orderId ? { ...item, status } : item)),
        };
      });
    };

    const saveProduct = (draft) => {
      const isEdit = Boolean(draft.id);
      const id = draft.id || `custom-${Date.now()}`;
      setState((prev) => {
        const next = { ...draft, id, price: Number(draft.price), discountPrice: draft.discountPrice ? Number(draft.discountPrice) : null, stock: Number(draft.stock) };
        return {
          ...prev,
          products: isEdit
            ? prev.products.map((product) => (product.id === id ? { ...product, ...next } : product))
            : [{ ...next, rating: 5, reviewCount: 0, calories: 0, prepTime: 5, variants: [] }, ...prev.products],
        };
      });
    };

    const deleteProduct = (productId) => {
      setState((prev) => ({
        ...prev,
        products: prev.products.filter((product) => product.id !== productId),
        cart: prev.cart.filter((line) => line.productId !== productId),
      }));
    };

    const adjustStock = (productId, delta) => {
      setState((prev) => ({
        ...prev,
        products: prev.products.map((product) =>
          product.id === productId ? { ...product, stock: Math.max(0, product.stock + delta) } : product,
        ),
      }));
    };

    const setStock = (productId, stock) => {
      setState((prev) => ({
        ...prev,
        products: prev.products.map((product) =>
          product.id === productId ? { ...product, stock: Math.max(0, Number(stock) || 0) } : product,
        ),
      }));
    };

    const saveCategory = (draft) => {
      const isEdit = Boolean(draft.id);
      const category = { ...draft, id: draft.id || `category-${Date.now()}` };
      setState((prev) => ({
        ...prev,
        categories: isEdit
          ? prev.categories.map((item) => (item.id === category.id ? { ...item, ...category } : item))
          : [...prev.categories, category],
      }));
    };

    const deleteCategory = (categoryId) => {
      if (state.products.some((product) => product.categoryId === categoryId)) {
        notify('Move or delete the products in this category first.', 'error');
        return false;
      }
      setState((prev) => ({
        ...prev,
        categories: prev.categories.filter((category) => category.id !== categoryId),
        subcategories: prev.subcategories.filter((sub) => sub.categoryId !== categoryId),
      }));
      return true;
    };

    const saveSubcategory = (draft) => {
      const isEdit = Boolean(draft.id);
      const sub = { ...draft, id: draft.id || `sub-${Date.now()}` };
      setState((prev) => ({
        ...prev,
        subcategories: isEdit
          ? prev.subcategories.map((item) => (item.id === sub.id ? { ...item, ...sub } : item))
          : [...prev.subcategories, sub],
      }));
    };

    const deleteSubcategory = (subId) => {
      if (state.products.some((product) => product.subcategoryId === subId)) {
        notify('This subcategory still has products assigned to it.', 'error');
        return false;
      }
      setState((prev) => ({
        ...prev,
        subcategories: prev.subcategories.filter((sub) => sub.id !== subId),
      }));
      return true;
    };

    const saveAddOn = (draft) => {
      const isEdit = Boolean(draft.id);
      const addOn = { ...draft, id: draft.id || `addon-${Date.now()}`, price: Number(draft.price) };
      setState((prev) => ({
        ...prev,
        addOns: isEdit
          ? prev.addOns.map((item) => (item.id === addOn.id ? { ...item, ...addOn } : item))
          : [...prev.addOns, addOn],
      }));
    };

    const deleteAddOn = (addOnId) =>
      setState((prev) => ({
        ...prev,
        addOns: prev.addOns.filter((addOn) => addOn.id !== addOnId),
        cart: prev.cart.map((line) => ({
          ...line,
          addOnIds: line.addOnIds.filter((id) => id !== addOnId),
        })),
      }));

    const saveZone = (draft) => {
      const isEdit = Boolean(draft.id);
      const zone = {
        ...draft,
        id: draft.id || `zone-${Date.now()}`,
        fee: Number(draft.fee),
        minOrder: Number(draft.minOrder),
      };
      setState((prev) => ({
        ...prev,
        deliveryZones: isEdit
          ? prev.deliveryZones.map((item) => (item.id === zone.id ? { ...item, ...zone } : item))
          : [...prev.deliveryZones, zone],
      }));
    };

    const deleteZone = (zoneId) =>
      setState((prev) => ({
        ...prev,
        deliveryZones: prev.deliveryZones.filter((zone) => zone.id !== zoneId),
      }));

    const saveLocation = (draft) => {
      const isEdit = Boolean(draft.id);
      const location = { ...draft, id: draft.id || `loc-${Date.now()}` };
      setState((prev) => ({
        ...prev,
        locations: isEdit
          ? prev.locations.map((item) => (item.id === location.id ? { ...item, ...location } : item))
          : [...prev.locations, location],
      }));
    };

    const deleteLocation = (locationId) =>
      setState((prev) => ({
        ...prev,
        locations: prev.locations.filter((location) => location.id !== locationId),
      }));

    const addMessage = (message) =>
      setState((prev) => ({
        ...prev,
        messages: [{ ...message, id: `msg-${Date.now()}`, createdAt: new Date().toISOString() }, ...prev.messages],
      }));

    const addReservation = (reservation) =>
      setState((prev) => ({
        ...prev,
        reservations: [
          { ...reservation, id: `res-${Date.now()}`, createdAt: new Date().toISOString() },
          ...prev.reservations,
        ],
      }));

    const resetDemo = () => {
      window.localStorage.removeItem(STORAGE_KEY);
      setState(seedState());
    };

    const userOrders = state.session
      ? state.orders.filter(
          (order) => order.customer.email?.toLowerCase() === state.session.email.toLowerCase(),
        )
      : [];

    return {
      state,
      products: state.products,
      categories: state.categories,
      subcategories: state.subcategories,
      addOns: state.addOns,
      deliveryZones: state.deliveryZones,
      locations: state.locations,
      customers: state.customers,
      orders: state.orders,
      cart: state.cart,
      cartLines,
      cartCount,
      subtotal,
      favorites: state.favorites,
      session: state.session,
      userOrders,
      toast,
      notify,
      productById,
      addOnById,
      categoryById,
      subcategoryById,
      applicableAddOns,
      resolveLine,
      addToCart,
      updateLine,
      removeLine,
      clearCart,
      toggleFavorite,
      login,
      logout,
      placeOrder,
      updateOrderStatus,
      saveProduct,
      deleteProduct,
      adjustStock,
      setStock,
      saveCategory,
      deleteCategory,
      saveSubcategory,
      deleteSubcategory,
      saveAddOn,
      deleteAddOn,
      saveZone,
      deleteZone,
      saveLocation,
      deleteLocation,
      addMessage,
      addReservation,
      resetDemo,
      messages: state.messages,
      reservations: state.reservations,
    };
  }, [state, notify]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <DemoContext.Provider value={api}>
      {children}
      {toast && (
        <div className={`demo-toast ${toast.tone}`} role={toast.tone === 'error' ? 'alert' : 'status'}>
          <i className={`fas ${toast.tone === 'error' ? 'fa-circle-exclamation' : 'fa-circle-check'}`} />
          <span>{toast.message}</span>
        </div>
      )}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error('useDemo must be used inside DemoProvider');
  return value;
}

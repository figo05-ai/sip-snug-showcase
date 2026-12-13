import { useEffect, useRef, useState } from 'react';
import { useDemo } from '../store/DemoStore';
import { egp } from '../lib/format';

export default function ProductModal({ product, onClose, editLine = null }) {
  const { applicableAddOns, addToCart, updateLine, notify, categoryById, subcategoryById } = useDemo();
  const [qty, setQty] = useState(editLine?.qty || 1);
  const [variant, setVariant] = useState(editLine?.variant || product?.variants?.[0] || '');
  const [selected, setSelected] = useState(editLine?.addOnIds || []);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const addOns = applicableAddOns(product);
  const addOnTotal = addOns
    .filter((addOn) => selected.includes(addOn.id))
    .reduce((sum, addOn) => sum + Number(addOn.price), 0);
  const unitPrice = Number(product.price) - Number(product.discountPrice || 0) + addOnTotal;

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (event) => {
      if (event.key === 'Escape') onCloseRef.current();
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll(
        'button, input, select, textarea, a[href]',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  if (!product) return null;

  const toggleAddOn = (id) =>
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );

  const submit = () => {
    if (editLine) {
      updateLine(editLine.id, { qty, addOnIds: selected, variant });
      notify(`${product.name} updated in your cart.`);
      onClose();
      return;
    }
    const result = addToCart({ productId: product.id, qty, addOnIds: selected, variant });
    if (result.ok) {
      notify(result.message || `${product.name} added to cart.`);
      onClose();
    } else {
      notify(result.message, 'error');
    }
  };

  const category = categoryById(product.categoryId);
  const subcategory = subcategoryById(product.subcategoryId);

  return (
    <div className="pm-overlay" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div
        className="pm-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pm-title"
        ref={dialogRef}
      >
        <button type="button" className="pm-close" aria-label="Close product details" onClick={onClose} ref={closeRef}>
          <i className="fas fa-times" />
        </button>

        <div className="pm-media">
          <img src={product.image} alt={product.name} />
          {product.featured && <span className="pm-badge"><i className="fas fa-star" /> Featured</span>}
        </div>

        <div className="pm-body">
          <div className="pm-eyebrow">
            {category?.name} {subcategory ? `· ${subcategory.name}` : ''}
          </div>
          <h2 id="pm-title">{product.name}</h2>
          <div className="pm-rating">
            <span className="stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <i key={star} className={`${star <= Math.round(product.rating) ? 'fas' : 'far'} fa-star`} />
              ))}
            </span>
            {Number(product.rating).toFixed(1)} · {product.reviewCount} demo reviews
          </div>
          <p className="pm-desc">{product.description}</p>

          <div className="pm-price">
            {egp(unitPrice)}
            {product.discountPrice ? <small>{egp(product.price)}</small> : null}
            {addOnTotal > 0 && <span>Includes {egp(addOnTotal)} extras</span>}
          </div>
          {qty > 1 && <p className="pm-line-total">Line total: <strong>{egp(unitPrice * qty)}</strong> for {qty} items</p>}

          <div className="pm-meta">
            {product.calories > 0 && <div><strong>{product.calories}</strong><span>Calories</span></div>}
            <div><strong>{product.prepTime} min</strong><span>Prep time</span></div>
            <div><strong>{product.stock > 0 ? product.stock : '0'}</strong><span>{product.stock > 0 ? 'In stock' : 'Sold out'}</span></div>
          </div>

          <div className="pm-controls">
            <div className="pm-stepper" role="group" aria-label="Quantity">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQty((value) => Math.max(1, value - 1))} disabled={qty <= 1}>
                <i className="fas fa-minus" />
              </button>
              <input
                aria-label="Quantity"
                inputMode="numeric"
                value={qty}
                onChange={(event) => {
                  const value = Number(event.target.value.replace(/\D/g, '')) || 1;
                  setQty(Math.min(Math.max(1, value), Math.max(1, product.stock)));
                }}
              />
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((value) => Math.min(value + 1, Math.max(1, product.stock)))}
                disabled={qty >= product.stock}
              >
                <i className="fas fa-plus" />
              </button>
              <span>portion</span>
            </div>

            {product.variants?.length > 0 && (
              <div className="pm-variants" role="group" aria-label="Serve style">
                {product.variants.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={variant === option ? 'active' : ''}
                    aria-pressed={variant === option}
                    onClick={() => setVariant(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pm-addons">
            <h3>Extras &amp; Add-ons</h3>
            {addOns.length === 0 && <p className="text-muted small mb-0">No extras for this item.</p>}
            {addOns.map((addOn) => (
              <label key={addOn.id} className="pm-addon">
                <input
                  type="checkbox"
                  checked={selected.includes(addOn.id)}
                  onChange={() => toggleAddOn(addOn.id)}
                />
                <span>{addOn.name}</span>
                <em>+{egp(addOn.price)}</em>
              </label>
            ))}
          </div>

          <button type="button" className="pm-add-btn" onClick={submit} disabled={product.stock <= 0}>
            <i className={`fas ${product.stock <= 0 ? 'fa-ban' : 'fa-shopping-cart'}`} />
            {product.stock <= 0 ? 'Sold out' : editLine ? 'Update cart item' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

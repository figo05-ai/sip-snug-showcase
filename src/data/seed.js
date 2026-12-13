/**
 * Central demo data for the Sip & Snug frontend showcase.
 *
 * Everything here is fictional sample data. Prices are in EGP and are used
 * only to demonstrate how the storefront, cart, checkout and admin dashboard
 * behave together. No real customer, payment or inventory data is involved.
 */

export const STORAGE_KEY = 'sipnsnug.demo.v1';
export const DATA_VERSION = 1;

const img = (name) => `/img/products/${name}.webp`;

export const categories = [
  { id: 'coffee', name: 'Coffee', slug: 'coffee', image: '/img/categories/coffee.webp', description: 'Espresso, lattes, mochas and slow-steeped cold brew.' },
  { id: 'fresh-juice', name: 'Fresh Juice', slug: 'fresh-juice', image: '/img/categories/fresh-juice.webp', description: 'Cold-pressed single fruit and blended juices.' },
  { id: 'matcha', name: 'Matcha', slug: 'matcha', image: '/img/categories/matcha.webp', description: 'Ceremonial matcha, hot and iced, with seasonal fruit.' },
  { id: 'refreshers', name: 'Refreshers', slug: 'refreshers', image: '/img/categories/refreshers.webp', description: 'Mojitos and iced teas for warm afternoons.' },
  { id: 'smoothies', name: 'Smoothies', slug: 'smoothies', image: '/img/categories/smoothies.webp', description: 'Fruit and dessert smoothies blended to order.' },
  { id: 'shop', name: 'Shop', slug: 'shop', image: '/img/categories/shop.webp', description: 'Mugs, flasks, beans and matcha to take home.' },
];

export const subcategories = [
  { id: 'hot-coffee', categoryId: 'coffee', name: 'Hot Coffee' },
  { id: 'iced-coffee', categoryId: 'coffee', name: 'Iced Coffee' },
  { id: 'single-juice', categoryId: 'fresh-juice', name: 'Single Fruit Juice' },
  { id: 'blended-juice', categoryId: 'fresh-juice', name: 'Blended Juice' },
  { id: 'hot-matcha', categoryId: 'matcha', name: 'Hot Matcha' },
  { id: 'iced-matcha', categoryId: 'matcha', name: 'Iced Matcha' },
  { id: 'mojito', categoryId: 'refreshers', name: 'Mojito' },
  { id: 'iced-tea', categoryId: 'refreshers', name: 'Iced Tea' },
  { id: 'fruit-smoothies', categoryId: 'smoothies', name: 'Fruit Smoothies' },
  { id: 'dessert-smoothies', categoryId: 'smoothies', name: 'Dessert Smoothies' },
  { id: 'mugs-cups', categoryId: 'shop', name: 'Mugs & Cups' },
  { id: 'powders', categoryId: 'shop', name: 'Coffee & Matcha Powders' },
];

const product = (id, name, categoryId, subcategoryId, price, description, image, extra = {}) => ({
  id,
  name,
  categoryId,
  subcategoryId,
  price,
  discountPrice: null,
  description,
  image: img(image),
  stock: 50,
  featured: false,
  bestseller: false,
  calories: 180,
  prepTime: 5,
  rating: 4.8,
  reviewCount: 0,
  variants: categoryId === 'coffee' ? ['Hot', 'Iced'] : [],
  ...extra,
});

export const products = [
  product('espresso', 'Espresso', 'coffee', 'hot-coffee', 20, 'Rich and bold espresso pulled fresh to order.', 'espresso', { stock: 50, featured: true, bestseller: true, calories: 5, prepTime: 2, rating: 4.9, reviewCount: 24 }),
  product('hot-americano', 'Hot Americano', 'coffee', 'hot-coffee', 25, 'Classic hot americano with a clean, bright finish.', 'hot-americano', { stock: 49, calories: 10, prepTime: 3, rating: 4.7, reviewCount: 18 }),
  product('hot-dark-mocha', 'Hot Dark Mocha', 'coffee', 'hot-coffee', 35, 'Dark chocolate mocha with steamed milk.', 'hot-dark-mocha', { stock: 8, calories: 240, prepTime: 5, rating: 4.8, reviewCount: 31 }),
  product('hot-latte', 'Hot Latte', 'coffee', 'hot-coffee', 30, 'Smooth hot latte with velvety microfoam.', 'hot-latte', { stock: 50, featured: true, bestseller: true, calories: 190, prepTime: 4, rating: 4.9, reviewCount: 42 }),
  product('iced-americano', 'Iced Americano', 'coffee', 'iced-coffee', 25, 'Refreshing iced americano over clear ice.', 'iced-americano', { stock: 49, calories: 10, prepTime: 3, rating: 4.6, reviewCount: 15 }),
  product('iced-cold-brew', 'Iced Cold Brew', 'coffee', 'iced-coffee', 40, 'Slow-steeped for 18 hours, smooth and chocolatey.', 'iced-cold-brew', { stock: 50, featured: true, bestseller: true, calories: 15, prepTime: 2, rating: 4.9, reviewCount: 37 }),
  product('iced-dark-mocha', 'Iced Dark Mocha', 'coffee', 'iced-coffee', 40, 'Iced dark chocolate mocha with a silky finish.', 'iced-dark-mocha', { stock: 46, calories: 260, prepTime: 5, rating: 4.7, reviewCount: 21 }),
  product('iced-latte', 'Iced Latte', 'coffee', 'iced-coffee', 35, 'Creamy iced latte with a double shot.', 'iced-latte', { stock: 47, calories: 180, prepTime: 4, rating: 4.8, reviewCount: 26 }),

  product('mango-juice', 'Mango Juice', 'fresh-juice', 'single-juice', 30, 'Fresh mango juice blended without added sugar.', 'mango-juice', { stock: 50, featured: true, calories: 120, prepTime: 4, rating: 4.8, reviewCount: 19 }),
  product('orange-juice', 'Orange Juice', 'fresh-juice', 'single-juice', 25, 'Freshly squeezed orange juice.', 'orange-juice', { stock: 50, calories: 110, prepTime: 3, rating: 4.7, reviewCount: 14 }),
  product('pineapple-juice', 'Pineapple Juice', 'fresh-juice', 'single-juice', 35, 'Tropical pineapple juice, lightly chilled.', 'pineapple-juice', { stock: 3, calories: 130, prepTime: 4, rating: 4.6, reviewCount: 9 }),
  product('watermelon-juice', 'Watermelon Juice', 'fresh-juice', 'single-juice', 25, 'Refreshing watermelon juice with mint.', 'watermelon-juice', { stock: 50, featured: true, calories: 90, prepTime: 3, rating: 4.8, reviewCount: 16 }),
  product('beet-apple-juice', 'Beet-Apple Juice', 'fresh-juice', 'blended-juice', 40, 'Earthy beet and sweet apple, cold-pressed.', 'beet-apple-juice', { stock: 44, calories: 140, prepTime: 5, rating: 4.5, reviewCount: 7 }),
  product('ginger-lemon-juice', 'Ginger-Lemon Juice', 'fresh-juice', 'blended-juice', 35, 'Zesty ginger and lemon with a touch of honey.', 'ginger-lemon-juice', { stock: 50, calories: 80, prepTime: 4, rating: 4.6, reviewCount: 11 }),
  product('orange-carrot-juice', 'Orange-Carrot Juice', 'fresh-juice', 'blended-juice', 35, 'Nutritious orange and carrot blend.', 'orange-carrot-juice', { stock: 50, featured: true, calories: 130, prepTime: 5, rating: 4.7, reviewCount: 12 }),

  product('hot-matcha', 'Hot Matcha', 'matcha', 'hot-matcha', 45, 'Traditional whisked hot matcha.', 'hot-matcha', { stock: 50, calories: 60, prepTime: 4, rating: 4.8, reviewCount: 13 }),
  product('hot-matcha-latte', 'Hot Matcha Latte', 'matcha', 'hot-matcha', 50, 'Creamy hot matcha latte with steamed milk.', 'hot-matcha-latte', { stock: 50, featured: true, bestseller: true, calories: 180, prepTime: 5, rating: 4.9, reviewCount: 28 }),
  product('blueberry-matcha', 'Blueberry Matcha', 'matcha', 'iced-matcha', 55, 'Iced matcha layered with blueberry purée.', 'blueberry-matcha', { stock: 48, calories: 160, prepTime: 5, rating: 4.8, reviewCount: 17 }),
  product('mango-matcha', 'Mango Matcha', 'matcha', 'iced-matcha', 55, 'Tropical mango matcha over ice.', 'mango-matcha', { stock: 50, featured: true, calories: 170, prepTime: 5, rating: 4.9, reviewCount: 22 }),
  product('matcha-coconut', 'Matcha Coconut', 'matcha', 'iced-matcha', 60, 'Matcha blended with creamy coconut milk.', 'matcha-coconut', { stock: 9, calories: 200, prepTime: 5, rating: 4.7, reviewCount: 10 }),
  product('pink-matcha', 'Pink Matcha', 'matcha', 'iced-matcha', 55, 'Special pink matcha with strawberry.', 'pink-matcha', { stock: 50, featured: true, calories: 150, prepTime: 5, rating: 4.8, reviewCount: 20 }),
  product('rose-matcha', 'Rose Matcha', 'matcha', 'iced-matcha', 60, 'Delicate rose-flavoured iced matcha.', 'rose-matcha', { stock: 46, calories: 140, prepTime: 5, rating: 4.6, reviewCount: 8 }),

  product('classic-mojito', 'Classic Mojito', 'refreshers', 'mojito', 35, 'Classic mint and lime mojito.', 'classic-mojito', { stock: 50, calories: 90, prepTime: 4, rating: 4.7, reviewCount: 18 }),
  product('pina-colada-mojito', 'Pina Colada Mojito', 'refreshers', 'mojito', 45, 'Tropical pina colada mojito.', 'pina-colada-mojito', { stock: 50, featured: true, calories: 180, prepTime: 5, rating: 4.8, reviewCount: 21 }),
  product('strawberry-mojito', 'Strawberry Mojito', 'refreshers', 'mojito', 40, 'Sweet strawberry mojito with fresh mint.', 'strawberry-mojito', { stock: 50, calories: 110, prepTime: 4, rating: 4.7, reviewCount: 15 }),
  product('watermelon-mojito', 'Watermelon Mojito', 'refreshers', 'mojito', 40, 'Refreshing watermelon mojito.', 'watermelon-mojito', { stock: 50, featured: true, calories: 100, prepTime: 4, rating: 4.8, reviewCount: 19 }),
  product('blueberry-iced-tea', 'Blueberry Iced Tea', 'refreshers', 'iced-tea', 35, 'Iced tea infused with blueberry.', 'blueberry-iced-tea', { stock: 50, calories: 70, prepTime: 3, rating: 4.6, reviewCount: 9 }),
  product('lemon-iced-tea', 'Lemon Iced Tea', 'refreshers', 'iced-tea', 30, 'Classic lemon iced tea.', 'lemon-iced-tea', { stock: 50, calories: 60, prepTime: 3, rating: 4.7, reviewCount: 14 }),
  product('peach-iced-tea', 'Peach Iced Tea', 'refreshers', 'iced-tea', 35, 'Sweet peach iced tea.', 'peach-iced-tea', { stock: 50, featured: true, calories: 80, prepTime: 3, rating: 4.8, reviewCount: 17 }),

  product('mixed-berry-smoothie', 'Mixed Berry Smoothie', 'smoothies', 'fruit-smoothies', 45, 'Blend of wild berries and yogurt.', 'mixed-berry-smoothie', { stock: 50, featured: true, bestseller: true, calories: 210, prepTime: 5, rating: 4.9, reviewCount: 33 }),
  product('mango-smoothie', 'Mango Smoothie', 'smoothies', 'fruit-smoothies', 40, 'Creamy mango smoothie.', 'mango-smoothie', { stock: 50, calories: 200, prepTime: 5, rating: 4.7, reviewCount: 12 }),
  product('strawberry-smoothie', 'Strawberry Smoothie', 'smoothies', 'fruit-smoothies', 40, 'Fresh strawberry smoothie.', 'strawberry-smoothie', { stock: 50, calories: 190, prepTime: 5, rating: 4.8, reviewCount: 16 }),
  product('tropical-blend', 'Tropical Blend', 'smoothies', 'fruit-smoothies', 45, 'Special tropical fruit blend.', 'tropical-blend', { stock: 50, featured: true, calories: 210, prepTime: 5, rating: 4.7, reviewCount: 11 }),
  product('nutella-smoothie', 'Nutella Smoothie', 'smoothies', 'dessert-smoothies', 50, 'Indulgent hazelnut chocolate smoothie.', 'nutella-smoothie', { stock: 7, featured: true, calories: 320, prepTime: 6, rating: 4.9, reviewCount: 25 }),

  product('ceramic-mug', 'Ceramic Mug', 'shop', 'mugs-cups', 150, 'High quality ceramic mug for your home brew.', 'ceramic-mug', { stock: 40, prepTime: 1, calories: 0, rating: 4.8, reviewCount: 6 }),
  product('reusable-cup', 'Reusable Cup', 'shop', 'mugs-cups', 120, 'Eco-friendly reusable cup.', 'reusable-cup', { stock: 35, featured: true, prepTime: 1, calories: 0, rating: 4.7, reviewCount: 5 }),
  product('thermal-flask', 'Thermal Flask', 'shop', 'mugs-cups', 250, 'Keeps drinks hot or cold for hours.', 'thermal-flask', { stock: 22, featured: true, prepTime: 1, calories: 0, rating: 4.8, reviewCount: 4 }),
  product('to-go-cup', 'To Go Cup', 'shop', 'mugs-cups', 100, 'Stylish to-go cup for daily commutes.', 'to-go-cup', { stock: 0, prepTime: 1, calories: 0, rating: 4.6, reviewCount: 3 }),
  product('doncafe-beans', 'Doncafe Beans', 'shop', 'powders', 300, 'Premium roasted coffee beans, 500g.', 'doncafe-beans', { stock: 18, featured: true, prepTime: 1, calories: 0, rating: 4.7, reviewCount: 7 }),
  product('nescafe-blend', 'Nescafe Blend', 'shop', 'powders', 200, 'Classic instant coffee blend, 200g.', 'nescafe-blend', { stock: 30, prepTime: 1, calories: 0, rating: 4.5, reviewCount: 5 }),
  product('ade-leaf-matcha', 'Ade Leaf Matcha', 'shop', 'powders', 450, 'Authentic Ade Leaf matcha powder.', 'ade-leaf-matcha', { stock: 12, prepTime: 1, calories: 0, rating: 4.8, reviewCount: 6 }),
  product('japanese-matcha', 'Japanese Matcha Powder', 'shop', 'powders', 500, 'Ceremonial grade Japanese matcha.', 'japanese-matcha', { stock: 5, featured: true, prepTime: 1, calories: 0, rating: 4.9, reviewCount: 9 }),
  product('turkish-matcha', 'Turkish Matcha', 'shop', 'powders', 400, 'Special Turkish matcha blend.', 'turkish-matcha', { stock: 14, prepTime: 1, calories: 0, rating: 4.6, reviewCount: 4 }),
];

export const addOns = [
  { id: 'extra-shot', name: 'Extra Espresso Shot', price: 10, scope: 'global', categoryId: null, subcategoryId: null, productId: null },
  { id: 'oat-milk', name: 'Oat Milk', price: 15, scope: 'global', categoryId: null, subcategoryId: null, productId: null },
  { id: 'vanilla', name: 'Vanilla Syrup', price: 8, scope: 'global', categoryId: null, subcategoryId: null, productId: null },
  { id: 'cream', name: 'Whipped Cream', price: 10, scope: 'global', categoryId: null, subcategoryId: null, productId: null },
  { id: 'extra-matcha', name: 'Extra Matcha Scoop', price: 15, scope: 'category', categoryId: 'matcha', subcategoryId: null, productId: null },
  { id: 'ice-cream', name: 'Ice Cream Scoop', price: 12, scope: 'category', categoryId: 'smoothies', subcategoryId: null, productId: null },
  { id: 'fresh-lemon', name: 'Fresh Lemon Slice', price: 5, scope: 'category', categoryId: 'refreshers', subcategoryId: null, productId: null },
  { id: 'cinnamon', name: 'Cinnamon Dust', price: 5, scope: 'product', categoryId: null, subcategoryId: null, productId: 'hot-latte' },
];

export const deliveryZones = [
  { id: 'nasr-city', name: 'Nasr City', fee: 15, minOrder: 50, estimatedTime: '20-30 min' },
  { id: 'downtown', name: 'Downtown Cairo', fee: 25, minOrder: 80, estimatedTime: '35-45 min' },
  { id: 'october', name: '6th of October', fee: 35, minOrder: 120, estimatedTime: '50-65 min' },
];

export const storeLocations = [
  {
    id: 'nasr',
    name: 'Sip & Snug — Nasr City',
    address: '12 Abbas El Akkad Street, Nasr City, Cairo',
    phone: '19696',
    hours: 'Wed – Sun · 9:00 AM – 11:00 PM',
    note: 'Our original corner café with a quiet reading nook.',
  },
  {
    id: 'maadi',
    name: 'Sip & Snug — Maadi',
    address: '8 Road 9, Maadi, Cairo',
    phone: '19697',
    hours: 'Daily · 8:00 AM – 12:00 AM',
    note: 'A sunny patio spot for slow weekend brunches.',
  },
];

export const demoCustomers = [
  { id: 'c1', name: 'Nour Hassan', email: 'nour.demo@example.com', phone: '010 0000 1201', joined: '2026-08-14' },
  { id: 'c2', name: 'Mariam Adel', email: 'mariam.demo@example.com', phone: '010 0000 1202', joined: '2026-09-02' },
  { id: 'c3', name: 'Youssef Tarek', email: 'youssef.demo@example.com', phone: '010 0000 1203', joined: '2026-09-21' },
  { id: 'c4', name: 'Salma Khaled', email: 'salma.demo@example.com', phone: '010 0000 1204', joined: '2026-10-05' },
];

const orderItem = (productId, qty, addOnIds = [], variant = '') => {
  const p = products.find((x) => x.id === productId);
  const extras = addOns.filter((a) => addOnIds.includes(a.id));
  return {
    productId,
    name: p.name,
    image: p.image,
    basePrice: p.price,
    price: p.price + extras.reduce((sum, a) => sum + a.price, 0),
    qty,
    variant,
    addOns: extras.map((a) => ({ id: a.id, name: a.name, price: a.price })),
  };
};

const demoOrder = (id, daysAgo, customer, items, status, payment, fulfillment, zoneId, notes = '') => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const zone = deliveryZones.find((z) => z.id === zoneId);
  const deliveryFee = fulfillment === 'pickup' ? 0 : (zone?.fee ?? 0);
  const date = new Date(Date.now() - daysAgo * 86400000);
  return {
    id,
    createdAt: date.toISOString(),
    customer,
    items,
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
    payment,
    fulfillment,
    zoneId,
    notes,
    status,
    demo: true,
  };
};

export const demoOrders = [
  demoOrder('SN-1042', 14, { name: 'Nour Hassan', email: 'nour.demo@example.com', phone: '010 0000 1201', address: '12 Abbas El Akkad St, Nasr City', zoneId: 'nasr-city' },
    [orderItem('hot-latte', 2, ['oat-milk'], 'Hot'), orderItem('mixed-berry-smoothie', 1)], 'delivered', 'cash', 'delivery', 'nasr-city'),
  demoOrder('SN-1043', 11, { name: 'Mariam Adel', email: 'mariam.demo@example.com', phone: '010 0000 1202', address: '8 Road 9, Maadi', zoneId: 'downtown' },
    [orderItem('mango-matcha', 1, ['extra-matcha']), orderItem('peach-iced-tea', 2)], 'delivered', 'card', 'delivery', 'downtown'),
  demoOrder('SN-1044', 8, { name: 'Youssef Tarek', email: 'youssef.demo@example.com', phone: '010 0000 1203', address: 'Pickup — Nasr City', zoneId: 'nasr-city' },
    [orderItem('iced-cold-brew', 2), orderItem('nutella-smoothie', 1, ['ice-cream'])], 'delivered', 'card', 'pickup', 'nasr-city'),
  demoOrder('SN-1045', 2, { name: 'Salma Khaled', email: 'salma.demo@example.com', phone: '010 0000 1204', address: '22 El Nasr Rd, Nasr City', zoneId: 'nasr-city' },
    [orderItem('espresso', 1), orderItem('hot-dark-mocha', 2, ['cream'], 'Hot')], 'preparing', 'cash', 'delivery', 'nasr-city', 'Please call on arrival.'),
  demoOrder('SN-1046', 1, { name: 'Nour Hassan', email: 'nour.demo@example.com', phone: '010 0000 1201', address: '12 Abbas El Akkad St, Nasr City', zoneId: 'nasr-city' },
    [orderItem('pina-colada-mojito', 2), orderItem('watermelon-mojito', 1)], 'confirmed', 'card', 'delivery', 'nasr-city'),
  demoOrder('SN-1047', 0, { name: 'Mariam Adel', email: 'mariam.demo@example.com', phone: '010 0000 1202', address: 'Pickup — Maadi', zoneId: 'october' },
    [orderItem('ceramic-mug', 1)], 'pending', 'cash', 'pickup', 'october'),
];

export const demoReviews = [
  { id: 'r1', author: 'Monica W.', role: 'Sample customer', text: 'The honey latte is the perfect comfort drink. Cozy, smooth and exactly what I want on a slow morning.', image: '/img/photos/review-monica.webp' },
  { id: 'r2', author: 'Cameron F.', role: 'Sample customer', text: 'Delivery was quick and the drinks arrived fresh and perfectly chilled. A lovely comfort spot.', image: '/img/photos/review-cameron.webp' },
  { id: 'r3', author: 'Priya S.', role: 'Sample customer', text: 'The matcha is fresh and balanced. The space feels calm and the staff are welcoming.', image: '/img/photos/review-priya.webp' },
  { id: 'r4', author: 'David P.', role: 'Sample customer', text: 'We ordered juices and smoothies for an office meeting. Bright, tasty and beautifully presented.', image: '/img/photos/review-david.webp' },
];

export const baristas = [
  { id: 'b1', name: 'Anna', role: 'Head Barista', image: '/img/photos/barista-anna.webp' },
  { id: 'b2', name: 'Faz', role: 'Coffee Lead', image: '/img/photos/barista-faz.webp' },
  { id: 'b3', name: 'Michael', role: 'Matcha Specialist', image: '/img/photos/barista-michael.webp' },
  { id: 'b4', name: 'William', role: 'Juice Bar', image: '/img/photos/barista-william.webp' },
];

export const seedState = () => ({
  version: DATA_VERSION,
  products: structuredClone(products),
  categories: structuredClone(categories),
  subcategories: structuredClone(subcategories),
  addOns: structuredClone(addOns),
  deliveryZones: structuredClone(deliveryZones),
  locations: structuredClone(storeLocations),
  customers: structuredClone(demoCustomers),
  orders: structuredClone(demoOrders),
  cart: [],
  favorites: [],
  session: null,
  messages: [],
  reservations: [],
});

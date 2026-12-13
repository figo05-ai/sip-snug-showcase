import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import { useDemo } from '../store/DemoStore';
import { egp } from '../lib/format';

export default function MenuPage() {
  const { products, categories } = useDemo();
  const [params, setParams] = useSearchParams();
  const [activeProduct, setActiveProduct] = useState(null);
  const category = params.get('category') || 'all';
  const query = params.get('q') || '';
  const sort = params.get('sort') || 'featured';
  const inStock = params.get('stock') === '1';

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'all') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    let list = products.filter((product) => {
      const matchesCategory = category === 'all' || product.categoryId === category;
      const matchesTerm =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term);
      const matchesStock = !inStock || product.stock > 0;
      return matchesCategory && matchesTerm && matchesStock;
    });

    list = [...list].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'name') return a.name.localeCompare(b.name);
      if (sort === 'rating') return b.rating - a.rating;
      return Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name);
    });

    return list;
  }, [products, category, query, sort, inStock]);

  const activeCategory = categories.find((item) => item.id === category);
  const cheapest = filtered.length ? Math.min(...filtered.map((item) => item.price)) : 0;

  return (
    <>
      <section className="menu-hero">
        <div className="container">
          <span className="slbl">What&apos;s Brewing</span>
          <h1 className="stitle">Our Cozy <span>Cafe Menu</span></h1>
          <div className="sline" />
          <p className="sdesc mx-auto" style={{ maxWidth: 560 }}>
            {activeCategory ? activeCategory.description : 'Browse every sample product, then open any card to customize it before adding it to your cart.'}
          </p>
        </div>
      </section>

      <section className="menu-browser">
        <div className="container">
          <div className="menu-filters">
            <div className="filter-row" role="group" aria-label="Filter by category">
              <button type="button" className={`filtbtn ${category === 'all' ? 'active' : ''}`} onClick={() => update('category', 'all')}>
                All <span>{products.length}</span>
              </button>
              {categories.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={`filtbtn ${category === item.id ? 'active' : ''}`}
                  onClick={() => update('category', item.id)}
                >
                  {item.name} <span>{products.filter((product) => product.categoryId === item.id).length}</span>
                </button>
              ))}
            </div>

            <div className="menu-toolbar">
              <label className="menu-search">
                <i className="fas fa-search" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => update('q', event.target.value)}
                  placeholder="Search the menu…"
                  aria-label="Search the menu"
                />
              </label>
              <label className="menu-sort">
                <span>Sort</span>
                <select value={sort} onChange={(event) => update('sort', event.target.value)} aria-label="Sort products">
                  <option value="featured">Featured first</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="rating">Top rated</option>
                  <option value="name">Name A–Z</option>
                </select>
              </label>
              <label className="menu-stock">
                <input type="checkbox" checked={inStock} onChange={(event) => update('stock', event.target.checked ? '1' : '')} />
                In stock only
              </label>
            </div>
          </div>

          <div className="menu-summary">
            <p className="m-0">
              <strong>{filtered.length}</strong> {filtered.length === 1 ? 'item' : 'items'}
              {activeCategory ? ` in ${activeCategory.name}` : ''}
              {query ? ` matching “${query}”` : ''}
            </p>
            {filtered.length > 0 && <p className="m-0 text-muted small">From {egp(cheapest)} · prices include sample tax-free totals</p>}
          </div>

          {filtered.length === 0 ? (
            <div className="menu-empty">
              <i className="fas fa-mug-hot" />
              <h3>No matches yet</h3>
              <p>Try a different category or clear your search.</p>
              <button type="button" className="btn-red" onClick={() => setParams(new URLSearchParams(), { replace: true })}>
                Clear filters
              </button>
            </div>
          ) : (
            <div className="row g-2 g-sm-4">
              {filtered.map((product) => (
                <div className="col-6 col-md-6 col-lg-4" key={product.id}>
                  <ProductCard product={product} onOpen={setActiveProduct} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {activeProduct && <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} />}
    </>
  );
}

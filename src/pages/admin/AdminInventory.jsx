import { useState } from 'react';
import { useDemo } from '../../store/DemoStore';
import { EmptyRow } from './ui';
import { egp } from '../../lib/format';

export default function AdminInventory() {
  const { products, categories, adjustStock, setStock, notify } = useDemo();
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = products
    .filter((product) => {
      if (filter === 'low') return product.stock > 0 && product.stock <= 10;
      if (filter === 'out') return product.stock === 0;
      return true;
    })
    .filter((product) => product.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a.stock - b.stock);

  const totals = {
    low: products.filter((product) => product.stock > 0 && product.stock <= 10).length,
    out: products.filter((product) => product.stock === 0).length,
    value: products.reduce((sum, product) => sum + product.stock * product.price, 0),
  };

  return (
    <>
      <div className="admin-inventory-banner">
        <div><i className="fas fa-boxes-stacked" /><strong>{products.reduce((sum, product) => sum + product.stock, 0)}</strong><span>total units</span></div>
        <div><i className="fas fa-triangle-exclamation" /><strong>{totals.low}</strong><span>low stock</span></div>
        <div><i className="fas fa-ban" /><strong>{totals.out}</strong><span>out of stock</span></div>
        <div><i className="fas fa-coins" /><strong>{egp(totals.value)}</strong><span>stock value</span></div>
      </div>

      <div className="panel-card">
        <div className="panel-head admin-panel-head">
          <h5 className="panel-title"><i className="fas fa-warehouse me-2" />Inventory</h5>
          <div className="admin-head-actions">
            <label className="admin-search">
              <i className="fas fa-search" />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search inventory…" aria-label="Search inventory" />
            </label>
            <div className="admin-segmented">
              {[['all', 'All'], ['low', 'Low'], ['out', 'Out']].map(([value, label]) => (
                <button key={value} type="button" className={filter === value ? 'active' : ''} onClick={() => setFilter(value)}>{label}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table-custom admin-inventory-table">
            <thead>
              <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock level</th><th>Adjust</th><th>Status</th></tr>
            </thead>
            <tbody>
              {filtered.length === 0 && <EmptyRow colSpan={6} title="No items in this filter" text="Great — every product is healthy." />}
              {filtered.map((product) => (
                <tr key={product.id}>
                  <td data-label="Product">
                    <div className="d-flex align-items-center gap-2">
                      <img src={product.image} alt="" className="img-thumb" loading="lazy" />
                      <strong>{product.name}</strong>
                    </div>
                  </td>
                  <td data-label="Category">{categories.find((category) => category.id === product.categoryId)?.name}</td>
                  <td data-label="Price">{egp(product.price)}</td>
                  <td data-label="Stock level">
                    <div className="admin-stock-bar">
                      <div style={{ width: `${Math.min(100, (product.stock / 50) * 100)}%` }} className={product.stock === 0 ? 'out' : product.stock <= 10 ? 'low' : ''} />
                    </div>
                    <small>{product.stock} / 50 target</small>
                  </td>
                  <td data-label="Adjust">
                    <div className="admin-stock-controls">
                      <button type="button" className="btn-action" aria-label={`Remove 1 ${product.name}`} onClick={() => adjustStock(product.id, -1)}>−1</button>
                      <button type="button" className="btn-action" aria-label={`Add 1 ${product.name}`} onClick={() => adjustStock(product.id, 1)}>+1</button>
                      <button type="button" className="btn-action" aria-label={`Add 10 ${product.name}`} onClick={() => adjustStock(product.id, 10)}>+10</button>
                      <input
                        type="number"
                        min="0"
                        value={product.stock}
                        aria-label={`Set stock for ${product.name}`}
                        onChange={(event) => setStock(product.id, event.target.value)}
                        onBlur={() => notify(`${product.name} stock set to ${product.stock}.`)}
                      />
                    </div>
                  </td>
                  <td data-label="Status">
                    <span className={`stock-pill ${product.stock === 0 ? 'out' : product.stock <= 10 ? 'low' : 'ok'}`}>
                      {product.stock === 0 ? 'Out of stock' : product.stock <= 10 ? 'Low stock' : 'In stock'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

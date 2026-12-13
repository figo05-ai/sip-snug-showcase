import { useMemo, useState } from 'react';
import { useDemo } from '../../store/DemoStore';
import { AdminModal, EmptyRow, Field, readImageFile } from './ui';
import { egp } from '../../lib/format';

const blank = (categories) => ({
  id: '',
  name: '',
  description: '',
  categoryId: categories[0]?.id || '',
  subcategoryId: '',
  price: '',
  discountPrice: '',
  stock: '50',
  image: '/img/products/espresso.webp',
  featured: false,
});

export default function AdminProducts() {
  const { products, categories, subcategories, saveProduct, deleteProduct, adjustStock, setStock, notify } = useDemo();
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [stockTarget, setStockTarget] = useState(null);
  const [errors, setErrors] = useState({});

  const imageOptions = useMemo(
    () => [...new Set([...products.map((product) => product.image), '/img/categories/coffee.webp'])],
    [products],
  );

  const filtered = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.description.toLowerCase().includes(search.toLowerCase()),
  );

  const openNew = () => {
    setErrors({});
    setEditing(blank(categories));
  };

  const openEdit = (product) => {
    setErrors({});
    setEditing({ ...product, discountPrice: product.discountPrice ?? '' });
  };

  const subs = subcategories.filter((sub) => sub.categoryId === editing?.categoryId);

  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (!editing.name.trim()) next.name = 'Product name is required.';
    if (!(Number(editing.price) > 0)) next.price = 'Enter a price above zero.';
    if (!(Number(editing.stock) >= 0)) next.stock = 'Stock cannot be negative.';
    if (!editing.subcategoryId) next.subcategoryId = 'Choose a subcategory.';
    setErrors(next);
    if (Object.keys(next).length) return;

    saveProduct({
      ...editing,
      price: Number(editing.price),
      discountPrice: editing.discountPrice === '' ? null : Number(editing.discountPrice),
      stock: Number(editing.stock),
    });
    notify(editing.id ? 'Product updated on the storefront.' : 'Product added to the storefront.');
    setEditing(null);
  };

  const upload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readImageFile(file);
      setEditing((current) => ({ ...current, image: dataUrl }));
    } catch {
      notify('Could not read that image.', 'error');
    }
  };

  return (
    <div className="panel-card">
      <div className="panel-head admin-panel-head">
        <h5 className="panel-title"><i className="fas fa-coffee me-2" />Products Management</h5>
        <div className="admin-head-actions">
          <label className="admin-search">
            <i className="fas fa-search" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products…" aria-label="Search products" />
          </label>
          <button type="button" className="btn-primary-snug" onClick={openNew}><i className="fas fa-plus" /> Add New Product</button>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table-custom admin-products-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Subcategory</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Featured</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && <EmptyRow colSpan={6} title="No products match" text="Try another search, or add a new product." />}
            {filtered.map((product) => (
              <tr key={product.id}>
                <td data-label="Product">
                  <div className="d-flex align-items-center gap-2">
                    <img src={product.image} alt="" className="img-thumb" loading="lazy" />
                    <div>
                      <strong>{product.name}</strong>
                      <small className="admin-row-sub">{product.categoryId.replace(/-/g, ' ')}</small>
                    </div>
                  </div>
                </td>
                <td data-label="Subcategory">{subcategories.find((sub) => sub.id === product.subcategoryId)?.name || '—'}</td>
                <td data-label="Price">{egp(product.price)}</td>
                <td data-label="Stock">
                  <span className={`stock-pill ${product.stock === 0 ? 'out' : product.stock <= 10 ? 'low' : 'ok'}`}>{product.stock} in stock</span>
                </td>
                <td data-label="Featured">
                  <button
                    type="button"
                    className={`admin-toggle ${product.featured ? 'on' : ''}`}
                    aria-pressed={product.featured}
                    onClick={() => { saveProduct({ ...product, featured: !product.featured }); notify(`${product.name} ${product.featured ? 'removed from' : 'marked as'} featured.`); }}
                  >
                    <i className={`fas ${product.featured ? 'fa-star' : 'fa-star-o'}`} /> {product.featured ? 'Featured' : 'Standard'}
                  </button>
                </td>
                <td data-label="Actions">
                  <div className="admin-row-actions">
                    <button type="button" className="btn-action" onClick={() => setStockTarget(product)} title="Adjust stock">
                      <i className="fas fa-boxes-stacked" /> Stock
                    </button>
                    <button type="button" className="btn-action" onClick={() => openEdit(product)} title="Edit product">
                      <i className="fas fa-pen" /> Edit
                    </button>
                    <button
                      type="button"
                      className="btn-action delete"
                      title="Delete product"
                      onClick={() => {
                        if (window.confirm(`Delete “${product.name}” from the demo catalogue?`)) {
                          deleteProduct(product.id);
                          notify('Product deleted.');
                        }
                      }}
                    >
                      <i className="fas fa-trash" /> Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <AdminModal
          title={editing.id ? 'Edit product' : 'Add new product'}
          subtitle="Changes appear on the storefront immediately."
          onClose={() => setEditing(null)}
          wide
          footer={
            <>
              <button type="button" className="btn-sec" onClick={() => setEditing(null)}>Cancel</button>
              <button type="submit" form="product-form" className="btn-primary-snug"><i className="fas fa-check" /> {editing.id ? 'Save changes' : 'Create product'}</button>
            </>
          }
        >
          <form id="product-form" onSubmit={submit} noValidate>
            <div className="row g-3">
              <div className="col-md-7">
                <Field label="Product name" htmlFor="p-name" error={errors.name}>
                  <input id="p-name" value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} placeholder="Caramel Latte" />
                </Field>
              </div>
              <div className="col-md-5">
                <Field label="Featured on storefront" htmlFor="p-featured">
                  <label className="admin-check-row">
                    <input id="p-featured" type="checkbox" checked={editing.featured} onChange={(event) => setEditing({ ...editing, featured: event.target.checked })} />
                    Show the “Hot” badge and feature card
                  </label>
                </Field>
              </div>
              <div className="col-md-6">
                <Field label="Category" htmlFor="p-category">
                  <select
                    id="p-category"
                    value={editing.categoryId}
                    onChange={(event) => {
                      const categoryId = event.target.value;
                      const firstSub = subcategories.find((sub) => sub.categoryId === categoryId);
                      setEditing({ ...editing, categoryId, subcategoryId: firstSub?.id || '' });
                    }}
                  >
                    {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
                  </select>
                </Field>
              </div>
              <div className="col-md-6">
                <Field label="Subcategory" htmlFor="p-sub" error={errors.subcategoryId}>
                  <select id="p-sub" value={editing.subcategoryId} onChange={(event) => setEditing({ ...editing, subcategoryId: event.target.value })}>
                    <option value="">Choose…</option>
                    {subs.map((sub) => <option key={sub.id} value={sub.id}>{sub.name}</option>)}
                  </select>
                </Field>
              </div>
              <div className="col-md-4">
                <Field label="Price (EGP)" htmlFor="p-price" error={errors.price}>
                  <input id="p-price" type="number" min="0" step="0.5" value={editing.price} onChange={(event) => setEditing({ ...editing, price: event.target.value })} />
                </Field>
              </div>
              <div className="col-md-4">
                <Field label="Discount price" htmlFor="p-discount" hint="Leave blank for no discount.">
                  <input id="p-discount" type="number" min="0" step="0.5" value={editing.discountPrice} onChange={(event) => setEditing({ ...editing, discountPrice: event.target.value })} />
                </Field>
              </div>
              <div className="col-md-4">
                <Field label="Stock" htmlFor="p-stock" error={errors.stock}>
                  <input id="p-stock" type="number" min="0" step="1" value={editing.stock} onChange={(event) => setEditing({ ...editing, stock: event.target.value })} />
                </Field>
              </div>
              <div className="col-12">
                <Field label="Description" htmlFor="p-desc">
                  <textarea id="p-desc" rows="2" value={editing.description} onChange={(event) => setEditing({ ...editing, description: event.target.value })} placeholder="What makes this item special?" />
                </Field>
              </div>
              <div className="col-md-7">
                <Field label="Image" htmlFor="p-image-select">
                  <select id="p-image-select" value={editing.image.startsWith('data:') ? '' : editing.image} onChange={(event) => setEditing({ ...editing, image: event.target.value || editing.image })}>
                    {editing.image.startsWith('data:') && <option value="">Uploaded image</option>}
                    {imageOptions.map((image) => <option key={image} value={image}>{image.split('/').pop()}</option>)}
                  </select>
                </Field>
              </div>
              <div className="col-md-5">
                <Field label="Or upload an image" htmlFor="p-image-file" hint="Resized to 640px and saved locally.">
                  <input id="p-image-file" type="file" accept="image/*" onChange={upload} />
                </Field>
              </div>
              <div className="col-12">
                <div className="admin-image-preview">
                  <img src={editing.image} alt="Selected product" />
                  <span>Storefront preview</span>
                </div>
              </div>
            </div>
          </form>
        </AdminModal>
      )}

      {stockTarget && (
        <AdminModal
          title={`Stock · ${stockTarget.name}`}
          subtitle="Stock changes update the customer availability instantly."
          onClose={() => setStockTarget(null)}
          footer={<button type="button" className="btn-primary-snug" onClick={() => setStockTarget(null)}>Done</button>}
        >
          <div className="stock-modal">
            <div className="stock-modal-value">
              <strong>{stockTarget.stock}</strong>
              <span>units currently available</span>
            </div>
            <div className="stock-modal-buttons">
              {[-10, -1, 1, 10].map((delta) => (
                <button key={delta} type="button" className="btn-action" onClick={() => adjustStock(stockTarget.id, delta)}>
                  {delta > 0 ? `+${delta}` : delta}
                </button>
              ))}
            </div>
            <Field label="Set exact stock" htmlFor="stock-exact">
              <input
                id="stock-exact"
                type="number"
                min="0"
                value={stockTarget.stock}
                onChange={(event) => setStock(stockTarget.id, event.target.value)}
              />
            </Field>
            <div className="stock-hint">
              {stockTarget.stock === 0 ? 'Out of stock — the storefront shows “Sold out”.' : stockTarget.stock <= 10 ? 'Low stock — an alert appears in the admin header.' : 'Healthy stock level.'}
            </div>
            <button
              type="button"
              className="btn-sec w-100 justify-content-center"
              onClick={() => {
                setStock(stockTarget.id, 50);
                notify('Stock reset to 50 units.');
              }}
            >
              Reset to 50
            </button>
          </div>
        </AdminModal>
      )}
    </div>
  );
}

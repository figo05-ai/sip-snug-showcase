import { useState } from 'react';
import { useDemo } from '../../store/DemoStore';
import { AdminModal, EmptyRow, Field } from './ui';
import { egp } from '../../lib/format';

const blank = { id: '', name: '', price: '', scope: 'global', categoryId: '', subcategoryId: '', productId: '' };

export default function AdminAddOns() {
  const { addOns, categories, subcategories, products, saveAddOn, deleteAddOn, notify } = useDemo();
  const [editing, setEditing] = useState(null);
  const [errors, setErrors] = useState({});

  const appliesTo = (addOn) => {
    if (addOn.scope === 'global') return 'All products';
    if (addOn.scope === 'category') return categories.find((category) => category.id === addOn.categoryId)?.name || 'Category';
    if (addOn.scope === 'subcategory') return subcategories.find((sub) => sub.id === addOn.subcategoryId)?.name || 'Subcategory';
    if (addOn.scope === 'product') return products.find((product) => product.id === addOn.productId)?.name || 'Product';
    return '—';
  };

  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (!editing.name.trim()) next.name = 'Name is required.';
    if (!(Number(editing.price) >= 0)) next.price = 'Enter a valid price.';
    if (editing.scope === 'category' && !editing.categoryId) next.target = 'Choose a category.';
    if (editing.scope === 'subcategory' && !editing.subcategoryId) next.target = 'Choose a subcategory.';
    if (editing.scope === 'product' && !editing.productId) next.target = 'Choose a product.';
    setErrors(next);
    if (Object.keys(next).length) return;

    saveAddOn({
      ...editing,
      price: Number(editing.price),
      categoryId: editing.scope === 'category' ? editing.categoryId : '',
      subcategoryId: editing.scope === 'subcategory' ? editing.subcategoryId : '',
      productId: editing.scope === 'product' ? editing.productId : '',
    });
    notify(editing.id ? 'Add-on updated.' : 'Add-on created.');
    setEditing(null);
  };

  return (
    <>
      <div className="panel-card">
        <div className="panel-head admin-panel-head">
          <h5 className="panel-title"><i className="fas fa-cookie-bite me-2" />Add-ons</h5>
          <button type="button" className="btn-primary-snug" onClick={() => { setErrors({}); setEditing({ ...blank }); }}>
            <i className="fas fa-plus" /> Add Add-on
          </button>
        </div>
        <div className="table-responsive">
          <table className="table-custom">
            <thead>
              <tr><th>Add-on</th><th>Price</th><th>Scope</th><th>Applies to</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {addOns.length === 0 && <EmptyRow colSpan={5} title="No add-ons" />}
              {addOns.map((addOn) => (
                <tr key={addOn.id}>
                  <td data-label="Add-on"><strong>{addOn.name}</strong></td>
                  <td data-label="Price">+{egp(addOn.price)}</td>
                  <td data-label="Scope"><span className="admin-scope-pill">{addOn.scope}</span></td>
                  <td data-label="Applies to">{appliesTo(addOn)}</td>
                  <td data-label="Actions">
                    <div className="admin-row-actions">
                      <button type="button" className="btn-action" onClick={() => { setErrors({}); setEditing({ ...blank, ...addOn, price: addOn.price }); }}><i className="fas fa-pen" /> Edit</button>
                      <button type="button" className="btn-action delete" onClick={() => { if (window.confirm(`Delete add-on “${addOn.name}”?`)) { deleteAddOn(addOn.id); notify('Add-on deleted.'); } }}>
                        <i className="fas fa-trash" /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <AdminModal
          title={editing.id ? 'Edit add-on' : 'Add add-on'}
          subtitle="Add-ons appear in the product details modal."
          onClose={() => setEditing(null)}
          footer={<><button type="button" className="btn-sec" onClick={() => setEditing(null)}>Cancel</button><button type="submit" form="addon-form" className="btn-primary-snug"><i className="fas fa-check" /> Save</button></>}
        >
          <form id="addon-form" onSubmit={submit} noValidate>
            <div className="row g-3">
              <div className="col-md-7">
                <Field label="Name" htmlFor="a-name" error={errors.name}>
                  <input id="a-name" value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} placeholder="Caramel Syrup" />
                </Field>
              </div>
              <div className="col-md-5">
                <Field label="Price adjustment (EGP)" htmlFor="a-price" error={errors.price}>
                  <input id="a-price" type="number" min="0" step="0.5" value={editing.price} onChange={(event) => setEditing({ ...editing, price: event.target.value })} />
                </Field>
              </div>
              <div className="col-12">
                <Field label="Scope" htmlFor="a-scope">
                  <select id="a-scope" value={editing.scope} onChange={(event) => setEditing({ ...editing, scope: event.target.value })}>
                    <option value="global">Global — every product</option>
                    <option value="category">Category — all products in one category</option>
                    <option value="subcategory">Subcategory — one menu group</option>
                    <option value="product">Product — a single item</option>
                  </select>
                </Field>
              </div>
              {editing.scope === 'category' && (
                <div className="col-12">
                  <Field label="Category" htmlFor="a-cat" error={errors.target}>
                    <select id="a-cat" value={editing.categoryId} onChange={(event) => setEditing({ ...editing, categoryId: event.target.value })}>
                      <option value="">Choose…</option>
                      {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
                    </select>
                  </Field>
                </div>
              )}
              {editing.scope === 'subcategory' && (
                <div className="col-12">
                  <Field label="Subcategory" htmlFor="a-sub" error={errors.target}>
                    <select id="a-sub" value={editing.subcategoryId} onChange={(event) => setEditing({ ...editing, subcategoryId: event.target.value })}>
                      <option value="">Choose…</option>
                      {subcategories.map((sub) => <option key={sub.id} value={sub.id}>{sub.name}</option>)}
                    </select>
                  </Field>
                </div>
              )}
              {editing.scope === 'product' && (
                <div className="col-12">
                  <Field label="Product" htmlFor="a-product" error={errors.target}>
                    <select id="a-product" value={editing.productId} onChange={(event) => setEditing({ ...editing, productId: event.target.value })}>
                      <option value="">Choose…</option>
                      {products.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}
                    </select>
                  </Field>
                </div>
              )}
            </div>
          </form>
        </AdminModal>
      )}
    </>
  );
}

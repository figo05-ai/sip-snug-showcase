import { useState } from 'react';
import { useDemo } from '../../store/DemoStore';
import { AdminModal, EmptyRow, Field } from './ui';

export default function AdminSubcategories() {
  const { subcategories, categories, products, saveSubcategory, deleteSubcategory, notify } = useDemo();
  const [editing, setEditing] = useState(null);
  const [errors, setErrors] = useState({});

  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (!editing.name.trim()) next.name = 'Name is required.';
    if (!editing.categoryId) next.categoryId = 'Choose a category.';
    setErrors(next);
    if (Object.keys(next).length) return;
    saveSubcategory(editing);
    notify(editing.id ? 'Subcategory updated.' : 'Subcategory added.');
    setEditing(null);
  };

  return (
    <>
      <div className="panel-card">
        <div className="panel-head admin-panel-head">
          <h5 className="panel-title"><i className="fas fa-tags me-2" />Subcategories</h5>
          <button type="button" className="btn-primary-snug" onClick={() => { setErrors({}); setEditing({ id: '', name: '', categoryId: categories[0]?.id || '' }); }}>
            <i className="fas fa-plus" /> Add Subcategory
          </button>
        </div>
        <div className="table-responsive">
          <table className="table-custom">
            <thead>
              <tr><th>Subcategory</th><th>Category</th><th>Products</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {subcategories.length === 0 && <EmptyRow colSpan={4} title="No subcategories" />}
              {subcategories.map((sub) => {
                const count = products.filter((product) => product.subcategoryId === sub.id).length;
                return (
                  <tr key={sub.id}>
                    <td data-label="Subcategory"><strong>{sub.name}</strong></td>
                    <td data-label="Category">{categories.find((category) => category.id === sub.categoryId)?.name || '—'}</td>
                    <td data-label="Products"><span className="admin-count-pill">{count}</span></td>
                    <td data-label="Actions">
                      <div className="admin-row-actions">
                        <button type="button" className="btn-action" onClick={() => { setErrors({}); setEditing({ ...sub }); }}><i className="fas fa-pen" /> Edit</button>
                        <button
                          type="button"
                          className="btn-action delete"
                          onClick={() => {
                            if (window.confirm(`Delete subcategory “${sub.name}”?`)) deleteSubcategory(sub.id);
                          }}
                        >
                          <i className="fas fa-trash" /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <AdminModal
          title={editing.id ? 'Edit subcategory' : 'Add subcategory'}
          onClose={() => setEditing(null)}
          footer={<><button type="button" className="btn-sec" onClick={() => setEditing(null)}>Cancel</button><button type="submit" form="sub-form" className="btn-primary-snug"><i className="fas fa-check" /> Save</button></>}
        >
          <form id="sub-form" onSubmit={submit} noValidate>
            <Field label="Name" htmlFor="s-name" error={errors.name}>
              <input id="s-name" value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} placeholder="Iced Tea" />
            </Field>
            <Field label="Parent category" htmlFor="s-cat" error={errors.categoryId}>
              <select id="s-cat" value={editing.categoryId} onChange={(event) => setEditing({ ...editing, categoryId: event.target.value })}>
                {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
              </select>
            </Field>
          </form>
        </AdminModal>
      )}
    </>
  );
}

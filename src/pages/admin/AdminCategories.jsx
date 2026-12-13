import { useMemo, useState } from 'react';
import { useDemo } from '../../store/DemoStore';
import { AdminModal, Field, readImageFile } from './ui';

export default function AdminCategories() {
  const { categories, products, saveCategory, deleteCategory, notify } = useDemo();
  const [editing, setEditing] = useState(null);
  const [errors, setErrors] = useState({});

  const imageOptions = useMemo(() => [...new Set(categories.map((category) => category.image))], [categories]);

  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (!editing.name.trim()) next.name = 'Category name is required.';
    setErrors(next);
    if (Object.keys(next).length) return;
    saveCategory({
      ...editing,
      slug: editing.id ? editing.slug : editing.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    });
    notify(editing.id ? 'Category updated.' : 'Category added to the storefront.');
    setEditing(null);
  };

  const upload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const image = await readImageFile(file);
      setEditing((current) => ({ ...current, image }));
    } catch {
      notify('Could not read that image.', 'error');
    }
  };

  return (
    <>
      <div className="panel-card">
        <div className="panel-head admin-panel-head">
          <h5 className="panel-title"><i className="fas fa-layer-group me-2" />Menu Categories</h5>
          <button type="button" className="btn-primary-snug" onClick={() => { setErrors({}); setEditing({ id: '', name: '', description: '', image: imageOptions[0] }); }}>
            <i className="fas fa-plus" /> Add Category
          </button>
        </div>
        <div className="admin-category-grid">
          {categories.map((category) => {
            const count = products.filter((product) => product.categoryId === category.id).length;
            return (
              <article className="admin-category-card" key={category.id}>
                <img src={category.image} alt="" loading="lazy" />
                <div className="admin-category-body">
                  <div className="d-flex justify-content-between align-items-start gap-2">
                    <div>
                      <h3>{category.name}</h3>
                      <p>{category.description}</p>
                    </div>
                    <span className="admin-count-pill">{count}</span>
                  </div>
                  <div className="admin-category-foot">
                    <span>{count} products</span>
                    <div className="admin-row-actions">
                      <button type="button" className="btn-action" onClick={() => { setErrors({}); setEditing({ ...category }); }}><i className="fas fa-pen" /> Edit</button>
                      <button
                        type="button"
                        className="btn-action delete"
                        onClick={() => {
                          if (window.confirm(`Delete category “${category.name}”? Products must be moved first.`)) {
                            deleteCategory(category.id);
                          }
                        }}
                      >
                        <i className="fas fa-trash" /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {editing && (
        <AdminModal
          title={editing.id ? 'Edit category' : 'Add category'}
          onClose={() => setEditing(null)}
          footer={<><button type="button" className="btn-sec" onClick={() => setEditing(null)}>Cancel</button><button type="submit" form="category-form" className="btn-primary-snug"><i className="fas fa-check" /> Save</button></>}
        >
          <form id="category-form" onSubmit={submit} noValidate>
            <Field label="Name" htmlFor="c-name" error={errors.name}>
              <input id="c-name" value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} placeholder="Tea & Tisanes" />
            </Field>
            <Field label="Description" htmlFor="c-desc">
              <textarea id="c-desc" rows="3" value={editing.description} onChange={(event) => setEditing({ ...editing, description: event.target.value })} placeholder="A short storefront description." />
            </Field>
            <Field label="Image" htmlFor="c-image">
              <select id="c-image" value={editing.image.startsWith('data:') ? '' : editing.image} onChange={(event) => setEditing({ ...editing, image: event.target.value || editing.image })}>
                {editing.image.startsWith('data:') && <option value="">Uploaded image</option>}
                {imageOptions.map((image) => <option key={image} value={image}>{image.split('/').pop()}</option>)}
              </select>
            </Field>
            <Field label="Or upload an image" htmlFor="c-file" hint="Saved in this browser only.">
              <input id="c-file" type="file" accept="image/*" onChange={upload} />
            </Field>
            <div className="admin-image-preview compact">
              <img src={editing.image} alt="Category preview" />
              <span>Storefront preview</span>
            </div>
          </form>
        </AdminModal>
      )}
    </>
  );
}

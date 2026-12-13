import { useState } from 'react';
import { useDemo } from '../../store/DemoStore';
import { AdminModal, Field } from './ui';

export default function AdminLocations() {
  const { locations, saveLocation, deleteLocation, notify } = useDemo();
  const [editing, setEditing] = useState(null);
  const [errors, setErrors] = useState({});

  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (!editing.name.trim()) next.name = 'Location name is required.';
    if (!editing.address.trim()) next.address = 'Address is required.';
    setErrors(next);
    if (Object.keys(next).length) return;
    saveLocation(editing);
    notify(editing.id ? 'Store location updated.' : 'Store location added.');
    setEditing(null);
  };

  return (
    <>
      <div className="admin-location-grid">
        {locations.map((location) => (
          <article className="admin-location-card" key={location.id}>
            <div className="admin-location-icon"><i className="fas fa-store" /></div>
            <h3>{location.name}</h3>
            <p>{location.note}</p>
            <dl>
              <div><dt><i className="fas fa-location-dot" /> Address</dt><dd>{location.address}</dd></div>
              <div><dt><i className="fas fa-phone" /> Phone</dt><dd>{location.phone}</dd></div>
              <div><dt><i className="fas fa-clock" /> Hours</dt><dd>{location.hours}</dd></div>
            </dl>
            <div className="admin-row-actions">
              <button type="button" className="btn-action" onClick={() => { setErrors({}); setEditing({ ...location }); }}><i className="fas fa-pen" /> Edit</button>
              <button
                type="button"
                className="btn-action delete"
                onClick={() => {
                  if (window.confirm(`Remove “${location.name}” from the demo?`)) { deleteLocation(location.id); notify('Location removed.'); }
                }}
              >
                <i className="fas fa-trash" /> Delete
              </button>
            </div>
          </article>
        ))}
        <button
          type="button"
          className="admin-location-add"
          onClick={() => { setErrors({}); setEditing({ id: '', name: '', address: '', phone: '19696', hours: 'Daily · 9:00 AM – 11:00 PM', note: '' }); }}
        >
          <i className="fas fa-plus" />
          <span>Add store location</span>
        </button>
      </div>

      {editing && (
        <AdminModal
          title={editing.id ? 'Edit store location' : 'Add store location'}
          onClose={() => setEditing(null)}
          footer={<><button type="button" className="btn-sec" onClick={() => setEditing(null)}>Cancel</button><button type="submit" form="loc-form" className="btn-primary-snug"><i className="fas fa-check" /> Save</button></>}
        >
          <form id="loc-form" onSubmit={submit} noValidate>
            <Field label="Location name" htmlFor="l-name" error={errors.name}>
              <input id="l-name" value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} placeholder="Sip & Snug — Zamalek" />
            </Field>
            <Field label="Address" htmlFor="l-address" error={errors.address}>
              <input id="l-address" value={editing.address} onChange={(event) => setEditing({ ...editing, address: event.target.value })} placeholder="Street, district, city" />
            </Field>
            <div className="row g-3">
              <div className="col-md-5">
                <Field label="Phone" htmlFor="l-phone">
                  <input id="l-phone" value={editing.phone} onChange={(event) => setEditing({ ...editing, phone: event.target.value })} />
                </Field>
              </div>
              <div className="col-md-7">
                <Field label="Hours" htmlFor="l-hours">
                  <input id="l-hours" value={editing.hours} onChange={(event) => setEditing({ ...editing, hours: event.target.value })} />
                </Field>
              </div>
            </div>
            <Field label="Short note" htmlFor="l-note">
              <textarea id="l-note" rows="2" value={editing.note} onChange={(event) => setEditing({ ...editing, note: event.target.value })} placeholder="What makes this location special?" />
            </Field>
          </form>
        </AdminModal>
      )}
    </>
  );
}

import { useState } from 'react';
import { useDemo } from '../../store/DemoStore';
import { AdminModal, EmptyRow, Field } from './ui';
import { egp } from '../../lib/format';

const blank = { id: '', name: '', fee: '20', minOrder: '50', estimatedTime: '25-35 min' };

export default function AdminDeliveryZones() {
  const { deliveryZones, saveZone, deleteZone, notify } = useDemo();
  const [editing, setEditing] = useState(null);
  const [errors, setErrors] = useState({});

  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (!editing.name.trim()) next.name = 'Zone name is required.';
    if (!(Number(editing.fee) >= 0)) next.fee = 'Enter a delivery fee.';
    if (!(Number(editing.minOrder) >= 0)) next.minOrder = 'Enter a minimum order.';
    setErrors(next);
    if (Object.keys(next).length) return;
    saveZone(editing);
    notify(editing.id ? 'Delivery zone updated.' : 'Delivery zone added.');
    setEditing(null);
  };

  return (
    <>
      <div className="panel-card">
        <div className="panel-head admin-panel-head">
          <h5 className="panel-title"><i className="fas fa-truck me-2" />Delivery Zones</h5>
          <button type="button" className="btn-primary-snug" onClick={() => { setErrors({}); setEditing({ ...blank }); }}>
            <i className="fas fa-plus" /> Add Zone
          </button>
        </div>
        <div className="table-responsive">
          <table className="table-custom">
            <thead><tr><th>Zone</th><th>Delivery fee</th><th>Minimum order</th><th>Estimated time</th><th>Actions</th></tr></thead>
            <tbody>
              {deliveryZones.length === 0 && <EmptyRow colSpan={5} title="No delivery zones" text="Add one so checkout can calculate delivery." />}
              {deliveryZones.map((zone) => (
                <tr key={zone.id}>
                  <td data-label="Zone"><strong>{zone.name}</strong></td>
                  <td data-label="Fee">{egp(zone.fee)}</td>
                  <td data-label="Minimum">{egp(zone.minOrder)}</td>
                  <td data-label="Time">{zone.estimatedTime}</td>
                  <td data-label="Actions">
                    <div className="admin-row-actions">
                      <button type="button" className="btn-action" onClick={() => { setErrors({}); setEditing({ ...zone }); }}><i className="fas fa-pen" /> Edit</button>
                      <button
                        type="button"
                        className="btn-action delete"
                        onClick={() => {
                          if (window.confirm(`Delete the “${zone.name}” delivery zone?`)) { deleteZone(zone.id); notify('Delivery zone removed.'); }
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
        <p className="admin-footnote"><i className="fas fa-circle-info" /> These fees and minimums are used by the cart estimate and the checkout validation.</p>
      </div>

      {editing && (
        <AdminModal
          title={editing.id ? 'Edit delivery zone' : 'Add delivery zone'}
          onClose={() => setEditing(null)}
          footer={<><button type="button" className="btn-sec" onClick={() => setEditing(null)}>Cancel</button><button type="submit" form="zone-form" className="btn-primary-snug"><i className="fas fa-check" /> Save</button></>}
        >
          <form id="zone-form" onSubmit={submit} noValidate>
            <Field label="Zone name" htmlFor="z-name" error={errors.name}>
              <input id="z-name" value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} placeholder="Heliopolis" />
            </Field>
            <div className="row g-3">
              <div className="col-md-4">
                <Field label="Fee (EGP)" htmlFor="z-fee" error={errors.fee}>
                  <input id="z-fee" type="number" min="0" value={editing.fee} onChange={(event) => setEditing({ ...editing, fee: event.target.value })} />
                </Field>
              </div>
              <div className="col-md-4">
                <Field label="Minimum order" htmlFor="z-min" error={errors.minOrder}>
                  <input id="z-min" type="number" min="0" value={editing.minOrder} onChange={(event) => setEditing({ ...editing, minOrder: event.target.value })} />
                </Field>
              </div>
              <div className="col-md-4">
                <Field label="Estimated time" htmlFor="z-time">
                  <input id="z-time" value={editing.estimatedTime} onChange={(event) => setEditing({ ...editing, estimatedTime: event.target.value })} placeholder="25-35 min" />
                </Field>
              </div>
            </div>
          </form>
        </AdminModal>
      )}
    </>
  );
}

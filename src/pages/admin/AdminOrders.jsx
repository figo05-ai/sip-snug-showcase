import { useState } from 'react';
import { useDemo } from '../../store/DemoStore';
import { AdminModal, EmptyRow, StatusBadge } from './ui';
import InvoicePreview from '../../components/InvoicePreview';
import { egp, formatDate, ORDER_STATUSES, statusLabel } from '../../lib/format';

export default function AdminOrders() {
  const { orders, updateOrderStatus, notify } = useDemo();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [invoice, setInvoice] = useState(null);
  const [details, setDetails] = useState(null);

  const filtered = orders.filter((order) => {
    const term = search.trim().toLowerCase();
    const matchesTerm =
      !term ||
      order.id.toLowerCase().includes(term) ||
      order.customer.name.toLowerCase().includes(term) ||
      order.customer.email.toLowerCase().includes(term);
    const matchesStatus = status === 'all' || order.status === status;
    return matchesTerm && matchesStatus;
  });

  const changeStatus = (order, next) => {
    if (next === order.status) return;
    if (next === 'cancelled' && !window.confirm(`Cancel ${order.id}? Stock will be returned to the catalogue.`)) return;
    updateOrderStatus(order.id, next);
    notify(`${order.id} moved to “${statusLabel(next)}”${next === 'cancelled' ? ' and stock restored' : ''}.`);
  };

  return (
    <>
      <div className="admin-order-stats">
        {[
          ['pending', 'Pending'],
          ['confirmed', 'Confirmed'],
          ['preparing', 'Preparing'],
          ['out_for_delivery', 'On the way'],
          ['delivered', 'Delivered'],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            className={`admin-order-stat ${status === value ? 'active' : ''}`}
            onClick={() => setStatus(status === value ? 'all' : value)}
          >
            <strong>{orders.filter((order) => order.status === value).length}</strong>
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className="panel-card">
        <div className="panel-head admin-panel-head">
          <h5 className="panel-title"><i className="fas fa-shopping-bag me-2" />Orders Management</h5>
          <div className="admin-head-actions">
            <label className="admin-search">
              <i className="fas fa-search" />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search order or customer…" aria-label="Search orders" />
            </label>
            <select className="admin-filter-select" value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status">
              <option value="all">All statuses</option>
              {ORDER_STATUSES.map((value) => <option key={value} value={value}>{statusLabel(value)}</option>)}
            </select>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table-custom admin-orders-table">
            <thead>
              <tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Payment</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.length === 0 && <EmptyRow colSpan={7} icon="fa-receipt" title="No orders match" text="Place a demo order from the storefront to see it here." />}
              {filtered.map((order) => (
                <tr key={order.id}>
                  <td data-label="Order"><strong>{order.id}</strong><small className="admin-row-sub">{order.items.length} items · {order.fulfillment}</small></td>
                  <td data-label="Customer">
                    <strong>{order.customer.name}</strong>
                    <small className="admin-row-sub">{order.customer.email}</small>
                  </td>
                  <td data-label="Date">{formatDate(order.createdAt)}</td>
                  <td data-label="Total"><strong>{egp(order.total)}</strong></td>
                  <td data-label="Payment">{order.payment === 'cash' ? 'Cash' : 'Demo card'}</td>
                  <td data-label="Status">
                    <select
                      className="admin-status-select"
                      value={order.status}
                      onChange={(event) => changeStatus(order, event.target.value)}
                      aria-label={`Status for ${order.id}`}
                    >
                      {ORDER_STATUSES.map((value) => <option key={value} value={value}>{statusLabel(value)}</option>)}
                    </select>
                    <StatusBadge status={order.status} />
                  </td>
                  <td data-label="Actions">
                    <div className="admin-row-actions">
                      <button type="button" className="btn-action" onClick={() => setDetails(order)}><i className="fas fa-eye" /> View</button>
                      <button type="button" className="btn-action" onClick={() => setInvoice(order)}><i className="fas fa-file-invoice" /> Invoice</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {details && (
        <AdminModal
          title={`Order ${details.id}`}
          subtitle={`${formatDate(details.createdAt)} · ${details.customer.name}`}
          onClose={() => setDetails(null)}
          wide
          footer={<><button type="button" className="btn-sec" onClick={() => setDetails(null)}>Close</button><button type="button" className="btn-primary-snug" onClick={() => { setInvoice(details); setDetails(null); }}><i className="fas fa-file-invoice" /> Preview invoice</button></>}
        >
          <div className="admin-order-detail">
            <div className="admin-order-detail-grid">
              <div><span>Status</span><StatusBadge status={details.status} /></div>
              <div><span>Payment</span><strong>{details.payment === 'cash' ? 'Cash on delivery' : 'Demo card'}</strong></div>
              <div><span>Fulfilment</span><strong>{details.fulfillment === 'pickup' ? 'Pickup' : 'Delivery'}</strong></div>
              <div><span>Phone</span><strong>{details.customer.phone}</strong></div>
              <div className="wide"><span>Address</span><strong>{details.customer.address}</strong></div>
              {details.notes && <div className="wide"><span>Notes</span><strong>{details.notes}</strong></div>}
            </div>
            <table className="admin-detail-table">
              <thead><tr><th>Item</th><th>Extras</th><th>Qty</th><th>Price</th></tr></thead>
              <tbody>
                {details.items.map((item, index) => (
                  <tr key={`${item.productId}-${index}`}>
                    <td>{item.name}{item.variant ? ` · ${item.variant}` : ''}</td>
                    <td>{item.addOns.length ? item.addOns.map((addOn) => addOn.name).join(', ') : '—'}</td>
                    <td>{item.qty}</td>
                    <td>{egp(item.price * item.qty)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="admin-detail-totals">
              <div><span>Subtotal</span><strong>{egp(details.subtotal)}</strong></div>
              <div><span>Delivery</span><strong>{details.deliveryFee ? egp(details.deliveryFee) : 'Free'}</strong></div>
              <div><span>Total</span><strong>{egp(details.total)}</strong></div>
            </div>
          </div>
        </AdminModal>
      )}

      {invoice && <InvoicePreview order={invoice} onClose={() => setInvoice(null)} />}
    </>
  );
}

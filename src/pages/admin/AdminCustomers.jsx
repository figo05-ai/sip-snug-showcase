import { useState } from 'react';
import { useDemo } from '../../store/DemoStore';
import { AdminModal } from './ui';
import InvoicePreview from '../../components/InvoicePreview';
import { egp, formatDate, statusLabel } from '../../lib/format';

export default function AdminCustomers() {
  const { customers, orders, products, categories, notify } = useDemo();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [invoice, setInvoice] = useState(null);

  const rows = customers
    .map((customer) => {
      const customerOrders = orders.filter(
        (order) => order.customer.email.toLowerCase() === customer.email.toLowerCase(),
      );
      const spend = customerOrders
        .filter((order) => order.status !== 'cancelled')
        .reduce((sum, order) => sum + order.total, 0);
      const last = [...customerOrders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0];
      return { ...customer, orders: customerOrders, spend, last };
    })
    .filter(
      (customer) =>
        !search.trim() ||
        customer.name.toLowerCase().includes(search.toLowerCase()) ||
        customer.email.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => b.spend - a.spend);

  const topCategory = (customerOrders) => {
    const counts = new Map();
    customerOrders.forEach((order) => {
      order.items.forEach((item) => {
        const product = products.find((entry) => entry.id === item.productId);
        if (!product) return;
        counts.set(product.categoryId, (counts.get(product.categoryId) || 0) + item.qty);
      });
    });
    const [winner] = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    return winner ? categories.find((category) => category.id === winner[0])?.name || '—' : '—';
  };

  return (
    <>
      <div className="admin-inventory-banner">
        <div><i className="fas fa-users" /><strong>{customers.length}</strong><span>demo profiles</span></div>
        <div><i className="fas fa-receipt" /><strong>{orders.length}</strong><span>orders stored</span></div>
        <div><i className="fas fa-coins" /><strong>{egp(rows.reduce((sum, customer) => sum + customer.spend, 0))}</strong><span>sample spend</span></div>
        <div><i className="fas fa-heart" /><strong>{rows.filter((customer) => customer.orders.length > 0).length}</strong><span>repeat customers</span></div>
      </div>

      <div className="panel-card">
        <div className="panel-head admin-panel-head">
          <h5 className="panel-title"><i className="fas fa-users me-2" />Customer Management</h5>
          <label className="admin-search">
            <i className="fas fa-search" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search customers…" aria-label="Search customers" />
          </label>
        </div>
        <div className="table-responsive">
          <table className="table-custom">
            <thead><tr><th>Customer</th><th>Contact</th><th>Orders</th><th>Sample spend</th><th>Last order</th><th>Actions</th></tr></thead>
            <tbody>
              {rows.map((customer) => (
                <tr key={customer.id}>
                  <td data-label="Customer">
                    <div className="d-flex align-items-center gap-2">
                      <span className="admin-avatar">{customer.name.slice(0, 1)}</span>
                      <div>
                        <strong>{customer.name}</strong>
                        <small className="admin-row-sub">Joined {formatDate(customer.joined)}</small>
                      </div>
                    </div>
                  </td>
                  <td data-label="Contact">
                    <strong>{customer.email}</strong>
                    <small className="admin-row-sub">{customer.phone || 'No phone saved'}</small>
                  </td>
                  <td data-label="Orders"><span className="admin-count-pill">{customer.orders.length}</span></td>
                  <td data-label="Spend"><strong>{egp(customer.spend)}</strong></td>
                  <td data-label="Last order">{customer.last ? `${customer.last.id} · ${statusLabel(customer.last.status)}` : '—'}</td>
                  <td data-label="Actions">
                    <button type="button" className="btn-action" onClick={() => setSelected(customer)}><i className="fas fa-eye" /> View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="admin-footnote"><i className="fas fa-circle-info" /> Profiles include the four seeded demo customers plus anyone who signs in on this browser.</p>
      </div>

      {selected && (
        <AdminModal
          title={selected.name}
          subtitle={`${selected.email} · ${selected.phone || 'No phone'} · joined ${formatDate(selected.joined)}`}
          onClose={() => setSelected(null)}
          wide
          footer={<button type="button" className="btn-sec" onClick={() => setSelected(null)}>Close</button>}
        >
          <div className="admin-customer-summary">
            <div><span>Demo orders</span><strong>{selected.orders.length}</strong></div>
            <div><span>Sample spend</span><strong>{egp(selected.spend)}</strong></div>
            <div><span>Favourite category</span><strong>{topCategory(selected.orders)}</strong></div>
          </div>
          {selected.orders.length === 0 ? (
            <div className="admin-empty"><i className="fas fa-receipt" /><strong>No orders yet</strong><span>This profile has not placed a demo order.</span></div>
          ) : (
            <table className="admin-detail-table">
              <thead><tr><th>Order</th><th>Date</th><th>Status</th><th>Total</th><th /></tr></thead>
              <tbody>
                {selected.orders.map((order) => (
                  <tr key={order.id}>
                    <td><strong>{order.id}</strong></td>
                    <td>{formatDate(order.createdAt)}</td>
                    <td>{statusLabel(order.status)}</td>
                    <td>{egp(order.total)}</td>
                    <td><button type="button" className="btn-action" onClick={() => { setInvoice(order); notify(`Previewing ${order.id}.`); }}><i className="fas fa-file-invoice" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </AdminModal>
      )}

      {invoice && <InvoicePreview order={invoice} onClose={() => setInvoice(null)} />}
    </>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDemo } from '../store/DemoStore';
import InvoicePreview from '../components/InvoicePreview';
import { egp, formatDate, statusLabel } from '../lib/format';

export default function AccountOrdersPage() {
  const { session, userOrders } = useDemo();
  const [invoice, setInvoice] = useState(null);
  const [expanded, setExpanded] = useState(null);

  if (!session) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="empty-state">
            <div className="empty-icon"><i className="fas fa-box" /></div>
            <h2>Sign in to see your orders</h2>
            <p>Order history is tied to the local demo profile.</p>
            <Link to="/login" className="btn-red">Sign in</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section account-page">
      <div className="container">
        <div className="page-head">
          <div>
            <span className="slbl">Order History</span>
            <h1 className="stitle">My <span>Orders</span></h1>
            <p className="sdesc m-0">Every demo order placed from this browser, plus sample orders for this profile.</p>
          </div>
          <Link to="/menu" className="btn-sec"><i className="fas fa-coffee" />Order again</Link>
        </div>

        {userOrders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon"><i className="fas fa-receipt" /></div>
            <h2>No orders yet</h2>
            <p>Place a demo order and it will appear here instantly — and in the admin dashboard.</p>
            <Link to="/menu" className="btn-red">Browse the menu</Link>
          </div>
        ) : (
          <div className="order-history">
            {userOrders.map((order) => (
              <article className="order-card" key={order.id}>
                <div className="order-card-head">
                  <div>
                    <strong>{order.id}</strong>
                    <span>{formatDate(order.createdAt)} · {order.items.length} items · {order.fulfillment === 'pickup' ? 'Pickup' : 'Delivery'}</span>
                  </div>
                  <span className={`status-pill status-${order.status}`}>{statusLabel(order.status)}</span>
                  <em>{egp(order.total)}</em>
                  <button type="button" className="order-toggle" aria-expanded={expanded === order.id} onClick={() => setExpanded(expanded === order.id ? null : order.id)}>
                    {expanded === order.id ? 'Hide' : 'Details'} <i className={`fas fa-chevron-${expanded === order.id ? 'up' : 'down'}`} />
                  </button>
                </div>

                <div className="order-progress">
                  {['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered'].map((step, index) => {
                    const steps = ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered'];
                    const currentIndex = order.status === 'cancelled' ? -1 : steps.indexOf(order.status);
                    const done = currentIndex >= index;
                    return (
                      <div key={step} className={`order-step ${done ? 'done' : ''} ${order.status === 'cancelled' ? 'cancelled' : ''}`}>
                        <span className="dot">{done ? <i className="fas fa-check" /> : index + 1}</span>
                        <small>{statusLabel(step)}</small>
                      </div>
                    );
                  })}
                </div>

                {expanded === order.id && (
                  <div className="order-card-body">
                    <ul>
                      {order.items.map((item, index) => (
                        <li key={`${item.productId}-${index}`}>
                          <img src={item.image} alt="" loading="lazy" />
                          <span><strong>{item.qty}× {item.name}</strong>{item.variant ? ` · ${item.variant}` : ''}{item.addOns.length ? ` · ${item.addOns.map((addOn) => addOn.name).join(', ')}` : ''}</span>
                          <em>{egp(item.price * item.qty)}</em>
                        </li>
                      ))}
                    </ul>
                    <div className="order-card-foot">
                      <p><i className="fas fa-location-dot" /> {order.customer.address}</p>
                      {order.notes && <p><i className="fas fa-note-sticky" /> {order.notes}</p>}
                      <button type="button" className="btn-sec" onClick={() => setInvoice(order)}><i className="fas fa-file-invoice" />Invoice preview</button>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>

      {invoice && <InvoicePreview order={invoice} onClose={() => setInvoice(null)} />}
    </section>
  );
}

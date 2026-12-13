import { Link, useParams } from 'react-router-dom';
import { useDemo } from '../store/DemoStore';
import { egp, formatDate } from '../lib/format';

export default function ConfirmationPage() {
  const { orderId } = useParams();
  const { orders } = useDemo();
  const order = orders.find((item) => item.id === orderId);

  if (!order) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="empty-state">
            <div className="empty-icon"><i className="fas fa-receipt" /></div>
            <h2>Order not found</h2>
            <p>This demo order may have been removed when the demo data was reset.</p>
            <Link to="/menu" className="btn-red">Back to the menu</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section confirmation-page">
      <div className="container">
        <div className="confirm-hero">
          <div className="confirm-check"><i className="fas fa-check" /></div>
          <span className="slbl">Demo order placed</span>
          <h1>Thank you, {order.customer.name.split(' ')[0]}!</h1>
          <p>
            Your simulated order <strong>{order.id}</strong> was saved in this browser on{' '}
            {formatDate(order.createdAt)}. No payment was taken and no kitchen was notified.
          </p>
          <div className="confirm-actions">
            <Link to="/account/orders" className="btn-red"><i className="fas fa-box" />Track this order</Link>
            <Link to="/menu" className="btn-sec"><i className="fas fa-coffee" />Order something else</Link>
          </div>
        </div>

        <div className="row g-4 align-items-start">
          <div className="col-lg-7">
            <div className="checkout-card">
              <h2 className="mb-3">Order details</h2>
              <ul className="checkout-items">
                {order.items.map((item, index) => (
                  <li key={`${item.productId}-${index}`}>
                    <img src={item.image} alt="" loading="lazy" />
                    <div>
                      <strong>{item.qty}× {item.name}</strong>
                      <span>
                        {item.variant ? `${item.variant} · ` : ''}
                        {item.addOns.length ? item.addOns.map((addOn) => addOn.name).join(', ') : 'No extras'}
                      </span>
                    </div>
                    <em>{egp(item.price * item.qty)}</em>
                  </li>
                ))}
              </ul>
              <dl className="confirm-totals">
                <div><dt>Subtotal</dt><dd>{egp(order.subtotal)}</dd></div>
                <div><dt>{order.fulfillment === 'pickup' ? 'Pickup' : 'Delivery'}</dt><dd>{order.deliveryFee ? egp(order.deliveryFee) : 'Free'}</dd></div>
                <div className="grand"><dt>Total</dt><dd>{egp(order.total)}</dd></div>
              </dl>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="summary-card">
              <h2>Delivery &amp; payment</h2>
              <div className="confirm-info">
                <div><span>Status</span><strong className={`status-pill status-${order.status}`}>{order.status.replace(/_/g, ' ')}</strong></div>
                <div><span>{order.fulfillment === 'pickup' ? 'Pickup at' : 'Address'}</span><strong>{order.customer.address}</strong></div>
                <div><span>Phone</span><strong>{order.customer.phone}</strong></div>
                <div><span>Payment</span><strong>{order.payment === 'cash' ? 'Cash on delivery (demo)' : 'Demo card'}</strong></div>
                {order.notes && <div><span>Notes</span><strong>{order.notes}</strong></div>}
              </div>
              <p className="summary-note mt-3"><i className="fas fa-circle-info" /> Open the admin demo to move this order through the status flow.</p>
              <Link to="/admin/orders" className="btn-sec w-100 justify-content-center"><i className="fas fa-gauge-high" />Open admin orders</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

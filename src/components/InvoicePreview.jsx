import { useEffect, useRef } from 'react';
import { egp, formatDate, statusLabel } from '../lib/format';

export default function InvoicePreview({ order, onClose }) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && onCloseRef.current();
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, []);

  if (!order) return null;

  return (
    <div className="invoice-overlay" role="dialog" aria-modal="true" aria-label={`Invoice ${order.id}`} onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div className="invoice-sheet">
        <div className="invoice-toolbar no-print">
          <button type="button" className="btn-sec" onClick={onClose}><i className="fas fa-arrow-left" />Close</button>
          <button type="button" className="btn-red" onClick={() => window.print()}><i className="fas fa-print" />Print / save PDF</button>
        </div>

        <div className="invoice-head">
          <div className="invoice-brand">
            <div className="invoice-logo"><i className="fas fa-mug-hot" /></div>
            <div>
              <strong>Sip &amp; Snug</strong>
              <span>Coffee House &amp; Cafe · Nasr City, Cairo</span>
            </div>
          </div>
          <div className="invoice-meta">
            <h2>Invoice</h2>
            <strong>{order.id}</strong>
            <span>{formatDate(order.createdAt)}</span>
            <span className={`status-pill status-${order.status}`}>{statusLabel(order.status)}</span>
          </div>
        </div>

        <div className="invoice-parties">
          <div>
            <span>Billed to</span>
            <strong>{order.customer.name}</strong>
            <p>{order.customer.email}<br />{order.customer.phone}<br />{order.customer.address}</p>
          </div>
          <div>
            <span>Fulfilment</span>
            <strong>{order.fulfillment === 'pickup' ? 'Store pickup' : 'Delivery'}</strong>
            <p>{order.payment === 'cash' ? 'Cash on delivery (demo)' : 'Demo card'}<br />Demo invoice — not a tax document.</p>
          </div>
        </div>

        <table className="invoice-table">
          <thead>
            <tr><th>Item</th><th>Extras</th><th>Qty</th><th>Unit</th><th>Total</th></tr>
          </thead>
          <tbody>
            {order.items.map((item, index) => (
              <tr key={`${item.productId}-${index}`}>
                <td>{item.name}{item.variant ? ` · ${item.variant}` : ''}</td>
                <td>{item.addOns.length ? item.addOns.map((addOn) => addOn.name).join(', ') : '—'}</td>
                <td>{item.qty}</td>
                <td>{egp(item.price)}</td>
                <td>{egp(item.price * item.qty)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="invoice-totals">
          <div><span>Subtotal</span><strong>{egp(order.subtotal)}</strong></div>
          <div><span>{order.fulfillment === 'pickup' ? 'Pickup' : 'Delivery fee'}</span><strong>{order.deliveryFee ? egp(order.deliveryFee) : 'Free'}</strong></div>
          <div className="grand"><span>Total</span><strong>{egp(order.total)}</strong></div>
        </div>

        {order.notes && <p className="invoice-notes"><strong>Notes:</strong> {order.notes}</p>}
        <p className="invoice-footer">Thank you for visiting Sip &amp; Snug. This is a generated demo invoice.</p>
      </div>
    </div>
  );
}

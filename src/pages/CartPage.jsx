import { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductModal from '../components/ProductModal';
import { useDemo } from '../store/DemoStore';
import { egp } from '../lib/format';

export default function CartPage() {
  const { cartLines, cartCount, subtotal, updateLine, removeLine, clearCart, deliveryZones, notify } = useDemo();
  const [editing, setEditing] = useState(null);
  const [zoneId, setZoneId] = useState(deliveryZones[0]?.id || '');
  const zone = deliveryZones.find((item) => item.id === zoneId);
  const delivery = zone ? Number(zone.fee) : 0;
  const belowMinimum = zone && subtotal < zone.minOrder;

  const changeQty = (line, delta) => {
    const next = line.qty + delta;
    if (next < 1) return;
    if (next > line.product.stock) {
      notify(`Only ${line.product.stock} of ${line.product.name} available.`, 'error');
      return;
    }
    updateLine(line.id, { qty: next });
  };

  return (
    <section className="page-section cart-page">
      <div className="container">
        <div className="page-head">
          <div>
            <span className="slbl">Your Order</span>
            <h1 className="stitle">Shopping <span>Cart</span></h1>
            <p className="sdesc m-0">Cart state is stored in this browser and survives refreshes.</p>
          </div>
          <Link to="/menu" className="btn-sec"><i className="fas fa-arrow-left" />Continue shopping</Link>
        </div>

        {cartLines.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon"><i className="fas fa-shopping-basket" /></div>
            <h2>Your cart is empty</h2>
            <p>Pick a drink or a bag of beans and it will show up here.</p>
            <Link to="/menu" className="btn-red"><i className="fas fa-coffee" />Browse the menu</Link>
          </div>
        ) : (
          <div className="row g-4 align-items-start">
            <div className="col-lg-8">
              <div className="cart-list">
                {cartLines.map((line) => (
                  <article className="cart-line" key={line.id}>
                    <img src={line.product.image} alt="" className="cart-line-img" loading="lazy" />
                    <div className="cart-line-main">
                      <div className="cart-line-top">
                        <div>
                          <h3>{line.product.name}</h3>
                          <p className="cart-line-meta">
                            {line.variant ? <span>{line.variant}</span> : null}
                            {line.addOns.length > 0 ? (
                              <span>{line.addOns.map((addOn) => addOn.name).join(', ')}</span>
                            ) : (
                              <span>No extras</span>
                            )}
                          </p>
                        </div>
                        <button
                          type="button"
                          className="cart-remove"
                          aria-label={`Remove ${line.product.name}`}
                          onClick={() => { removeLine(line.id); notify(`${line.product.name} removed.`); }}
                        >
                          <i className="fas fa-trash-can" />
                        </button>
                      </div>

                      <div className="cart-line-bottom">
                        <div className="cart-stepper" role="group" aria-label={`Quantity for ${line.product.name}`}>
                          <button type="button" aria-label="Decrease quantity" onClick={() => changeQty(line, -1)} disabled={line.qty <= 1}>
                            <i className="fas fa-minus" />
                          </button>
                          <span>{line.qty}</span>
                          <button type="button" aria-label="Increase quantity" onClick={() => changeQty(line, 1)} disabled={line.qty >= line.product.stock}>
                            <i className="fas fa-plus" />
                          </button>
                        </div>
                        <button type="button" className="cart-edit" onClick={() => setEditing(line)}>
                          <i className="fas fa-pen" /> Edit extras
                        </button>
                        <div className="cart-line-price">
                          <strong>{egp(line.total)}</strong>
                          <small>{egp(line.unitPrice)} each</small>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <button type="button" className="cart-clear" onClick={() => { clearCart(); notify('Cart cleared.'); }}>
                <i className="fas fa-broom" /> Clear cart
              </button>
            </div>

            <div className="col-lg-4">
              <aside className="summary-card">
                <h2>Order summary</h2>
                <dl>
                  <div><dt>Items</dt><dd>{cartCount}</dd></div>
                  <div><dt>Subtotal</dt><dd>{egp(subtotal)}</dd></div>
                  <div>
                    <dt>Delivery estimate</dt>
                    <dd>{delivery ? egp(delivery) : 'Free'}</dd>
                  </div>
                </dl>

                <label className="summary-zone" htmlFor="cart-zone">
                  Delivery area
                  <select id="cart-zone" value={zoneId} onChange={(event) => setZoneId(event.target.value)}>
                    {deliveryZones.map((item) => (
                      <option key={item.id} value={item.id}>{item.name} · {egp(item.fee)} · {item.estimatedTime}</option>
                    ))}
                  </select>
                </label>

                {belowMinimum && (
                  <p className="summary-warning" role="status">
                    <i className="fas fa-circle-info" /> {zone.name} delivery needs {egp(zone.minOrder)}. Add {egp(zone.minOrder - subtotal)} more, or choose pickup at checkout.
                  </p>
                )}

                <div className="summary-total">
                  <span>Estimated total</span>
                  <strong>{egp(subtotal + delivery)}</strong>
                </div>

                <Link
                  to={`/checkout?zone=${zoneId}`}
                  className={`btn-red w-100 justify-content-center ${belowMinimum ? 'disabled-link' : ''}`}
                  aria-disabled={belowMinimum}
                  onClick={(event) => belowMinimum && event.preventDefault()}
                >
                  <i className="fas fa-lock" />Secure checkout
                </Link>
                <p className="summary-note"><i className="fas fa-circle-info" /> Demo checkout — no payment is processed.</p>
              </aside>
            </div>
          </div>
        )}
      </div>

      {editing && (
        <ProductModal
          product={editing.product}
          editLine={editing}
          onClose={() => setEditing(null)}
        />
      )}
    </section>
  );
}

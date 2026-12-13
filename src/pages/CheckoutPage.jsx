import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useDemo } from '../store/DemoStore';
import { egp } from '../lib/format';

export default function CheckoutPage() {
  const { cartLines, cartCount, subtotal, deliveryZones, locations, session, placeOrder, notify } = useDemo();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const initialZone = params.get('zone') || deliveryZones[0]?.id || '';
  const [form, setForm] = useState({
    name: session?.name || '',
    email: session?.email || '',
    phone: '',
    fulfillment: 'delivery',
    address: '',
    zoneId: initialZone,
    notes: '',
    payment: 'cash',
  });
  const [errors, setErrors] = useState({});

  const zone = deliveryZones.find((item) => item.id === form.zoneId);
  const deliveryFee = form.fulfillment === 'pickup' ? 0 : Number(zone?.fee || 0);
  const total = Number(subtotal) + deliveryFee;
  const belowMinimum = form.fulfillment === 'delivery' && zone && subtotal < zone.minOrder;

  const deliveryLabel = useMemo(() => {
    if (form.fulfillment === 'pickup') return 'Pickup — free';
    return zone ? `${zone.name} · ${egp(zone.fee)}` : 'Select an area';
  }, [form.fulfillment, zone]);

  const set = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined, form: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Enter your full name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (!/^[0-9+\s()-]{7,20}$/.test(form.phone.trim())) next.phone = 'Enter a phone number.';
    if (form.payment === 'cash' && form.fulfillment === 'delivery' && !form.address.trim()) {
      next.address = 'Enter a delivery address.';
    }
    if (form.payment === 'demo-card') {
      next.form = 'Demo card payments are simulated. Choose cash on delivery to place the order.';
    }
    if (belowMinimum) next.form = `${zone.name} needs a minimum order of ${egp(zone.minOrder)}.`;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    const address =
      form.fulfillment === 'pickup'
        ? `Pickup — ${locations[0]?.name || 'Sip & Snug'}`
        : form.address.trim();

    const result = placeOrder({
      customer: {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        address,
        zoneId: form.fulfillment === 'delivery' ? form.zoneId : '',
      },
      fulfillment: form.fulfillment,
      payment: form.payment,
      zoneId: form.zoneId,
      notes: form.notes.trim(),
    });

    if (!result.ok) {
      notify(result.message, 'error');
      setErrors({ form: result.message });
      return;
    }

    notify(`Order ${result.order.id} placed — demo only.`);
    navigate(`/confirmation/${result.order.id}`);
  };

  if (cartLines.length === 0) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="empty-state">
            <div className="empty-icon"><i className="fas fa-cash-register" /></div>
            <h2>Nothing to check out</h2>
            <p>Add a drink or two to your cart first.</p>
            <Link to="/menu" className="btn-red"><i className="fas fa-coffee" />Browse the menu</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section checkout-page">
      <div className="container">
        <div className="page-head">
          <div>
            <span className="slbl">Secure Checkout</span>
            <h1 className="stitle">Almost <span>There</span></h1>
            <p className="sdesc m-0">Simulated checkout · no real payment or customer data leaves this browser.</p>
          </div>
          <Link to="/cart" className="btn-sec"><i className="fas fa-arrow-left" />Back to cart</Link>
        </div>

        <form className="row g-4 align-items-start" onSubmit={submit} noValidate>
          <div className="col-lg-7">
            <div className="checkout-card">
              <h2><span>1</span> Contact details</h2>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="flbl" htmlFor="co-name">Full name *</label>
                  <input id="co-name" className="fctrl" value={form.name} onChange={(event) => set('name', event.target.value)} autoComplete="name" aria-invalid={Boolean(errors.name)} />
                  {errors.name && <p className="field-error">{errors.name}</p>}
                </div>
                <div className="col-md-6">
                  <label className="flbl" htmlFor="co-email">Email *</label>
                  <input id="co-email" type="email" className="fctrl" value={form.email} onChange={(event) => set('email', event.target.value)} autoComplete="email" aria-invalid={Boolean(errors.email)} />
                  {errors.email && <p className="field-error">{errors.email}</p>}
                </div>
                <div className="col-md-6">
                  <label className="flbl" htmlFor="co-phone">Phone *</label>
                  <input id="co-phone" type="tel" className="fctrl" value={form.phone} onChange={(event) => set('phone', event.target.value)} autoComplete="tel" aria-invalid={Boolean(errors.phone)} />
                  {errors.phone && <p className="field-error">{errors.phone}</p>}
                </div>
              </div>

              <h2><span>2</span> How should we prepare it?</h2>
              <div className="choice-grid" role="radiogroup" aria-label="Fulfilment method">
                <button type="button" className={`choice ${form.fulfillment === 'delivery' ? 'active' : ''}`} role="radio" aria-checked={form.fulfillment === 'delivery'} onClick={() => set('fulfillment', 'delivery')}>
                  <i className="fas fa-truck-fast" />
                  <strong>Delivery</strong>
                  <span>To your door · sample fees by area</span>
                </button>
                <button type="button" className={`choice ${form.fulfillment === 'pickup' ? 'active' : ''}`} role="radio" aria-checked={form.fulfillment === 'pickup'} onClick={() => set('fulfillment', 'pickup')}>
                  <i className="fas fa-store" />
                  <strong>Pickup</strong>
                  <span>Collect from {locations[0]?.name?.replace('Sip & Snug — ', '') || 'the café'} · free</span>
                </button>
              </div>

              {form.fulfillment === 'delivery' ? (
                <div className="row g-3 mt-1">
                  <div className="col-12">
                    <label className="flbl" htmlFor="co-address">Delivery address *</label>
                    <input id="co-address" className="fctrl" value={form.address} onChange={(event) => set('address', event.target.value)} placeholder="Street, building, floor, landmark" autoComplete="street-address" aria-invalid={Boolean(errors.address)} />
                    {errors.address && <p className="field-error">{errors.address}</p>}
                  </div>
                  <div className="col-md-7">
                    <label className="flbl" htmlFor="co-zone">Delivery area</label>
                    <select id="co-zone" className="fctrl" value={form.zoneId} onChange={(event) => set('zoneId', event.target.value)}>
                      {deliveryZones.map((item) => (
                        <option key={item.id} value={item.id}>{item.name} · {egp(item.fee)} · {item.estimatedTime}</option>
                      ))}
                    </select>
                  </div>
                </div>
              ) : (
                <div className="pickup-note">
                  <i className="fas fa-location-dot" />
                  <div>
                    <strong>{locations[0]?.name}</strong>
                    <span>{locations[0]?.address} · {locations[0]?.hours}</span>
                  </div>
                </div>
              )}

              <h2><span>3</span> Payment</h2>
              <div className="choice-grid" role="radiogroup" aria-label="Payment method">
                <button type="button" className={`choice ${form.payment === 'cash' ? 'active' : ''}`} role="radio" aria-checked={form.payment === 'cash'} onClick={() => set('payment', 'cash')}>
                  <i className="fas fa-money-bill-wave" />
                  <strong>Cash on delivery</strong>
                  <span>Pay when your order arrives (demo)</span>
                </button>
                <button type="button" className={`choice ${form.payment === 'demo-card' ? 'active' : ''}`} role="radio" aria-checked={form.payment === 'demo-card'} onClick={() => set('payment', 'demo-card')}>
                  <i className="fas fa-credit-card" />
                  <strong>Demo card</strong>
                  <span>Shows a simulated card flow</span>
                </button>
              </div>
              {form.payment === 'demo-card' && (
                <p className="demo-card-note" role="note">
                  <i className="fas fa-lock" /> Card payments are disabled in this demo. Choose cash to place a simulated order.
                </p>
              )}

              <h2><span>4</span> Order notes</h2>
              <label className="flbl" htmlFor="co-notes">Anything we should know?</label>
              <textarea id="co-notes" className="fctrl" rows="3" value={form.notes} onChange={(event) => set('notes', event.target.value)} placeholder="Allergies, delivery instructions, a name on the cup…" />
            </div>
          </div>

          <div className="col-lg-5">
            <aside className="summary-card checkout-summary">
              <h2>Your order</h2>
              <ul className="checkout-items">
                {cartLines.map((line) => (
                  <li key={line.id}>
                    <img src={line.product.image} alt="" loading="lazy" />
                    <div>
                      <strong>{line.qty}× {line.product.name}</strong>
                      <span>
                        {line.variant ? `${line.variant} · ` : ''}
                        {line.addOns.length ? line.addOns.map((addOn) => addOn.name).join(', ') : 'No extras'}
                      </span>
                    </div>
                    <em>{egp(line.total)}</em>
                  </li>
                ))}
              </ul>
              <dl>
                <div><dt>Subtotal ({cartCount} items)</dt><dd>{egp(subtotal)}</dd></div>
                <div><dt>{form.fulfillment === 'pickup' ? 'Pickup' : 'Delivery'}</dt><dd>{deliveryLabel}</dd></div>
              </dl>
              <div className="summary-total">
                <span>Total</span>
                <strong>{egp(total)}</strong>
              </div>
              {errors.form && <p className="field-error" role="alert">{errors.form}</p>}
              <button type="submit" className="btn-red w-100 justify-content-center">
                <i className="fas fa-check" />Place demo order
              </button>
              <p className="summary-note"><i className="fas fa-circle-info" /> A demo order ID is generated and saved in this browser.</p>
            </aside>
          </div>
        </form>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDemo } from '../store/DemoStore';

export default function LoginPage() {
  const { login, session, notify } = useDemo();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (session) {
    return (
      <section className="page-section auth-page">
        <div className="container">
          <div className="auth-card text-center">
            <div className="auth-icon"><i className="fas fa-user-check" /></div>
            <h1>You&apos;re signed in</h1>
            <p>Signed in as <strong>{session.name}</strong> ({session.email}).</p>
            <div className="d-flex gap-2 justify-content-center flex-wrap">
              <Link to="/account" className="btn-red">My account</Link>
              <Link to="/account/orders" className="btn-sec">My orders</Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const submit = (event) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Enter a valid email address.');
      return;
    }
    if (password.length < 4) {
      setError('Demo passwords need at least 4 characters.');
      return;
    }
    login({ email });
    notify('Signed in to the demo customer account.');
    navigate('/account');
  };

  const demoLogin = (demoEmail) => {
    login({ email: demoEmail });
    notify('Signed in with a sample customer.');
    navigate('/account');
  };

  return (
    <section className="page-section auth-page">
      <div className="container">
        <div className="row g-4 justify-content-center align-items-stretch">
          <div className="col-lg-5 col-md-7">
            <div className="auth-card">
              <span className="slbl">Customer Demo</span>
              <h1>Welcome back</h1>
              <p className="auth-sub">Sign in to view demo orders and keep your cart across visits.</p>
              <form onSubmit={submit} noValidate>
                <label className="flbl" htmlFor="login-email">Email</label>
                <input id="login-email" type="email" className="fctrl" value={email} onChange={(event) => { setEmail(event.target.value); setError(''); }} autoComplete="email" placeholder="you@example.com" />
                <label className="flbl mt-3" htmlFor="login-password">Password</label>
                <input id="login-password" type="password" className="fctrl" value={password} onChange={(event) => { setPassword(event.target.value); setError(''); }} autoComplete="current-password" placeholder="Any 4+ characters" />
                {error && <p className="field-error" role="alert">{error}</p>}
                <button type="submit" className="btn-red w-100 justify-content-center mt-3">Sign in</button>
              </form>
              <p className="auth-demo-note"><i className="fas fa-flask" /> Demonstration only: no password is checked or stored.</p>
              <p className="auth-switch">New here? <Link to="/register">Create a demo account</Link></p>
            </div>
          </div>
          <div className="col-lg-5 col-md-7">
            <div className="auth-card auth-demo-card">
              <span className="slbl">Quick Demo Access</span>
              <h2>Skip the form</h2>
              <p className="auth-sub">Use a sample customer with order history already attached.</p>
              <button type="button" className="demo-user" onClick={() => demoLogin('nour.demo@example.com')}>
                <span className="demo-avatar">N</span>
                <span><strong>Nour Hassan</strong><small>nour.demo@example.com · 2 sample orders</small></span>
                <i className="fas fa-arrow-right" />
              </button>
              <button type="button" className="demo-user" onClick={() => demoLogin('mariam.demo@example.com')}>
                <span className="demo-avatar">M</span>
                <span><strong>Mariam Adel</strong><small>mariam.demo@example.com · 2 sample orders</small></span>
                <i className="fas fa-arrow-right" />
              </button>
              <div className="auth-admin-link">
                <i className="fas fa-gauge-high" />
                <div>
                  <strong>Looking for the dashboard?</strong>
                  <p>Admin access needs no credentials in this demo.</p>
                </div>
                <Link to="/admin" className="btn-sec">Open admin</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

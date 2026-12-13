import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDemo } from '../store/DemoStore';

export default function RegisterPage() {
  const { login, notify } = useDemo();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});

  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.';
    if (form.password.length < 4) next.password = 'Use at least 4 characters (demo).';
    if (form.password !== form.confirm) next.confirm = 'Passwords do not match.';
    setErrors(next);
    if (Object.keys(next).length) return;

    login({ name: form.name, email: form.email });
    notify('Demo account created in this browser.');
    navigate('/account');
  };

  return (
    <section className="page-section auth-page">
      <div className="container">
        <div className="auth-card auth-wide">
          <span className="slbl">Join the Demo</span>
          <h1>Create your account</h1>
          <p className="auth-sub">
            This form creates a local demo profile only. No password is sent, hashed or stored.
          </p>
          <form onSubmit={submit} noValidate>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="flbl" htmlFor="reg-name">Full name</label>
                <input id="reg-name" className="fctrl" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} autoComplete="name" />
                {errors.name && <p className="field-error">{errors.name}</p>}
              </div>
              <div className="col-md-6">
                <label className="flbl" htmlFor="reg-email">Email</label>
                <input id="reg-email" type="email" className="fctrl" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} autoComplete="email" />
                {errors.email && <p className="field-error">{errors.email}</p>}
              </div>
              <div className="col-md-6">
                <label className="flbl" htmlFor="reg-password">Password</label>
                <input id="reg-password" type="password" className="fctrl" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} autoComplete="new-password" />
                {errors.password && <p className="field-error">{errors.password}</p>}
              </div>
              <div className="col-md-6">
                <label className="flbl" htmlFor="reg-confirm">Confirm password</label>
                <input id="reg-confirm" type="password" className="fctrl" value={form.confirm} onChange={(event) => setForm({ ...form, confirm: event.target.value })} autoComplete="new-password" />
                {errors.confirm && <p className="field-error">{errors.confirm}</p>}
              </div>
            </div>
            <button type="submit" className="btn-red w-100 justify-content-center mt-4">Create demo account</button>
          </form>
          <p className="auth-demo-note"><i className="fas fa-flask" /> Demo mode — everything is stored in localStorage.</p>
          <p className="auth-switch">Already have a demo account? <Link to="/login">Sign in</Link></p>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useDemo } from '../../store/DemoStore';
import { adminTitle } from './ui';

const nav = [
  { to: '/admin', label: 'Dashboard Overview', icon: 'fa-chart-line', end: true },
  { to: '/admin/products', label: 'Products', icon: 'fa-coffee' },
  { to: '/admin/categories', label: 'Categories', icon: 'fa-layer-group' },
  { to: '/admin/subcategories', label: 'Subcategories', icon: 'fa-tags' },
  { to: '/admin/addons', label: 'Add-ons', icon: 'fa-cookie-bite' },
  { to: '/admin/orders', label: 'Orders', icon: 'fa-shopping-bag' },
  { to: '/admin/inventory', label: 'Inventory', icon: 'fa-boxes-stacked' },
  { to: '/admin/locations', label: 'Store Locations', icon: 'fa-map-marked-alt' },
  { to: '/admin/delivery-zones', label: 'Delivery Zones', icon: 'fa-truck' },
  { to: '/admin/customers', label: 'Customers', icon: 'fa-users' },
];

export default function AdminLayout() {
  const { products, orders, resetDemo, notify } = useDemo();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const [title, subtitle] = adminTitle(location.pathname);

  useEffect(() => {
    setSidebarOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const lowStock = products.filter((product) => product.stock <= 10).length;
  const activeOrders = orders.filter((order) => ['pending', 'confirmed', 'preparing', 'out_for_delivery'].includes(order.status)).length;

  return (
    <div className="admin-body">
      <div
        className={`admin-sidebar-backdrop ${sidebarOpen ? 'active' : ''}`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      <aside className={`admin-sidebar ${sidebarOpen ? 'active' : ''}`}>
        <div className="admin-brand d-flex justify-content-between align-items-center">
          <Link to="/admin" className="d-flex align-items-center gap-2 text-decoration-none">
            <div className="admin-brand-ico"><i className="fas fa-mug-hot" /></div>
            <div>
              <h5 className="admin-brand-title m-0">Sip &amp; Snug</h5>
              <small style={{ color: 'var(--secondary)', fontSize: '0.75rem' }}>Admin Management</small>
            </div>
          </Link>
          <button type="button" className="btn btn-sm text-white d-lg-none" aria-label="Close menu" onClick={() => setSidebarOpen(false)}>
            <i className="fas fa-times" />
          </button>
        </div>

        <div className="admin-demo-pill"><i className="fas fa-flask" /> Demo Mode · local data</div>

        <nav className="admin-nav">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
            >
              <i className={`fas ${item.icon}`} /> {item.label}
              {item.to === '/admin/orders' && activeOrders > 0 && <span className="admin-nav-count">{activeOrders}</span>}
              {item.to === '/admin/inventory' && lowStock > 0 && <span className="admin-nav-count danger">{lowStock}</span>}
            </NavLink>
          ))}
          <Link to="/" className="admin-nav-item mt-4" style={{ color: '#aaa' }}>
            <i className="fas fa-store" /> Back to Main Site
          </Link>
        </nav>

        <div className="admin-user-footer">
          <div className="d-flex align-items-center gap-2">
            <div className="admin-user-avatar">A</div>
            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>Admin Demo</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--secondary)' }}>No credentials required</div>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-link p-0 text-danger"
            title="Reset demo data"
            aria-label="Reset demo data"
            onClick={() => {
              if (window.confirm('Reset all demo data in this browser?')) {
                resetDemo();
                notify('Demo data restored.');
                navigate('/admin');
              }
            }}
          >
            <i className="fas fa-rotate-left fs-5" />
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <div className="admin-header">
          <div className="d-flex align-items-center gap-3">
            <button type="button" className="mobile-toggle d-lg-none" aria-label="Open menu" onClick={() => setSidebarOpen(true)}>
              <i className="fas fa-bars" />
            </button>
            <div>
              <h2 className="admin-title">{title}</h2>
              <p className="text-muted m-0 d-none d-md-block" style={{ fontSize: '0.88rem' }}>{subtitle}</p>
            </div>
          </div>
          <div className="d-flex gap-2 gap-sm-3 align-items-center header-actions">
            <span className="admin-demo-tag"><i className="fas fa-flask" /> Demo Mode</span>
            <Link to="/admin/inventory" className="admin-icon-btn" aria-label={`${lowStock} low-stock products`} title="Low stock alerts">
              <i className="fas fa-bell" />
              {lowStock > 0 && <span>{lowStock}</span>}
            </Link>
            <Link to="/" className="btn-primary-snug" title="View storefront">
              <i className="fas fa-store" /><span className="d-none d-sm-inline ms-1">View Live Store</span>
            </Link>
          </div>
        </div>

        <Outlet />
      </main>
    </div>
  );
}

import { Link, useNavigate } from 'react-router-dom';
import { useDemo } from '../store/DemoStore';
import { egp, formatDate, statusLabel } from '../lib/format';

export default function AccountPage() {
  const { session, userOrders, favorites, products, logout, toggleFavorite, resetDemo, notify } = useDemo();
  const navigate = useNavigate();

  if (!session) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="empty-state">
            <div className="empty-icon"><i className="fas fa-user-lock" /></div>
            <h2>Sign in to view your account</h2>
            <p>The demo works as a guest for browsing and checkout, but order history needs a local profile.</p>
            <div className="d-flex gap-2 justify-content-center flex-wrap">
              <Link to="/login" className="btn-red">Sign in</Link>
              <Link to="/register" className="btn-sec">Create demo account</Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const favouriteProducts = products.filter((product) => favorites.includes(product.id));
  const spend = userOrders
    .filter((order) => order.status !== 'cancelled')
    .reduce((sum, order) => sum + order.total, 0);

  return (
    <section className="page-section account-page">
      <div className="container">
        <div className="account-hero">
          <div className="account-avatar">{session.name.slice(0, 1).toUpperCase()}</div>
          <div className="account-id">
            <span className="slbl">Demo Customer</span>
            <h1>{session.name}</h1>
            <p>{session.email}</p>
          </div>
          <div className="account-actions">
            <Link to="/account/orders" className="btn-red"><i className="fas fa-box" />Order history</Link>
            <button type="button" className="btn-sec" onClick={() => { logout(); notify('Signed out of the demo.'); navigate('/'); }}>
              <i className="fas fa-arrow-right-from-bracket" />Log out
            </button>
          </div>
        </div>

        <div className="account-stats">
          <div><strong>{userOrders.length}</strong><span>Demo orders</span></div>
          <div><strong>{egp(spend)}</strong><span>Sample spend</span></div>
          <div><strong>{favorites.length}</strong><span>Favourites</span></div>
          <div><strong>Local</strong><span>Storage only</span></div>
        </div>

        <div className="row g-4">
          <div className="col-lg-7">
            <div className="panel-surface">
              <div className="panel-surface-head">
                <h2>Recent orders</h2>
                <Link to="/account/orders">View all <i className="fas fa-arrow-right" /></Link>
              </div>
              {userOrders.length === 0 ? (
                <div className="mini-empty">
                  <i className="fas fa-receipt" />
                  <p>No orders yet. <Link to="/menu">Start with a drink</Link>.</p>
                </div>
              ) : (
                <ul className="account-order-list">
                  {userOrders.slice(0, 3).map((order) => (
                    <li key={order.id}>
                      <div>
                        <strong>{order.id}</strong>
                        <span>{formatDate(order.createdAt)} · {order.items.length} items</span>
                      </div>
                      <span className={`status-pill status-${order.status}`}>{statusLabel(order.status)}</span>
                      <em>{egp(order.total)}</em>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <div className="col-lg-5">
            <div className="panel-surface">
              <div className="panel-surface-head"><h2>Saved favourites</h2></div>
              {favouriteProducts.length === 0 ? (
                <div className="mini-empty">
                  <i className="far fa-heart" />
                  <p>Tap the heart on any product to save it here.</p>
                </div>
              ) : (
                <ul className="favourite-list">
                  {favouriteProducts.slice(0, 5).map((product) => (
                    <li key={product.id}>
                      <img src={product.image} alt="" loading="lazy" />
                      <div>
                        <strong>{product.name}</strong>
                        <span>{egp(product.price)}</span>
                      </div>
                      <button type="button" aria-label={`Search the menu for ${product.name}`} onClick={() => navigate(`/menu?q=${encodeURIComponent(product.name)}`)}>
                        <i className="fas fa-arrow-right" />
                      </button>
                      <button type="button" className="fav-remove" aria-label={`Remove ${product.name} from favourites`} onClick={() => toggleFavorite(product.id)}>
                        <i className="fas fa-heart" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="account-tools">
          <div>
            <h3>Demo data</h3>
            <p>Resetting clears the cart, orders, products and admin edits in this browser, then reloads the sample catalogue.</p>
          </div>
          <button type="button" className="btn-sec danger" onClick={() => { resetDemo(); notify('Demo data restored.'); navigate('/'); }}>
            <i className="fas fa-rotate-left" />Reset demo data
          </button>
        </div>
      </div>
    </section>
  );
}

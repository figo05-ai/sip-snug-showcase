import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useDemo } from '../store/DemoStore';

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/menu', label: 'Menu' },
  { to: '/?section=about', label: 'About' },
  { to: '/?section=chefs', label: 'Baristas' },
  { to: '/?section=visit', label: 'Visit' },
  { to: '/?section=testimonials', label: 'Reviews' },
  { to: '/?section=contact', label: 'Contact' },
];

export default function SiteChrome({ children }) {
  const { cartCount, session, logout, favorites } = useDemo();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [term, setTerm] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search, location.hash]);

  const submitSearch = (event) => {
    event.preventDefault();
    const query = term.trim();
    navigate(query ? `/menu?q=${encodeURIComponent(query)}` : '/menu');
    setSearchOpen(false);
  };

  return (
    <>
      <div id="topbar">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <div className="top-contact d-flex flex-wrap">
              <span><i className="fas fa-phone-alt" />19696</span>
              <span><i className="fas fa-envelope" />SipnSnug@gmail.com</span>
              <span><i className="fas fa-map-marker-alt" />Nasr City, Cairo</span>
            </div>
            <div className="d-flex align-items-center gap-3">
              <span className="ttag"><i className="fas fa-flask me-1" />Frontend demo · sample data</span>
              <div className="tsoc">
                <a href="#social" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
                <a href="#social" aria-label="Instagram"><i className="fab fa-instagram" /></a>
                <a href="#social" aria-label="TikTok"><i className="fab fa-tiktok" /></a>
                <a href="#social" aria-label="YouTube"><i className="fab fa-youtube" /></a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <nav className="navbar navbar-expand-lg" id="nav">
        <div className="container">
          <Link className="navbar-brand" to="/" aria-label="Sip and Snug home">
            <div className="blogo">
              <div className="bico"><i className="fas fa-mug-hot" /></div>
              <div>
                <div className="bname">Sip&amp;<span>Snug</span></div>
                <div className="bsub">Coffee House &amp; Cafe</div>
              </div>
            </div>
          </Link>

          <div className="d-flex align-items-center gap-2 ms-auto d-lg-none">
            <button
              type="button"
              className="btn p-1 nav-icon-btn"
              aria-label="Search the menu"
              onClick={() => setSearchOpen(true)}
            >
              <i className="fas fa-search" />
            </button>
            <Link to="/cart" className="btn p-1 nav-icon-btn position-relative" aria-label={`Cart with ${cartCount} items`}>
              <i className="fas fa-shopping-bag" />
              {cartCount > 0 && <span className="nav-count">{cartCount}</span>}
            </Link>
            <button
              type="button"
              className="navbar-toggler border-0 p-1"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'} nav-burger`} />
            </button>
          </div>

          <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`} id="navmenu">
            <ul className="navbar-nav mx-auto">
              {navLinks.map((link) => (
                <li className="nav-item" key={link.label}>
                  <NavLink
                    className={({ isActive }) => `nav-link ${isActive && link.end ? 'active' : ''}`}
                    to={link.to}
                    end={link.end}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="d-flex align-items-center gap-2 nav-actions">
              <button
                type="button"
                className="btn p-1 nav-icon-btn d-none d-lg-inline-flex"
                aria-label="Search the menu"
                onClick={() => setSearchOpen(true)}
              >
                <i className="fas fa-search" />
              </button>
              <Link to="/menu" className="btn-red nav-order-btn">
                <i className="fas fa-shopping-bag" />Order Now
              </Link>
              <div className="nav-account">
                <Link to={session ? '/account' : '/login'} className="nav-account-btn" aria-label={session ? 'Account' : 'Log in'}>
                  <i className="fas fa-user" />
                </Link>
                {session ? (
                  <div className="nav-account-menu">
                    <span className="nav-account-name">Hi, {session.name.split(' ')[0]}</span>
                    <Link to="/account">My account</Link>
                    <Link to="/account/orders">My orders</Link>
                    <Link to="/cart">Cart ({cartCount})</Link>
                    <Link to="/admin"><i className="fas fa-gauge-high me-2" />Admin demo</Link>
                    <button type="button" onClick={logout}>Log out</button>
                  </div>
                ) : (
                  <div className="nav-account-menu">
                    <span className="nav-account-name">Guest session</span>
                    <Link to="/login">Log in</Link>
                    <Link to="/register">Create demo account</Link>
                    <Link to="/admin"><i className="fas fa-gauge-high me-2" />Admin demo</Link>
                  </div>
                )}
              </div>
              <Link to="/cart" className="nav-cart d-none d-lg-inline-flex" aria-label={`Cart with ${cartCount} items`}>
                <i className="fas fa-shopping-cart" />
                <span className="nav-cart-count">{cartCount}</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {searchOpen && (
        <div className="search-layer" role="dialog" aria-modal="true" aria-label="Search the menu" onClick={() => setSearchOpen(false)}>
          <form className="search-card" onSubmit={submitSearch} onClick={(event) => event.stopPropagation()}>
            <div className="search-card-head">
              <i className="fas fa-search" />
              <input
                autoFocus
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                placeholder="Search coffee, matcha, juice…"
                aria-label="Search products"
              />
              <button type="button" className="search-close" aria-label="Close search" onClick={() => setSearchOpen(false)}>
                <i className="fas fa-times" />
              </button>
            </div>
            <p className="m-0 mt-3 text-muted small">Try “latte”, “matcha”, “smoothie” or “mug”.</p>
          </form>
        </div>
      )}

      <main>{children}</main>

      <footer>
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-4">
              <div className="fnm">Sip&amp;<span>Snug</span></div>
              <p className="fdesc">
                A frontend-only portfolio demo of a cozy coffee house. Browse the menu, build a cart,
                check out, then open the admin demo to manage the same data.
              </p>
              <div className="fsoc">
                <a href="#social" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
                <a href="#social" aria-label="Instagram"><i className="fab fa-instagram" /></a>
                <a href="#social" aria-label="Twitter"><i className="fab fa-twitter" /></a>
                <a href="#social" aria-label="YouTube"><i className="fab fa-youtube" /></a>
                <a href="#social" aria-label="TikTok"><i className="fab fa-tiktok" /></a>
              </div>
            </div>
            <div className="col-sm-6 col-lg-2">
              <div className="ftit">Quick Links</div>
              <ul className="flinks ps-0">
                <li><Link to="/"><i className="fas fa-chevron-right" />Home</Link></li>
                <li><Link to="/?section=about"><i className="fas fa-chevron-right" />Our Story</Link></li>
                <li><Link to="/menu"><i className="fas fa-chevron-right" />Menu</Link></li>
                <li><Link to="/cart"><i className="fas fa-chevron-right" />Cart</Link></li>
                <li><Link to="/admin"><i className="fas fa-chevron-right" />Admin Demo</Link></li>
              </ul>
            </div>
            <div className="col-sm-6 col-lg-2">
              <div className="ftit">Our Menu</div>
              <ul className="flinks ps-0">
                <li><Link to="/menu?category=coffee"><i className="fas fa-chevron-right" />Coffee</Link></li>
                <li><Link to="/menu?category=matcha"><i className="fas fa-chevron-right" />Matcha</Link></li>
                <li><Link to="/menu?category=fresh-juice"><i className="fas fa-chevron-right" />Fresh Juice</Link></li>
                <li><Link to="/menu?category=refreshers"><i className="fas fa-chevron-right" />Refreshers</Link></li>
                <li><Link to="/menu?category=smoothies"><i className="fas fa-chevron-right" />Smoothies</Link></li>
              </ul>
            </div>
            <div className="col-lg-4">
              <div className="ftit">Get In Touch</div>
              <div className="fci">
                <div className="fciico"><i className="fas fa-map-marker-alt" /></div>
                <div className="fciinfo"><strong>Address</strong>Nasr City, Cairo, EG</div>
              </div>
              <div className="fci">
                <div className="fciico"><i className="fas fa-phone-alt" /></div>
                <div className="fciinfo"><strong>Phone</strong>19696</div>
              </div>
              <div className="fci">
                <div className="fciico"><i className="fas fa-envelope" /></div>
                <div className="fciinfo"><strong>Email</strong>SipnSnug@gmail.com</div>
              </div>
              <div className="fci">
                <div className="fciico"><i className="fas fa-clock" /></div>
                <div className="fciinfo"><strong>Hours</strong>Wed – Sun · 09 AM – 11 PM</div>
              </div>
            </div>
          </div>
        </div>
        <div className="fbot">
          <div className="container">
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
              <p>
                © 2026 <span>Sip &amp; Snug Cafe</span> · Portfolio demo. Sample prices, products and
                reviews are fictional.
              </p>
              <div>
                <Link to="/admin">Admin demo</Link>
                <Link to="/?section=contact">Contact</Link>
                <a href="#top">Back to top</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {!['/cart', '/checkout', '/login', '/register'].includes(location.pathname) && (
        <Link to="/cart" className="cartfl text-decoration-none" aria-label={`Open cart, ${cartCount} items`}>
          <i className="fas fa-shopping-cart" />
          <span>My Cart</span>
          <div className="ccount">{cartCount}</div>
        </Link>
      )}

      {session && favorites.length > 0 && (
        <div className="fav-pill" aria-hidden="true">
          <i className="fas fa-heart" /> {favorites.length}
        </div>
      )}
    </>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import { useDemo } from '../store/DemoStore';
import { baristas, demoReviews } from '../data/seed';

const gallery = [
  { image: '/img/photos/gallery-1.webp', title: 'Iced Cold Brew', text: 'Slow-steeped for a smooth, chocolatey finish.' },
  { image: '/img/photos/gallery-2.webp', title: 'Pink Matcha', text: 'A colourful matcha made for bright afternoons.' },
  { image: '/img/photos/gallery-3.webp', title: 'Fresh Juice', text: 'Cold-pressed blends with natural sweetness.' },
  { image: '/img/photos/gallery-4.webp', title: 'Berry Smoothie', text: 'Creamy berries with a soft, sweet finish.' },
];

const sectionTitles = {
  about: 'about',
  chefs: 'chefs',
  visit: 'visit',
  testimonials: 'testimonials',
  contact: 'contact-section',
  menu: 'menu',
  reservation: 'reservation',
  gallery: 'gallery',
};

export default function HomePage() {
  const { products, categories, locations, addMessage, addReservation, notify } = useDemo();
  const [activeProduct, setActiveProduct] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const [reservation, setReservation] = useState({ name: '', phone: '', email: '', guests: '2', date: '', time: '07:00 PM', notes: '' });
  const [reservationDone, setReservationDone] = useState(false);
  const [contact, setContact] = useState({ name: '', email: '', subject: 'General Inquiry', message: '' });
  const [contactDone, setContactDone] = useState(false);
  const [newsletter, setNewsletter] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const location = useLocation();

  const featured = useMemo(() => products.filter((product) => product.featured).slice(0, 6), [products]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const section = params.get('section');
    if (!section) return;
    const id = sectionTitles[section] || section;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [location.search]);

  const countFor = (categoryId) => products.filter((product) => product.categoryId === categoryId).length;

  const submitReservation = (event) => {
    event.preventDefault();
    if (!reservation.name || !reservation.phone || !reservation.email || !reservation.date) {
      notify('Please add your name, phone, email and date.', 'error');
      return;
    }
    addReservation(reservation);
    setReservationDone(true);
    setReservation({ name: '', phone: '', email: '', guests: '2', date: '', time: '07:00 PM', notes: '' });
    notify('Reservation saved locally — this is demo data.');
  };

  const submitContact = (event) => {
    event.preventDefault();
    if (!contact.name || !contact.email || !contact.message) {
      notify('Please fill in your name, email and message.', 'error');
      return;
    }
    addMessage({ type: 'contact', ...contact });
    setContactDone(true);
    setContact({ name: '', email: '', subject: 'General Inquiry', message: '' });
    notify('Message stored in this browser — demo only.');
  };

  const submitNewsletter = (event) => {
    event.preventDefault();
    if (!newsletter.includes('@')) {
      notify('Enter a valid email address.', 'error');
      return;
    }
    addMessage({ type: 'newsletter', email: newsletter });
    setNewsletterDone(true);
    setNewsletter('');
    notify('Subscribed in this demo — no email will be sent.');
  };

  return (
    <>
      <section id="hero">
        <div className="hs hs1" />
        <div className="hs hs2" />
        <div className="container">
          <div className="row align-items-center g-4 hero-row">
            <div className="col-lg-6 col-12">
              <div className="hbadge">
                <div className="hbi"><i className="fas fa-mug-hot" /></div>
                <span>Cozy coffee house · Interactive frontend demo</span>
              </div>
              <h1 className="htitle">Freshly Brewed <span className="hl">Coffee</span><br />and Cozy Vibes</h1>
              <p className="hdesc">
                From velvety lattes and bright matcha to refreshing juices and smoothies, explore the
                full ordering flow — then open the admin demo to manage the same catalogue.
              </p>
              <div className="d-flex flex-wrap gap-3 mb-2">
                <Link to="/menu" className="btn-red"><i className="fas fa-coffee" />Explore Menu</Link>
                <Link to="/admin" className="btn-sec"><i className="fas fa-gauge-high" />Admin Demo</Link>
              </div>
              <div className="hstats d-flex gap-3 flex-wrap mt-4">
                <div className="hstat"><span className="snum">{products.length}</span><small>Menu items</small></div>
                <div className="sdiv" />
                <div className="hstat"><span className="snum">{categories.length}</span><small>Categories</small></div>
                <div className="sdiv" />
                <div className="hstat"><span className="snum">{baristas.length}</span><small>Barista picks</small></div>
                <div className="sdiv" />
                <div className="hstat"><span className="snum">100<em>%</em></span><small>Demo data</small></div>
              </div>
            </div>
            <div className="col-lg-6 d-none d-lg-block">
              <div className="hero-visual">
                <div className="hcircle">
                  <img src="/img/photos/hero-latte.webp" alt="Latte with leaf latte art" width="640" height="640" />
                </div>
                <div className="fcard fc1">
                  <div className="fcoi r"><i className="fas fa-mug-saucer" /></div>
                  <div><span className="fcnum">43 menu items</span><span className="fcsm">Sample catalogue</span></div>
                </div>
                <div className="fcard fc2">
                  <div className="fcoi y"><i className="fas fa-star" /></div>
                  <div><span className="fcnum">4.8/5</span><span className="fcsm">Demo ratings</span></div>
                </div>
                <div className="fcard fc3">
                  <div className="fcoi g"><i className="fas fa-truck-fast" /></div>
                  <div><span className="fcnum">20 min</span><span className="fcsm">Sample delivery</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mqsec" aria-hidden="true">
        <div className="mqtrack">
          {['Fresh Espresso', 'Signature Latte', 'Matcha Magic', 'Berry Refreshers', 'Mango Smoothies', 'Fresh Juice', 'Cozy Morning Brew'].map((item) => (
            <div className="mqitem" key={item}><i className="fas fa-circle" />{item}</div>
          ))}
          {['Fresh Espresso', 'Signature Latte', 'Matcha Magic', 'Berry Refreshers', 'Mango Smoothies', 'Fresh Juice', 'Cozy Morning Brew'].map((item) => (
            <div className="mqitem" key={`${item}-2`}><i className="fas fa-circle" />{item}</div>
          ))}
        </div>
      </div>

      <section id="category">
        <div className="container">
          <div className="text-center mb-5">
            <span className="slbl">What We Offer</span>
            <h2 className="stitle">Browse by <span>Category</span></h2>
            <div className="sline" />
            <p className="sdesc mx-auto" style={{ maxWidth: 480 }}>
              Six sample categories, each with its own subcategories and add-ons.
            </p>
          </div>
          <div className="row g-2 g-sm-3 justify-content-center">
            <div className="col-4 col-sm-4 col-md-3 col-lg-2">
              <Link to="/menu" className="catcard text-decoration-none">
                <img loading="lazy" className="catimg" src="/img/categories/coffee.webp" alt="" />
                <div className="catnm">All Drinks</div>
                <div className="catct">{products.length} favorites</div>
              </Link>
            </div>
            {categories.map((category) => (
              <div className="col-4 col-sm-4 col-md-3 col-lg-2" key={category.id}>
                <Link to={`/menu?category=${category.slug}`} className="catcard text-decoration-none">
                  <img loading="lazy" className="catimg" src={category.image} alt={category.name} />
                  <div className="catnm">{category.name}</div>
                  <div className="catct">{countFor(category.id)} items</div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5 col-12">
              <div className="astack">
                <div className="aexp"><span className="anum">100%</span><small>Frontend<br />demo</small></div>
                <div className="amain"><img loading="lazy" src="/img/photos/about-1.webp" alt="Warm cafe counter" /></div>
                <div className="asm"><img loading="lazy" src="/img/photos/about-2.webp" alt="Iced coffee on a table" /></div>
              </div>
            </div>
            <div className="col-lg-7 col-12">
              <span className="slbl">Our Story</span>
              <h2 className="stitle text-start">We Invite You to Visit<br />Our <span>Cozy Cafe</span></h2>
              <div className="sline lft" />
              <p className="sdesc mb-4">
                Sip &amp; Snug is presented here as an interactive portfolio piece. The storefront and
                admin dashboard share one local catalogue, so every change you make is visible on both
                sides of the demo.
              </p>
              <div className="mb-4">
                <div className="fti">
                  <div className="ftico r"><i className="fas fa-leaf" /></div>
                  <div>
                    <h6>Freshly Crafted Daily</h6>
                    <p>Sample product data keeps the browse, customize and checkout flow realistic.</p>
                  </div>
                </div>
                <div className="fti">
                  <div className="ftico y"><i className="fas fa-award" /></div>
                  <div>
                    <h6>Signature Drinks</h6>
                    <p>Hot and iced variants, product add-ons and live totals in the cart.</p>
                  </div>
                </div>
                <div className="fti">
                  <div className="ftico g"><i className="fas fa-mug-hot" /></div>
                  <div>
                    <h6>Warm Atmosphere</h6>
                    <p>Warm cream, coffee brown and caramel accents carried through both interfaces.</p>
                  </div>
                </div>
              </div>
              <Link to="/menu" className="btn-red"><i className="fas fa-book-open" />View Full Menu</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="menu">
        <div className="container">
          <div className="text-center mb-5">
            <span className="slbl">What&apos;s Brewing</span>
            <h2 className="stitle">Our Cozy <span>Cafe Menu</span></h2>
            <div className="sline" />
          </div>
          <div className="row g-2 g-sm-4">
            {featured.map((product) => (
              <div className="col-6 col-md-6 col-lg-4" key={product.id}>
                <ProductCard product={product} onOpen={setActiveProduct} />
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link to="/menu" className="btn-red"><i className="fas fa-utensils" />See all {products.length} items</Link>
          </div>
        </div>
      </section>

      <section id="gallery">
        <div className="container">
          <div className="text-center mb-5">
            <span className="slbl">Cafe Showcase</span>
            <h2 className="stitle">Let&apos;s See Our <span>Cafe Favorites</span></h2>
            <div className="sline" />
          </div>
          <div className="ggrid">
            {gallery.map((item) => (
              <button type="button" className="gitem" key={item.title} onClick={() => setLightbox(item)}>
                <img loading="lazy" src={item.image} alt={item.title} />
                <div className="gover"><span><i className="fas fa-expand-alt" /> {item.title}</span></div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="chefs">
        <div className="container">
          <div className="text-center mb-5">
            <span className="slbl">The Coffee Team</span>
            <h2 className="stitle">Meet Our Expert <span>Baristas</span></h2>
            <div className="sline" />
            <p className="sdesc mx-auto" style={{ maxWidth: 460 }}>Sample team profiles used to demonstrate the original layout.</p>
          </div>
          <div className="row g-4">
            {baristas.map((barista) => (
              <div className="col-sm-6 col-lg-3" key={barista.id}>
                <div className="chcard">
                  <div className="chimg">
                    <img loading="lazy" src={barista.image} alt={`${barista.name}, ${barista.role}`} />
                    <div className="chsoc">
                      <a href="#social" aria-label={`${barista.name} on Instagram`}><i className="fab fa-instagram" /></a>
                      <a href="#social" aria-label={`${barista.name} on Facebook`}><i className="fab fa-facebook-f" /></a>
                      <a href="#social" aria-label={`${barista.name} on Twitter`}><i className="fab fa-twitter" /></a>
                    </div>
                  </div>
                  <div className="chbody">
                    <div className="chnm">{barista.name}</div>
                    <div className="chrole">{barista.role}</div>
                    <div className="chexp">Demo profile</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="hours">
        <div className="hrsbg" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="text-center mb-5">
            <span className="slbl" style={{ color: '#a5d6bc' }}>Opening Hours</span>
            <h2 className="stitle" style={{ color: '#fff' }}>We&apos;re Open <span style={{ color: 'var(--secondary)' }}>For You</span></h2>
            <div className="sline" />
          </div>
          <div className="row g-4 align-items-start" id="visit">
            <div className="col-lg-5 col-12">
              <div className="hrscard">
                {[
                  ['Monday – Tuesday', 'Closed', false],
                  ['Wednesday – Thursday', '09:00 AM – 10:00 PM', true],
                  ['Friday', '09:00 AM – 11:00 PM', true],
                  ['Saturday', '10:00 AM – 11:30 PM', true],
                  ['Sunday', '11:00 AM – 09:00 PM', true],
                ].map(([day, time, open]) => (
                  <div className="hrsrow" key={day}>
                    <span className="hrsday"><i className="fas fa-calendar-day me-2" style={{ color: 'var(--secondary)' }} />{day}</span>
                    <div className="d-flex align-items-center gap-2">
                      <div className={`hdot ${open ? 'on' : 'off'}`} />
                      <span className="hrstime" style={open ? undefined : { color: '#ff6b6b' }}>{time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-3 col-12 col-sm-6">
              <div className="hrscta">
                <i className="fas fa-truck-fast fa-2x mb-3" style={{ color: 'rgba(255,255,255,.8)' }} />
                <h4>Order Online</h4>
                <p>Choose delivery or pickup at checkout.</p>
                <Link to="/menu" className="btnw">Order Now <i className="fas fa-arrow-right ms-1" /></Link>
              </div>
            </div>
            <div className="col-lg-4 col-12">
              <div className="hrscard">
                <h5 style={{ color: '#fff', marginBottom: 18, fontFamily: "'Poppins', sans-serif", fontSize: '.95rem', fontWeight: 700 }}>
                  <i className="fas fa-map-marker-alt me-2" style={{ color: 'var(--secondary)' }} />Find Us
                </h5>
                {locations.map((store) => (
                  <div className="hrsrow" key={store.id}>
                    <span className="hrsday"><i className="fas fa-location-dot me-2" style={{ color: 'var(--secondary)' }} />{store.name.replace('Sip & Snug — ', '')}</span>
                    <span className="hrstime" style={{ fontSize: '.8rem' }}>{store.address}</span>
                  </div>
                ))}
                <div className="hrsrow">
                  <span className="hrsday"><i className="fas fa-phone me-2" style={{ color: 'var(--secondary)' }} />Phone</span>
                  <span className="hrstime" style={{ fontSize: '.8rem' }}>19696</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials">
        <div className="container">
          <div className="text-center mb-5">
            <span className="slbl">What People Say</span>
            <h2 className="stitle">Our Customers <span>Feedback</span></h2>
            <div className="sline" />
            <p className="sdesc mx-auto" style={{ maxWidth: 520 }}>Sample reviews for demonstration only — not real customer testimonials.</p>
          </div>
          <div className="row g-4">
            {demoReviews.map((review) => (
              <div className="col-md-6 col-lg-3" key={review.id}>
                <div className="tescard h-100">
                  <div className="tesq">&ldquo;</div>
                  <div className="tess">{[1, 2, 3, 4, 5].map((star) => <i className="fas fa-star" key={star} />)}</div>
                  <p className="testxt">{review.text}</p>
                  <div className="tesauth">
                    <img loading="lazy" src={review.image} alt="" />
                    <div>
                      <div className="tesnm">{review.author}</div>
                      <div className="tesrl">{review.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reservation">
        <div className="container">
          <div className="text-center mb-5">
            <span className="slbl">Book a Table</span>
            <h2 className="stitle">Make a <span>Reservation</span></h2>
            <div className="sline" />
            <p className="sdesc mx-auto" style={{ maxWidth: 480 }}>Reservations are saved in your browser only — no email is sent.</p>
          </div>
          <div className="row g-4 align-items-start">
            <div className="col-lg-8 col-12 order-1 order-lg-2">
              <div className="form-card">
                {reservationDone ? (
                  <div className="sucmsg" role="status">
                    <i className="fas fa-check-circle" />
                    <p>Reservation saved in this demo. No table has actually been booked.</p>
                    <button type="button" className="btn-red mt-2" onClick={() => setReservationDone(false)}>
                      Book another table
                    </button>
                  </div>
                ) : (
                  <form onSubmit={submitReservation} noValidate>
                    <div className="row g-3">
                      <div className="col-12">
                        <label className="flbl" htmlFor="res-name">Full Name *</label>
                        <input id="res-name" className="fctrl" value={reservation.name} onChange={(event) => setReservation({ ...reservation, name: event.target.value })} placeholder="Jane Doe" autoComplete="name" />
                      </div>
                      <div className="col-6">
                        <label className="flbl" htmlFor="res-phone">Phone *</label>
                        <input id="res-phone" type="tel" className="fctrl" value={reservation.phone} onChange={(event) => setReservation({ ...reservation, phone: event.target.value })} placeholder="+20 100 000 0000" autoComplete="tel" />
                      </div>
                      <div className="col-6">
                        <label className="flbl" htmlFor="res-email">Email *</label>
                        <input id="res-email" type="email" className="fctrl" value={reservation.email} onChange={(event) => setReservation({ ...reservation, email: event.target.value })} placeholder="jane@example.com" autoComplete="email" />
                      </div>
                      <div className="col-6">
                        <label className="flbl" htmlFor="res-guests">Guests *</label>
                        <select id="res-guests" className="fctrl" value={reservation.guests} onChange={(event) => setReservation({ ...reservation, guests: event.target.value })}>
                          {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((count) => <option key={count} value={count}>{count} {count === 1 ? 'person' : 'people'}</option>)}
                        </select>
                      </div>
                      <div className="col-6">
                        <label className="flbl" htmlFor="res-date">Date *</label>
                        <input id="res-date" type="date" className="fctrl" min={new Date().toISOString().slice(0, 10)} value={reservation.date} onChange={(event) => setReservation({ ...reservation, date: event.target.value })} />
                      </div>
                      <div className="col-12">
                        <label className="flbl" htmlFor="res-time">Time *</label>
                        <select id="res-time" className="fctrl" value={reservation.time} onChange={(event) => setReservation({ ...reservation, time: event.target.value })}>
                          {['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '06:00 PM', '07:00 PM', '08:00 PM', '09:00 PM', '10:00 PM'].map((time) => <option key={time}>{time}</option>)}
                        </select>
                      </div>
                      <div className="col-12">
                        <label className="flbl" htmlFor="res-notes">Special Requests</label>
                        <textarea id="res-notes" className="fctrl" rows="2" value={reservation.notes} onChange={(event) => setReservation({ ...reservation, notes: event.target.value })} placeholder="Allergies, dietary needs, special occasions…" />
                      </div>
                      <div className="col-12">
                        <button type="submit" className="btn-red w-100 justify-content-center"><i className="fas fa-calendar-check me-2" />Confirm Reservation</button>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
            <div className="col-lg-4 col-12 order-2 order-lg-1">
              <div className="ctdark">
                <h4>Visit &amp; Reserve</h4>
                <p className="ctsub">Two sample locations, both open for demo orders and reservations.</p>
                <div className="row g-3">
                  <div className="col-12">
                    <div className="ctitem">
                      <div className="cticon"><i className="fas fa-map-marker-alt" /></div>
                      <div className="ctinfo"><strong>Nasr City</strong><span>12 Abbas El Akkad Street, Cairo</span></div>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="ctitem">
                      <div className="cticon"><i className="fas fa-map-marker-alt" /></div>
                      <div className="ctinfo"><strong>Maadi</strong><span>8 Road 9, Maadi, Cairo</span></div>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="ctitem">
                      <div className="cticon"><i className="fas fa-clock" /></div>
                      <div className="ctinfo"><strong>Hours</strong><span>Wed – Sun · 9 AM – 11 PM</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="newsletter">
        <div className="nlbg" />
        <div className="container">
          <div className="nlw text-center">
            <span className="slbl" style={{ color: 'rgba(255,255,255,.7)' }}>Stay Connected</span>
            <h2 className="mb-3" style={{ color: '#fff' }}>Subscribe &amp; Get Exclusive <span style={{ color: 'var(--secondary)' }}>Deals</span></h2>
            <p className="mb-4" style={{ color: 'rgba(255,255,255,.78)' }}>Demo-only signup. Email addresses stay in this browser.</p>
            {newsletterDone ? (
              <p role="status" className="nl-done"><i className="fas fa-check-circle me-2" />Subscribed in this demo — no email was sent.</p>
            ) : (
              <form className="nl-form-wrap" onSubmit={submitNewsletter}>
                <input className="nlinput" type="email" value={newsletter} onChange={(event) => { setNewsletter(event.target.value); setNewsletterDone(false); }} placeholder="Enter your email address…" aria-label="Email address" />
                <button className="nlbtn" type="submit"><i className="fas fa-paper-plane me-1" />Subscribe</button>
              </form>
            )}
            <p style={{ color: 'rgba(255,255,255,.45)', fontSize: '.76rem', marginTop: 11 }}>
              <i className="fas fa-lock me-1" />No real email list. Reset any time from the admin demo.
            </p>
          </div>
        </div>
      </section>

      <section id="contact-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="slbl">Get In Touch</span>
            <h2 className="stitle">Contact <span>Us</span></h2>
            <div className="sline" />
            <p className="sdesc mx-auto" style={{ maxWidth: 480 }}>Messages are stored locally to demonstrate form handling.</p>
          </div>
          <div className="row g-4">
            <div className="col-lg-8 col-12 order-1 order-lg-2">
              <div className="form-card">
                {contactDone ? (
                  <div className="sucmsg" role="status">
                    <i className="fas fa-check-circle" />
                    <p>Message saved in this browser. Nothing was sent to a server.</p>
                    <button type="button" className="btn-red mt-2" onClick={() => setContactDone(false)}>Send another message</button>
                  </div>
                ) : (
                  <form onSubmit={submitContact} noValidate>
                    <div className="row g-3">
                      <div className="col-6">
                        <label className="flbl" htmlFor="ctc-name">Your Name *</label>
                        <input id="ctc-name" className="fctrl" value={contact.name} onChange={(event) => setContact({ ...contact, name: event.target.value })} placeholder="Jane Doe" autoComplete="name" />
                      </div>
                      <div className="col-6">
                        <label className="flbl" htmlFor="ctc-email">Email *</label>
                        <input id="ctc-email" type="email" className="fctrl" value={contact.email} onChange={(event) => setContact({ ...contact, email: event.target.value })} placeholder="jane@example.com" autoComplete="email" />
                      </div>
                      <div className="col-12">
                        <label className="flbl" htmlFor="ctc-subject">Subject *</label>
                        <select id="ctc-subject" className="fctrl" value={contact.subject} onChange={(event) => setContact({ ...contact, subject: event.target.value })}>
                          {['General Inquiry', 'Catering & Events', 'Feedback', 'Partnership', 'Media & Press'].map((subject) => <option key={subject}>{subject}</option>)}
                        </select>
                      </div>
                      <div className="col-12">
                        <label className="flbl" htmlFor="ctc-message">Message *</label>
                        <textarea id="ctc-message" className="fctrl" rows="4" value={contact.message} onChange={(event) => setContact({ ...contact, message: event.target.value })} placeholder="Write your message here…" />
                      </div>
                      <div className="col-12">
                        <button type="submit" className="btn-red w-100 justify-content-center"><i className="fas fa-paper-plane me-2" />Send Message</button>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
            <div className="col-lg-4 col-12 order-2 order-lg-1">
              <div className="ctdark">
                <h4>Let&apos;s Talk</h4>
                <p className="ctsub">Sample contact details carried over from the original project.</p>
                <div className="row g-3">
                  {[
                    ['fas fa-map-marker-alt', 'Address', 'Nasr City, Cairo, EG'],
                    ['fas fa-phone', 'Phone', '19696'],
                    ['fas fa-envelope', 'Email', 'SipnSnug@gmail.com'],
                    ['fas fa-clock', 'Hours', 'Wed – Sun · 9 AM – 11 PM'],
                  ].map(([icon, label, value]) => (
                    <div className="col-12" key={label}>
                      <div className="ctitem">
                        <div className="cticon"><i className={icon} /></div>
                        <div className="ctinfo"><strong>{label}</strong><span>{value}</span></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {activeProduct && <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} />}

      {lightbox && (
        <div className="snug-lightbox" role="dialog" aria-modal="true" aria-label={lightbox.title} onClick={() => setLightbox(null)}>
          <div className="snug-lightbox-card" onClick={(event) => event.stopPropagation()}>
            <button type="button" aria-label="Close gallery" onClick={() => setLightbox(null)}><i className="fas fa-times" /></button>
            <img src={lightbox.image} alt={lightbox.title} />
            <div><h5>{lightbox.title}</h5><p>{lightbox.text}</p></div>
          </div>
        </div>
      )}
    </>
  );
}

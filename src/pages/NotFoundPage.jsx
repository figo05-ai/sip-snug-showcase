import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="empty-state">
          <div className="empty-icon"><i className="fas fa-mug-hot" /></div>
          <h2>This page wandered off</h2>
          <p>The link may be old, or the demo data was reset. Head back to the menu.</p>
          <div className="d-flex gap-2 justify-content-center flex-wrap">
            <Link to="/" className="btn-red">Home</Link>
            <Link to="/menu" className="btn-sec">Menu</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

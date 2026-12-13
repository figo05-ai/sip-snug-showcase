import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useDemo } from '../../store/DemoStore';
import { egp } from '../../lib/format';

export default function AdminOverview() {
  const { products, orders, categories, customers } = useDemo();

  const deliveredRevenue = orders
    .filter((order) => order.status === 'delivered')
    .reduce((sum, order) => sum + order.total, 0);

  const activeOrders = orders.filter((order) => ['pending', 'confirmed', 'preparing', 'out_for_delivery'].includes(order.status));
  const lowStock = products.filter((product) => product.stock <= 10);

  const bestSelling = useMemo(() => {
    const tally = new Map();
    orders
      .filter((order) => order.status !== 'cancelled')
      .forEach((order) => {
        order.items.forEach((item) => {
          const current = tally.get(item.productId) || { qty: 0, revenue: 0 };
          tally.set(item.productId, {
            qty: current.qty + item.qty,
            revenue: current.revenue + item.price * item.qty,
          });
        });
      });

    const ranked = [...tally.entries()]
      .map(([productId, stats]) => ({ product: products.find((item) => item.id === productId), ...stats }))
      .filter((entry) => entry.product)
      .sort((a, b) => b.qty - a.qty)
      .slice(0, 6);

    if (ranked.length) return ranked;
    return products.filter((product) => product.featured).slice(0, 6).map((product) => ({ product, qty: 0, revenue: 0 }));
  }, [orders, products]);

  const favourites = [...products].sort((a, b) => b.rating - a.rating).slice(0, 6);
  const stockRows = [...products].sort((a, b) => a.stock - b.stock).slice(0, 8);
  const customerCount = new Set([...customers.map((customer) => customer.email), ...orders.map((order) => order.customer.email)]).size;
  const pendingCount = orders.filter((order) => order.status === 'pending').length;

  return (
    <>
      <div className="admin-info-strip">
        <i className="fas fa-circle-info" />
        <p>
          Storefront and admin share the same <strong>localStorage</strong> catalogue. Add a product,
          change stock or update an order here and the customer demo reflects it immediately.
        </p>
        <Link to="/" className="admin-info-link">Open storefront <i className="fas fa-arrow-right" /></Link>
      </div>

      <div className="row g-3 mb-4">
        {[
          { value: egp(deliveredRevenue), label: 'Total delivered revenue', icon: 'fa-dollar-sign', tone: 'green' },
          { value: activeOrders.length, label: `Active orders · ${pendingCount} pending`, icon: 'fa-shopping-basket', tone: 'gold' },
          { value: products.length, label: 'Total products', icon: 'fa-coffee', tone: 'brown' },
          { value: lowStock.length, label: 'Low stock alerts', icon: 'fa-exclamation-triangle', tone: 'red' },
        ].map((card) => (
          <div className="col-12 col-sm-6 col-lg-3" key={card.label}>
            <div className="card-stat">
              <div>
                <div className="stat-val">{card.value}</div>
                <div className="stat-lbl">{card.label}</div>
              </div>
              <div className={`stat-icon ${card.tone}`}><i className={`fas ${card.icon}`} /></div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4 mb-4">
        <div className="col-lg-6">
          <div className="panel-card h-100">
            <div className="panel-head">
              <h5 className="panel-title"><i className="fas fa-fire text-warning me-2" />Best Selling Products</h5>
              <span className="badge bg-light text-dark rounded-pill">From demo orders</span>
            </div>
            <div className="d-flex flex-column gap-2">
              {bestSelling.map(({ product, qty }) => (
                <div className="admin-list-row" key={product.id}>
                  <div className="d-flex align-items-center gap-3">
                    <img src={product.image} className="img-thumb" alt="" loading="lazy" />
                    <div>
                      <strong>{product.name}</strong>
                      <small>{egp(product.price)} · {qty} sold in demo orders</small>
                    </div>
                  </div>
                  {product.featured ? (
                    <span className="admin-feature-pill"><i className="fas fa-star" /> Featured</span>
                  ) : (
                    <span className="admin-muted-pill">Standard</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="panel-card h-100">
            <div className="panel-head">
              <h5 className="panel-title"><i className="fas fa-heart text-danger me-2" />High Rated Favorites</h5>
              <span className="badge bg-light text-dark rounded-pill">Demo ratings</span>
            </div>
            <div className="d-flex flex-column gap-2">
              {favourites.map((product) => (
                <Link to="/admin/products" className="admin-list-row admin-list-link" key={product.id}>
                  <div className="d-flex align-items-center gap-3">
                    <img src={product.image} className="img-thumb" alt="" loading="lazy" />
                    <div>
                      <strong>{product.name}</strong>
                      <small>{product.rating.toFixed(1)} ★ · {product.reviewCount} demo reviews</small>
                    </div>
                  </div>
                  <em>{egp(product.price)}</em>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-head">
          <h5 className="panel-title"><i className="fas fa-warehouse text-primary me-2" />Stock Availability &amp; Inventory</h5>
          <Link to="/admin/inventory" className="admin-outline-btn">Manage inventory</Link>
        </div>
        <div className="table-responsive">
          <table className="table-custom">
            <thead>
              <tr>
                <th>Product</th>
                <th>Subcategory</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {stockRows.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <img src={product.image} alt="" className="img-thumb" loading="lazy" />
                      <strong>{product.name}</strong>
                    </div>
                  </td>
                  <td>{product.subcategoryId.replace(/-/g, ' ')}</td>
                  <td>{egp(product.price)}</td>
                  <td>{product.stock} units</td>
                  <td>
                    <span className={`stock-pill ${product.stock === 0 ? 'out' : product.stock <= 10 ? 'low' : 'ok'}`}>
                      {product.stock === 0 ? 'Out of stock' : product.stock <= 10 ? 'Low stock' : 'In stock'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="row g-4 mt-1">
        <div className="col-md-4">
          <div className="admin-quick-card">
            <i className="fas fa-boxes-stacked" />
            <div><strong>{products.filter((product) => product.stock > 0).length} sellable items</strong><span>Across {categories.length} categories</span></div>
            <Link to="/admin/categories">Categories</Link>
          </div>
        </div>
        <div className="col-md-4">
          <div className="admin-quick-card">
            <i className="fas fa-users" />
            <div><strong>{customerCount} demo customers</strong><span>{orders.length} orders in local storage</span></div>
            <Link to="/admin/customers">Customers</Link>
          </div>
        </div>
        <div className="col-md-4">
          <div className="admin-quick-card">
            <i className="fas fa-truck" />
            <div><strong>Delivery rules</strong><span>Fees and minimums are editable</span></div>
            <Link to="/admin/delivery-zones">Zones</Link>
          </div>
        </div>
      </div>
    </>
  );
}

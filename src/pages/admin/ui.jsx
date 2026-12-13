import { useEffect, useRef } from 'react';

export function AdminModal({ title, subtitle, onClose, children, footer, wide = false }) {
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === 'Escape') onCloseRef.current();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div className="admin-modal-overlay" role="dialog" aria-modal="true" aria-label={title} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className={`admin-modal ${wide ? 'wide' : ''}`}>
        <div className="admin-modal-head">
          <div>
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button type="button" className="admin-modal-close" aria-label="Close dialog" onClick={onClose} ref={closeRef}>
            <i className="fas fa-times" />
          </button>
        </div>
        <div className="admin-modal-body">{children}</div>
        {footer && <div className="admin-modal-foot">{footer}</div>}
      </div>
    </div>
  );
}

export function Field({ label, htmlFor, error, hint, children, className = '' }) {
  return (
    <div className={`admin-field ${className}`}>
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {hint && !error && <small>{hint}</small>}
      {error && <small className="admin-field-error">{error}</small>}
    </div>
  );
}

export function EmptyRow({ colSpan, icon = 'fa-box-open', title = 'Nothing here yet', text = 'Add the first item to get started.' }) {
  return (
    <tr>
      <td colSpan={colSpan}>
        <div className="admin-empty">
          <i className={`fas ${icon}`} />
          <strong>{title}</strong>
          <span>{text}</span>
        </div>
      </td>
    </tr>
  );
}

export function StatusBadge({ status }) {
  const labels = {
    pending: 'Pending',
    confirmed: 'Confirmed',
    preparing: 'Preparing',
    out_for_delivery: 'Out for delivery',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
  };
  const icons = {
    pending: 'fa-clock',
    confirmed: 'fa-circle-check',
    preparing: 'fa-mug-hot',
    out_for_delivery: 'fa-truck-fast',
    delivered: 'fa-box-check',
    cancelled: 'fa-ban',
  };
  return (
    <span className={`badge badge-status badge-${status}`}>
      <i className={`fas ${icons[status] || 'fa-circle'} me-1`} />{labels[status] || status}
    </span>
  );
}

export function readImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const max = 640;
        const scale = Math.min(1, max / Math.max(image.width, image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/webp', 0.78));
      };
      image.onerror = reject;
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export function adminTitle(pathname) {
  const map = {
    '/admin': ['Dashboard Overview', 'Manage drinks, stock, categories, add-ons and orders.'],
    '/admin/products': ['Products Management', 'Create, edit and stock the demo catalogue.'],
    '/admin/categories': ['Categories', 'Group the menu into the six storefront categories.'],
    '/admin/subcategories': ['Subcategories', 'The menu groups that sit inside each category.'],
    '/admin/addons': ['Add-ons', 'Extras shown in the product modal.'],
    '/admin/orders': ['Orders Management', 'Move demo orders through the fulfilment flow.'],
    '/admin/inventory': ['Inventory', 'Adjust stock and spot low-stock items.'],
    '/admin/locations': ['Store Locations', 'The cafés shown on the storefront.'],
    '/admin/delivery-zones': ['Delivery Zones', 'Fees and minimum orders used at checkout.'],
    '/admin/customers': ['Customers', 'Sample profiles and their demo order history.'],
  };
  return map[pathname] || ['Admin', 'Sip & Snug demo management.'];
}

export const egp = (value) => `EGP ${Number(value || 0).toFixed(2)}`;

export const short = (text, length = 62) =>
  text && text.length > length ? `${text.slice(0, length - 1).trimEnd()}…` : text;

export const formatDate = (iso) => {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const statusLabel = (status) =>
  ({
    pending: 'Pending',
    confirmed: 'Confirmed',
    preparing: 'Preparing',
    out_for_delivery: 'Out for delivery',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
  })[status] || status;

export const ORDER_STATUSES = ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'];

import { useEffect } from 'react';
import { Route, Routes, useLocation, Navigate } from 'react-router-dom';
import SiteChrome from './components/SiteChrome';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import ConfirmationPage from './pages/ConfirmationPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AccountPage from './pages/AccountPage';
import AccountOrdersPage from './pages/AccountOrdersPage';
import NotFoundPage from './pages/NotFoundPage';
import AdminLayout from './pages/admin/AdminLayout';
import AdminOverview from './pages/admin/AdminOverview';
import AdminProducts from './pages/admin/AdminProducts';
import AdminCategories from './pages/admin/AdminCategories';
import AdminSubcategories from './pages/admin/AdminSubcategories';
import AdminAddOns from './pages/admin/AdminAddOns';
import AdminOrders from './pages/admin/AdminOrders';
import AdminInventory from './pages/admin/AdminInventory';
import AdminLocations from './pages/admin/AdminLocations';
import AdminDeliveryZones from './pages/admin/AdminDeliveryZones';
import AdminCustomers from './pages/admin/AdminCustomers';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Site({ children }) {
  return <SiteChrome>{children}</SiteChrome>;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Site><HomePage /></Site>} />
        <Route path="/menu" element={<Site><MenuPage /></Site>} />
        <Route path="/cart" element={<Site><CartPage /></Site>} />
        <Route path="/checkout" element={<Site><CheckoutPage /></Site>} />
        <Route path="/confirmation/:orderId" element={<Site><ConfirmationPage /></Site>} />
        <Route path="/login" element={<Site><LoginPage /></Site>} />
        <Route path="/register" element={<Site><RegisterPage /></Site>} />
        <Route path="/account" element={<Site><AccountPage /></Site>} />
        <Route path="/account/orders" element={<Site><AccountOrdersPage /></Site>} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminOverview />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="subcategories" element={<AdminSubcategories />} />
          <Route path="addons" element={<AdminAddOns />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="inventory" element={<AdminInventory />} />
          <Route path="locations" element={<AdminLocations />} />
          <Route path="delivery-zones" element={<AdminDeliveryZones />} />
          <Route path="customers" element={<AdminCustomers />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>

        <Route path="*" element={<Site><NotFoundPage /></Site>} />
      </Routes>
    </>
  );
}

import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import AdminLayout from "../layouts/AdminLayout";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import { RequireAuth, RequireAdmin } from "../components/auth/RequireAuth";

// Lazy-loaded pages — code splitting so each route ships its own chunk.
const Home = lazy(() => import("../pages/Home"));
const Shop = lazy(() => import("../pages/Shop"));
const ProductDetails = lazy(() => import("../pages/ProductDetails"));
const Compare = lazy(() => import("../pages/Compare"));
const BuildYourSetup = lazy(() => import("../pages/BuildYourSetup"));
const Deals = lazy(() => import("../pages/Deals"));
const Cart = lazy(() => import("../pages/Cart"));
const Wishlist = lazy(() => import("../pages/Wishlist"));
const Profile = lazy(() => import("../pages/Profile"));
const About = lazy(() => import("../pages/About"));
const Services = lazy(() => import("../pages/Services"));
const Contact = lazy(() => import("../pages/Contact"));
const NotFound = lazy(() => import("../pages/NotFound"));

const Login = lazy(() => import("../pages/auth/Login"));
const Register = lazy(() => import("../pages/auth/Register"));
const ForgotPassword = lazy(() => import("../pages/auth/ForgotPassword"));
const ResetPassword = lazy(() => import("../pages/auth/ResetPassword"));

const AdminDashboard = lazy(() => import("../pages/admin/AdminDashboard"));
const AdminProducts = lazy(() => import("../pages/admin/AdminProducts"));
const AdminProductForm = lazy(() => import("../pages/admin/AdminProductForm"));
const AdminOrders = lazy(() => import("../pages/admin/AdminOrders"));
const AdminCategories = lazy(() => import("../pages/admin/AdminCategories"));
const AdminCustomers = lazy(() => import("../pages/admin/AdminCustomers"));
const AdminMessages = lazy(() => import("../pages/admin/AdminMessages"));
const AdminReports = lazy(() => import("../pages/admin/AdminReports"));
const AdminSettings = lazy(() => import("../pages/admin/AdminSettings"));

function withSuspense(element) {
  return <Suspense fallback={<LoadingSpinner fullPage label="Loading page..." />}>{element}</Suspense>;
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Customer storefront — Navbar + Footer */}
      <Route element={<MainLayout />}>
        <Route path="/" element={withSuspense(<Home />)} />
        <Route path="/shop" element={withSuspense(<Shop />)} />
        <Route path="/product/:id" element={withSuspense(<ProductDetails />)} />
        <Route path="/compare" element={withSuspense(<Compare />)} />
        <Route path="/build-your-setup" element={withSuspense(<BuildYourSetup />)} />
        <Route path="/deals" element={withSuspense(<Deals />)} />
        <Route path="/cart" element={withSuspense(<Cart />)} />
        <Route path="/wishlist" element={withSuspense(<Wishlist />)} />
        <Route path="/about" element={withSuspense(<About />)} />
        <Route path="/services" element={withSuspense(<Services />)} />
        <Route path="/contact" element={withSuspense(<Contact />)} />

        <Route path="/login" element={withSuspense(<Login />)} />
        <Route path="/register" element={withSuspense(<Register />)} />
        <Route path="/forgot-password" element={withSuspense(<ForgotPassword />)} />
        <Route path="/reset-password" element={withSuspense(<ResetPassword />)} />

        <Route element={<RequireAuth />}>
          <Route path="/profile" element={withSuspense(<Profile />)} />
        </Route>

        <Route path="*" element={withSuspense(<NotFound />)} />
      </Route>

      {/* Admin — completely separate shell, no customer Navbar/Footer */}
      <Route element={<RequireAdmin />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={withSuspense(<AdminDashboard />)} />
          <Route path="products" element={withSuspense(<AdminProducts />)} />
          <Route path="products/new" element={withSuspense(<AdminProductForm />)} />
          <Route path="products/:id/edit" element={withSuspense(<AdminProductForm />)} />
          <Route path="orders" element={withSuspense(<AdminOrders />)} />
          <Route path="categories" element={withSuspense(<AdminCategories />)} />
          <Route path="customers" element={withSuspense(<AdminCustomers />)} />
          <Route path="messages" element={withSuspense(<AdminMessages />)} />
          <Route path="reports" element={withSuspense(<AdminReports />)} />
          <Route path="settings" element={withSuspense(<AdminSettings />)} />
        </Route>
      </Route>
    </Routes>
  );
}

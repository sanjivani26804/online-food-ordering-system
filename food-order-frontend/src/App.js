import { Routes, Route } from "react-router-dom";
import PageContainer from "./components/layout/PageContainer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Chatbot from "./components/user/Chatbot";
import AboutUs from "./components/user/AboutUs";

// ===== User dashboard =====
import UserDashboard from "./pages/UserDashboard";
import UserMenu from "./components/user/UserMenu";
import Cart from "./components/user/Cart";
import OrderList from "./components/user/OrderList";
import Profile from "./components/user/Profile";
import Offers from "./components/user/Offers";
// ===== Admin dashboard =====
import AdminOffers from "./components/admin/AdminOffers";
import AdminDashboard from "./pages/AdminDashboard";
import AdminMenu from "./components/admin/AdminMenu";
import AdminOrders from "./components/admin/AdminOrders";
import AdminUsers from "./components/admin/AdminUsers"; // NEW PAGE

export default function App() {

  return (
    <Routes>

      {/* ===== HOME ===== */}
      <Route
        path="/"
        element={
          <PageContainer>
            <Home />
          </PageContainer>
        }
      />

      {/* ===== AUTH ===== */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* ================= USER DASHBOARD ================= */}
      <Route path="/user-dashboard" element={<UserDashboard />}>

        <Route index element={<UserMenu />} />

        <Route path="menu" element={<UserMenu />} />
        <Route path="cart" element={<Cart />} />
        <Route path="orders" element={<OrderList />} />
        <Route path="profile" element={<Profile />} />
        <Route path="ai" element={<Chatbot />} />
        <Route path="about" element={<AboutUs />} />
        <Route path="offers" element={<Offers />} />
      </Route>

      {/* ================= ADMIN DASHBOARD ================= */}
      <Route path="/admin-dashboard" element={<AdminDashboard />}>

        <Route index element={<AdminMenu />} />
        <Route path="offers" element={<AdminOffers />} />
        <Route path="menu" element={<AdminMenu />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="users" element={<AdminUsers />} />

      </Route>

    </Routes>
  );
}
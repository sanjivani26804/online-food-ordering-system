import { NavLink } from "react-router-dom";
import "./adminNavbar.css";

export default function AdminNavbar() {
  return (
    <div className="admin-navbar">
      <NavLink to="/admin-dashboard/menu" className="nav-item">
        🍽️ Menu
      </NavLink>

      <NavLink to="/admin-dashboard/orders" className="nav-item">
        📦 Orders
      </NavLink>

      <NavLink to="/login" className="nav-item logout">
        🚪 Logout
      </NavLink>
    </div>
  );
}

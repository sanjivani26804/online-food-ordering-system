import { NavLink } from "react-router-dom";
import "./userNavbar.css";

export default function UserNavbar() {
  return (
    <div className="user-navbar">
      <NavLink to="menu">Menu</NavLink>
      <NavLink to="cart">Cart</NavLink>
      <NavLink to="orders">Orders</NavLink>
      <NavLink to="profile">Profile</NavLink>
    </div>
  );
}

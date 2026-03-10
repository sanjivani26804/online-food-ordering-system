import Navbar from "../common/Navbar";
import { useLocation } from "react-router-dom";

export default function PageContainer({ children }) {
  const location = useLocation();

  // Hide navbar on login & register
  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <>
      {!hideNavbar && <Navbar />}
      {children}
    </>
  );
}

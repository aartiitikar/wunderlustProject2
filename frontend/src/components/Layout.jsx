import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Flash from "./Flash";

function Layout() {
  return (
    <>
      <Navbar />
      <div className="container-fluid">
        <Flash />
        <Outlet />
      </div>
      <Footer />
    </>
  );
}

export default Layout;

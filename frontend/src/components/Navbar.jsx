import { Link, useNavigate } from "react-router-dom";
import { useFlash } from "../context/FlashContext";

function Navbar() {
  const navigate = useNavigate();
  const { addFlash } = useFlash();
  const currUser = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:8080/users/logout", {
        credentials: "include",
      });
    } catch (err) {
      console.error("Logout failed:", err);
    }
    localStorage.removeItem("user");
    addFlash("success", "you are logged out!");
    navigate("/login");
  };

  return (
    <>
      <style>{`
        .search-btn{
          background-color:  #fe424d;
          color: #fff;
          border-radius: 25px;
          padding: 0 1rem 0 1rem;
        }
        .search-btn:hover{
          background-color:  #fe424d;
          color: #fff;
        }
        .search-btn i{
          display: inline;
          margin-right: 0.5rem;
        }
        .search-inp{
          border-radius: 25px;
          padding: 0.5rem 3rem 0.5rem 3rem;
          font-size: 1rem;
        }
      `}</style>

      <nav className="navbar navbar-expand-md bg-body-light border-bottom sticky-top">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/listings">
            <i className="fa-regular fa-compass"></i>
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div className="navbar-nav">
              <Link className="nav-link" to="/listings">Home</Link>
            </div>
            <div className="navbar-nav ms-auto">
              <form className="d-flex" role="search">
                <input
                  className="form-control me-2 search-inp"
                  type="search"
                  placeholder="Search destination"
                  aria-label="Search"
                />
                <button className="btn search-btn" type="submit">
                  <i className="fa-solid fa-magnifying-glass"></i>Search
                </button>
              </form>
            </div>
            <div className="navbar-nav ms-auto">
              <Link className="nav-link" to="/listings/new">Add New Listing</Link>
              {!currUser && (
                <>
                  <Link className="nav-link active" to="/signup"><b>Sign up</b></Link>
                  <Link className="nav-link" to="/login"><b>Log in</b></Link>
                </>
              )}
              {currUser && (
                <button
                  className="nav-link"
                  onClick={handleLogout}
                  style={{ background: "none", border: "none" }}
                >
                  <b>Log out</b>
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;

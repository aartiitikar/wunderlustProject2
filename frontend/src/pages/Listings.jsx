import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ErrorPage from "../components/ErrorPage";

const categories = [
  { key: "trend", icon: "fa-solid fa-fire", label: "Trending" },
  { key: "rooms", icon: "fa-solid fa-bed", label: "Rooms" },
  { key: "city", icon: "fa-solid fa-mountain-city", label: "Iconic Cities" },
  { key: "mountain", icon: "fa-solid fa-mountain", label: "Mountains" },
  { key: "castles", icon: "fa-brands fa-fort-awesome", label: "Castles" },
  { key: "pool", icon: "fa-solid fa-person-swimming", label: "Amazing Pools" },
  { key: "camp", icon: "fa-solid fa-campground", label: "Camping" },
  { key: "farm", icon: "fa-solid fa-cow", label: "Farms" },
  { key: "arctic", icon: "fa-solid fa-snowflake", label: "Arctic" },
];

function Listings() {
  const [listings, setListings] = useState([]);
  const [error, setError] = useState("");
  const [showTax, setShowTax] = useState(false);

  useEffect(() => {
    fetch("http://localhost:8080/listings", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setListings(data.allListings);
        } else {
          setError(data.message);
        }
      });
  }, []);

  if (error) return <ErrorPage message={error} />;

  return (
    <div>
      <style>{`
        #filters{
          display: flex;
          flex-wrap: wrap;
          align-items: center;
        }
        .filter{
          text-align: center;
          margin-right: 2rem;
          margin-top: 2rem;
          opacity: 0.7;
        }
        .filter:hover{
          opacity: 1;
          cursor: pointer;
        }
        .filter p{
          font-size: 0.8rem;
        }
        .tax-info{
          display: none;
        }
        .tax-info.show{
          display: inline;
        }
        .tax-toggle{
          border: 1px solid black;
          border-radius: 1rem;
          height: 3.25rem;
          padding: 1rem;
          margin-left: 2rem;
          display: flex;
          align-items: center;
        }
      `}</style>

      <div id="filters">
        {categories.map((cat) => (
          <div className="filter" key={cat.key}>
            <div>
              <Link to={`/listings/category/${cat.key}`}>
                <i className={cat.icon}></i>
              </Link>
            </div>
            <p>{cat.label}</p>
          </div>
        ))}

        <div className="tax-toggle">
          <div className="form-check-reverse form-switch">
            <input
              className="form-check-input"
              type="checkbox"
              role="switch"
              id="switchCheckDefault"
              checked={showTax}
              onChange={() => setShowTax(!showTax)}
            />
            <label className="form-check-label" htmlFor="switchCheckDefault">
              Display total after taxes
            </label>
          </div>
        </div>
      </div>

      <div className="row row-cols-lg-3 row-cols-md-2 row-cols-sm-1 mt-3">
        {listings.map((listing) => (
          <Link to={`/listings/${listing._id}`} className="listing-link" key={listing._id}>
            <div className="card col listing-card" data-category={listing.category}>
              <img
                src={listing.image.url}
                className="card-img-top"
                alt="listing_image"
                style={{ height: "20rem" }}
              />
              <div className="card-img-overlay"></div>
              <div className="card-body">
                <p className="card-text">
                  <b>{listing.title}</b>
                  <br />
                  &#8377; {listing.price.toLocaleString("en-IN")} / night
                  <i className={`tax-info${showTax ? " show" : ""}`}>&nbsp; &nbsp;+18% GST</i>
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Listings;

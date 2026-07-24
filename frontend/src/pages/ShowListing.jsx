import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import ErrorPage from "../components/ErrorPage";

function ShowListing() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [listing, setListing] = useState(null);
  const [error, setError] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewRating, setReviewRating] = useState("1");

  const currUser = JSON.parse(localStorage.getItem("user") || "null");

  const loadListing = () => {
    fetch(`http://localhost:8080/listings/${id}`, { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setListing(data.listing);
        } else {
          setError(data.message);
        }
      });
  };

  useEffect(() => {
    loadListing();
  }, [id]);

  const handleDeleteListing = async () => {
    const res = await fetch(`http://localhost:8080/listings/${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    const data = await res.json();
    if (data.success) {
      navigate("/listings");
    } else {
      setError(data.message);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(`http://localhost:8080/listings/${id}/reviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        review: { comment: reviewComment, rating: reviewRating },
      }),
    });
    const data = await res.json();
    if (data.success) {
      setReviewComment("");
      setReviewRating("1");
      loadListing();
    } else {
      setError(data.message);
    }
  };

  const handleReviewDelete = async (reviewId) => {
    const res = await fetch(`http://localhost:8080/listings/${id}/reviews/${reviewId}`, {
      method: "DELETE",
      credentials: "include",
    });
    const data = await res.json();
    if (data.success) {
      loadListing();
    } else {
      setError(data.message);
    }
  };

  if (error) return <ErrorPage message={error} />;
  if (!listing) return <p>Loading...</p>;

  const isOwner = currUser && listing.owner._id === currUser._id;

  return (
    <div className="row mt-3">
      <div className="col-8 offset-3">
        <h3>{listing.title}</h3>
      </div>
      <div className="card col-6 offset-3 show-card listing-card">
        <img src={listing.image.url} className="card-img-top show-img" alt="listing_image" />
        <div className="card-body">
          <p className="card-text"><i>Owned by {listing.owner.username}</i></p>
          <p className="card-text">{listing.description}</p>
          <p className="card-text">&#8377;{listing.price.toLocaleString("en-IN")}</p>
          <p className="card-text">{listing.location}</p>
          <p className="card-text">{listing.country}</p>
        </div>
      </div>
      <br />

      {isOwner && (
        <div className="btns offset-3">
          <Link to={`/listings/${listing._id}/edit`} className="btn btn-dark edit-btn me-2">
            Edit
          </Link>
          <Link to="/listings" className="btn btn-dark back-btn me-2">
            back
          </Link>
          <button onClick={handleDeleteListing} className="btn btn-dark delete-btn">
            Delete
          </button>
        </div>
      )}

      <div className="col-8 offset-3 mb-3">
        {currUser && (
          <>
            <hr />
            <h4>Leave a Review</h4>
            <form onSubmit={handleReviewSubmit} noValidate className="needs-validation">
              <div className="mb-3 mt-3">
                <label htmlFor="rating" className="form-label">Rating</label>
                <fieldset className="starability-slot">
                  <input
                    type="radio"
                    id="no-rate"
                    className="input-no-rate"
                    name="rating"
                    value="1"
                    checked={reviewRating === "1"}
                    onChange={(e) => setReviewRating(e.target.value)}
                    aria-label="No rating."
                  />
                  {[1, 2, 3, 4, 5].map((n) => (
                    <React.Fragment key={n}>
                      <input
                        type="radio"
                        id={`first-rate${n}`}
                        name="rating"
                        value={String(n)}
                        checked={reviewRating === String(n)}
                        onChange={(e) => setReviewRating(e.target.value)}
                      />
                      <label htmlFor={`first-rate${n}`}>{n} star{n > 1 ? "s" : ""}</label>
                    </React.Fragment>
                  ))}
                </fieldset>
              </div>
              <div className="mb-3 mt-3">
                <label htmlFor="comment">Comments</label>
                <textarea
                  id="comment"
                  cols="30"
                  rows="5"
                  className="form-control"
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                />
                <div className="invalid-feedback">Please add some comments for review</div>
              </div>
              <button className="btn btn-outline-dark" type="submit">Submit</button>
            </form>
            <hr />
          </>
        )}

        {listing.reviews.length > 0 && (
          <div className="row">
            <p><b>All Reviews</b></p>
            {listing.reviews.map((review) => (
              <div className="card col-5 ms-3 mb-3" key={review._id}>
                <div className="card-body">
                  <h5 className="card-title">@{review.author.username}</h5>
                  <p className="card-text">{review.comment}</p>
                  <p className="starability-result card-text" data-rating={review.rating}>&nbsp;</p>
                </div>
                <button className="btn btn-sm btn-dark mb-3" onClick={() => handleReviewDelete(review._id)}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="col-8 offset-3 mb-3">
        <h3>Where you'll be</h3>
        <div id="map"></div>
      </div>
    </div>
  );
}

export default ShowListing;

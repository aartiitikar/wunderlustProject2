import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ErrorPage from "../components/ErrorPage";

function EditListing() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [listing, setListing] = useState({
    title: "",
    description: "",
    price: "",
    country: "",
    location: "",
  });
  
  const [originalImageUrl, setOriginalImageUrl] = useState("");
  const [newImage, setNewImage] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`http://localhost:8080/listings/${id}`, { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setListing(data.listing);
          let url = data.listing.image.url.replace("/upload", "/upload/h_300,w_250");
          setOriginalImageUrl(url);
        } else {
          setError(data.message);
        }
      });
  }, [id]);

  const handleChange = (e) => {
    setListing({ ...listing, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setNewImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const formData = new FormData();
    formData.append("listing[title]", listing.title);
    formData.append("listing[description]", listing.description);
    formData.append("listing[price]", listing.price);
    formData.append("listing[country]", listing.country);
    formData.append("listing[location]", listing.location);
    if (newImage) {
      formData.append("listing[image][url]", newImage);
    }

    try {
      const res = await fetch(`http://localhost:8080/listings/${id}`, {
        method: "PUT",
        credentials: "include",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        navigate(`/listings/${id}`);
      } else {
        setError(data.message || "Update failed");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
      console.log(err);
    }
  };

  if (error) return <ErrorPage message={error} />;

  return (
    <div className="row mt-3">
      <div className="col-8 offset-2">
        <h3>Edit your Listing</h3>
        <form onSubmit={handleSubmit} noValidate className="needs-validation" encType="multipart/form-data">
          <div className="mb-3">
            <label htmlFor="title" className="form-label">Title</label>
            <input
              name="title"
              id="title"
              value={listing.title}
              onChange={handleChange}
              type="text"
              className="form-control"
              required
            />
            <div className="valid-feedback">Title looks good!</div>
          </div>

          <div className="mb-3">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea
              name="description"
              id="description"
              value={listing.description}
              onChange={handleChange}
              className="form-control"
              required
            />
            <div className="valid-feedback">please enter a short discription</div>
          </div>

          <div className="mb-3">
            Original Listing Image <br />
            <img src={originalImageUrl} alt="original listing" />
          </div>

          <div className="mb-3">
            <label htmlFor="image" className="form-label">Upload New Image</label>
            <input
              name="image"
              id="image"
              type="file"
              onChange={handleFileChange}
              className="form-control"
            />
          </div>

          <div className="row">
            <div className="mb-3 col-md-4">
              <label htmlFor="price" className="form-label">price</label>
              <input
                name="price"
                id="price"
                value={listing.price}
                onChange={handleChange}
                type="number"
                className="form-control"
                required
              />
              <div className="invalid-feedback">Price should be valid</div>
            </div>

            <div className="mb-3 col-md-8">
              <label htmlFor="country" className="form-label">Country</label>
              <input
                name="country"
                id="country"
                value={listing.country}
                onChange={handleChange}
                type="text"
                className="form-control"
                required
              />
              <div className="invalid-feedback">Country name should be valid</div>
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="location" className="form-label">Location</label>
            <input
              name="location"
              id="location"
              value={listing.location}
              onChange={handleChange}
              type="text"
              className="form-control"
              required
            />
            <div className="invalid-feedback">Location should be valid</div>
          </div>

          <button className="btn btn-dark edit-btn mt-3" type="submit">Edit</button>
        </form>
      </div>
    </div>
  );
}

export default EditListing;

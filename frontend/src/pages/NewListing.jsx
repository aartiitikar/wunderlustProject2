import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ErrorPage from "../components/ErrorPage";

function NewListing() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    country: "",
    location: "",
  });
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const data = new FormData();
    data.append("listing[title]", formData.title);
    data.append("listing[description]", formData.description);
    data.append("listing[price]", formData.price);
    data.append("listing[country]", formData.country);
    data.append("listing[location]", formData.location);
    if (image) {
      data.append("listing[image][url]", image);
    }

    try {
      const res = await fetch("http://localhost:8080/listings", {
        method: "POST",
        credentials: "include",
        body: data,
      });
      const result = await res.json();
      if (result.success) {
        navigate("/listings");
      } else {
        setError(result.message || "Failed to create listing");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  if (error) return <ErrorPage message={error} />;

  return (
    <div className="row mt-3">
      <div className="col-8 offset-2">
        <br />
        <br />
        <h3>Create a New Listing</h3>
        <form onSubmit={handleSubmit} noValidate className="needs-validation" encType="multipart/form-data">
          <div className="mb-3">
            <label htmlFor="title" className="form-label">Title</label>
            <input
              name="title"
              id="title"
              placeholder="add a cache title"
              type="text"
              className="form-control"
              value={formData.title}
              onChange={handleChange}
              required
            />
            <div className="valid-feedback">Title looks good!</div>
          </div>

          <div className="mb-3">
            <label htmlFor="description" className="description">Description</label>
            <textarea
              name="description"
              id="description"
              className="form-control"
              value={formData.description}
              onChange={handleChange}
              required
            />
            <div className="valid-feedback">please enter a short discription</div>
          </div>

          <div className="mb-3">
            <label htmlFor="image" className="form-label">Upload Listing Image</label>
            <input
              name="image"
              id="image"
              type="file"
              className="form-control"
              onChange={handleFileChange}
              required
            />
          </div>

          <div className="row">
            <div className="mb-3 col-4">
              <label htmlFor="price" className="form-label">Price</label>
              <input
                name="price"
                id="price"
                placeholder="1200"
                className="form-control"
                value={formData.price}
                onChange={handleChange}
                required
              />
              <div className="invalid-feedback">Price should be valid</div>
            </div>

            <div className="mb-3 col-8">
              <label htmlFor="country" className="form-label">Country</label>
              <input
                name="country"
                id="country"
                placeholder="India"
                type="text"
                className="form-control"
                value={formData.country}
                onChange={handleChange}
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
              placeholder="Jaipur,Rajasthan"
              type="text"
              className="form-control"
              value={formData.location}
              onChange={handleChange}
              required
            />
            <div className="invalid-feedback">Location should be valid</div>
          </div>

          <button className="btn btn-dark add-btn mt-3" type="submit">Add</button>
          <br />
          <br />
        </form>
      </div>
    </div>
  );
}

export default NewListing;

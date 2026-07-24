import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFlash } from "../context/FlashContext";

function Login() {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const navigate = useNavigate();
  const { addFlash } = useFlash();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8080/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem("user", JSON.stringify(data.user));
        addFlash("success", data.message || "welcome back to wanderlust");
        navigate("/listings");
      } else {
        addFlash("error", data.message || "Login failed");
      }
    } catch (err) {
      addFlash("error", "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="row mt-3">
      <h1 className="col-6 offset-3">Login</h1>
      <div className="col-6 offset-3">
        <form onSubmit={handleSubmit} className="needs-validation" noValidate>
          <div className="mb-3">
            <label htmlFor="username" className="form-label">Username</label>
            <input
              name="username"
              id="username"
              type="text"
              className="form-control"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              name="password"
              id="password"
              type="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <button className="btn btn-success" type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;

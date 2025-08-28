import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../layout_components/Layout";

const ForgetPassword = () => {
  const [formData, setFormData] = useState({
    username: "",
    dateOfBirth: "",
    phone: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (formData.newPassword !== formData.confirmPassword) {
      setMessage("New password and confirm password do not match.");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.put(
        `http://localhost:9192/api/user/forgetPassword/${formData.username}`,
        null,
        {
          params: {
            dateOfBirth: formData.dateOfBirth,
            phone: formData.phone,
            newPassword: formData.newPassword,
          },
        }
      );

      setMessage("Password updated successfully! Redirecting to login...");

      if (response.status === 200) {
        setTimeout(() => {
          navigate("/login");
        }, 3000);
      }
    } catch (error) {
      setMessage(
        error.response?.data || "An error occurred. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-5 col-md-7">
            <div className="card shadow-lg border-0 rounded-4 banking-card">
              <div className="card-body p-5">
                <div className="text-center mb-5">
                  <i className="bi bi-shield-lock fs-1 text-gold mb-3"></i>
                  <h3 className="fw-bold text-primary-dark">Password Recovery</h3>
                  <p className="text-muted">Reset your banking account password</p>
                </div>

                {message && (
                  <div className={`alert text-center banking-alert ${
                    message.toLowerCase().includes("success")
                      ? "alert-success"
                      : "alert-danger"
                  }`}>
                    <i className={`bi ${
                      message.toLowerCase().includes("success")
                        ? "bi-check-circle-fill"
                        : "bi-exclamation-triangle-fill"
                    } me-2`}></i>
                    {message}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">
                      Username
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-person-fill"></i>
                      </span>
                      <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        className="form-control banking-input"
                        required
                        placeholder="Enter your username"
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">
                      Date of Birth
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-calendar-date"></i>
                      </span>
                      <input
                        type="date"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                        className="form-control banking-input"
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">
                      Phone Number
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-telephone-fill"></i>
                      </span>
                      <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="form-control banking-input"
                        required
                        placeholder="Enter your phone number"
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">
                      New Password
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-lock-fill"></i>
                      </span>
                      <input
                        type="password"
                        name="newPassword"
                        value={formData.newPassword}
                        onChange={handleChange}
                        className="form-control banking-input"
                        required
                        placeholder="Enter new password"
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">
                      Confirm Password
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-lock-fill"></i>
                      </span>
                      <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="form-control banking-input"
                        required
                        placeholder="Confirm new password"
                      />
                    </div>
                  </div>

                  <div className="d-grid mt-4">
                    <button
                      type="submit"
                      className="btn btn-primary banking-btn"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Updating...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-key-fill me-2"></i>
                          Update Password
                        </>
                      )}
                    </button>
                  </div>

                  <div className="text-center mt-3">
                    <a
                      href="#"
                      className="text-decoration-none text-primary-dark hover-gold"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate("/login");
                      }}
                    >
                      <i className="bi bi-arrow-left me-1"></i> Back to Login
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ForgetPassword;
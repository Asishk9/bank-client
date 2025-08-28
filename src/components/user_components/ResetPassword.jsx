import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/UserContext";
import Layout from "../layout_components/Layout";

const ResetPassword = () => {
  const { user } = useAuth();
  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPasswordData({ ...passwordData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage("New password and confirm password do not match!");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.put(
        `http://localhost:9192/api/user/updatePassword/${user.username}`,
        null,
        {
          params: {
            oldPassword: passwordData.oldPassword,
            newPassword: passwordData.newPassword,
          },
        }
      );
      
      if (response.status === 200) {
        setMessage("Password updated successfully!");
        setIsSuccess(true);
        setTimeout(() => navigate("/profile"), 2000);
      }
    } catch (error) {
      setIsSuccess(false);
      if (error.response?.status === 401) {
        setMessage("Old password is incorrect");
      } else {
        setMessage(error.response?.data || "Failed to update password");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="card shadow-lg border-0 rounded-4 banking-card">
              <div className="card-body px-4 px-md-5">
                <div className="text-center mb-5">
                  <i className="bi bi-shield-lock fs-1 text-gold mb-3"></i>
                  <h3 className="fw-bold text-primary-dark">Reset Password</h3>
                  <p className="text-muted">Create a new secure password for your account</p>
                </div>

                {message && (
                  <div className={`alert banking-alert ${isSuccess ? 'alert-success' : 'alert-danger'}`}>
                    <i className={`bi ${isSuccess ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'} me-2`}></i>
                    {message}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">Old Password</label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-lock-fill"></i>
                      </span>
                      <input
                        type="password"
                        name="oldPassword"
                        value={passwordData.oldPassword}
                        onChange={handleChange}
                        required
                        className="form-control banking-input"
                        placeholder="Enter your current password"
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">New Password</label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-key-fill"></i>
                      </span>
                      <input
                        type="password"
                        name="newPassword"
                        value={passwordData.newPassword}
                        onChange={handleChange}
                        required
                        className="form-control banking-input"
                        placeholder="Enter your new password"
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">Confirm New Password</label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-key-fill"></i>
                      </span>
                      <input
                        type="password"
                        name="confirmPassword"
                        value={passwordData.confirmPassword}
                        onChange={handleChange}
                        required
                        className="form-control banking-input"
                        placeholder="Confirm your new password"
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
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Updating...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-arrow-repeat me-2"></i>
                          Update Password
                        </>
                      )}
                    </button>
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

export default ResetPassword;
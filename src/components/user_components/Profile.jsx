import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/UserContext";
import Layout from "../layout_components/Layout";

function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [images, setImages] = useState({});
  const [loading, setLoading] = useState(true);

  const getGenderLabel = (gender) => {
    switch (gender) {
      case "M": return "Male";
      case "F": return "Female";
      case "O": return "Other";
      default: return "Unknown";
    }
  };


  useEffect(() => {
    if (user?.userId) {
      const fetchImages = async () => {
        try {
          setLoading(true);
          const response = await axios.get(
            `http://localhost:9192/api/user/getUserImages/${user.userId}`
          );
          setImages(response.data);
        } catch (error) {
          console.error("Error fetching images:", error);
        } finally {
          setLoading(false);
        }
      };
      fetchImages();
    }
  }, [user]);

  const openImageInNewWindow = (image, title) => {
    if (image) {
      const newWindow = window.open();
      newWindow.document.write(`
        <html>
          <head>
            <title>${title}</title>
            <style>
              body { margin: 0; display: flex; justify-content: center; align-items: center; height: 100vh; background-color: #f8f9fa; }
              img { max-width: 100%; max-height: 100%; box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15); }
            </style>
          </head>
          <body>
            <img src="data:image/jpeg;base64,${image}" alt="${title}" />
          </body>
        </html>
      `);
    } else {
      alert(`${title} not available.`);
    }
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-person-circle fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">User Profile</h3>
              <p className="text-muted">View and manage your profile information</p>
            </div>

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : user ? (
              <div className="row align-items-center">
                {/* Profile Image Section */}
                <div className="col-md-4 text-center mb-4">
                  <div className="position-relative">
                    {images.profile_image ? (
                      <img
                        src={`data:image/jpeg;base64,${images.profile_image}`}
                        alt="Profile"
                        className="img-fluid rounded-circle shadow"
                        style={{
                          width: "150px",
                          height: "150px",
                          objectFit: "cover",
                          border: "3px solid var(--gold)"
                        }}
                      />
                    ) : (
                      <div
                        className="bg-primary-light rounded-circle shadow d-flex justify-content-center align-items-center mx-auto"
                        style={{
                          width: "150px",
                          height: "150px",
                          fontSize: "1.5rem",
                          color: "var(--gold)"
                        }}
                      >
                        <i className="bi bi-person-fill"></i>
                      </div>
                    )}
                  </div>
                  <div className="mt-4">
                    <h5 className="text-primary-dark">{user.fullName}</h5>
                    <p className="text-muted">
                      <i className="bi bi-person-badge me-2"></i>
                      {user.username}
                    </p>
                    <span className="badge bg-warning text-white px-3 py-1">
                      {user.role}
                    </span>
                  </div>
                </div>

                {/* User Details Section */}
                <div className="col-md-8">
                  <div className="row">
                    <div className="col-md-6 mb-4">
                      <div className="d-flex align-items-center mb-3">
                        <i className="bi bi-envelope-fill fs-5 text-gold me-3"></i>
                        <div>
                          <p className="mb-0 text-muted">Email</p>
                          <p className="fw-medium text-primary-dark">{user.email}</p>
                        </div>
                      </div>
                      <div className="d-flex align-items-center mb-3">
                        <i className="bi bi-telephone-fill fs-5 text-gold me-3"></i>
                        <div>
                          <p className="mb-0 text-muted">Phone</p>
                          <p className="fw-medium text-primary-dark">{user.phone}</p>
                        </div>
                      </div>
                      <div className="d-flex align-items-center mb-3">
                        <i className="bi bi-gender-ambiguous fs-5 text-gold me-3"></i>
                        <div>
                          <p className="mb-0 text-muted">Gender</p>
                          <p className="fw-medium text-primary-dark">{getGenderLabel(user.gender)}</p>
                        </div>
                      </div>
                    </div>

                    <div className="col-md-6 mb-4">
                      <div className="d-flex align-items-center mb-3">
                        <i className="bi bi-calendar-date fs-5 text-gold me-3"></i>
                        <div>
                          <p className="mb-0 text-muted">Date of Birth</p>
                          <p className="fw-medium text-primary-dark">{user.dateOfBirth}</p>
                        </div>
                      </div>
                      <div className="d-flex align-items-center mb-3">
                        <i className="bi bi-geo-alt-fill fs-5 text-gold me-3"></i>
                        <div>
                          <p className="mb-0 text-muted">Address</p>
                          <p className="fw-medium text-primary-dark">
                            {user.address}, {user.cityName}, {user.stateName} - {user.pincode}
                          </p>
                        </div>
                      </div>
                      <div className="d-flex align-items-center">
                        <i className="bi bi-building fs-5 text-gold me-3"></i>
                        <div>
                          <p className="mb-0 text-muted">Branch</p>
                          <p className="fw-medium text-primary-dark">{user.branchName}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="d-flex flex-wrap justify-content-between mt-4">
                    <div className="d-flex flex-wrap mb-3">
                      <button
                        className="btn btn-outline-primary me-2 mb-2 banking-btn-outline"
                        onClick={() => openImageInNewWindow(images.id_proof, "ID Proof")}
                      >
                        <i className="bi bi-person-badge me-1"></i> ID Proof
                      </button>
                      <button
                        className="btn btn-outline-primary me-2 mb-2 banking-btn-outline"
                        onClick={() => openImageInNewWindow(images.address_proof, "Address Proof")}
                      >
                        <i className="bi bi-house-door me-1"></i> Address Proof
                      </button>
                    </div>
                    <div className="d-flex flex-wrap">
                      <button
                        className="btn btn-outline-warning me-2 mb-2 banking-btn-outline"
                        onClick={() => navigate("/reset-password")}
                      >
                        <i className="bi bi-key me-1"></i> Reset Password
                      </button>
                      <button
                        className="btn btn-primary mb-2 banking-btn"
                        onClick={() => navigate("/update-profile")}
                      >
                        <i className="bi bi-pencil-square me-1"></i> Update Profile
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="alert banking-alert alert-danger">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                Failed to load user profile
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Profile;
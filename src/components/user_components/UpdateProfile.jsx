import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/UserContext";
import Layout from "../layout_components/Layout";

function UpdateProfile() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    username: "",
    fullName: "",
    gender: "",
    dateOfBirth: "",
    email: "",
    phone: "",
    address: "",
  });
  const [profileImagePreview, setProfileImagePreview] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const response = await axios.get(
          `http://localhost:9192/api/user/details/${user.userId}`
        );
        const { username, fullName, gender, dateOfBirth, email, phone, address } = response.data;

        setFormData({
          username,
          fullName,
          gender,
          dateOfBirth,
          email,
          phone,
          address,
        });
      } catch (error) {
        console.error("Error fetching user details:", error);
      }
    };

    const fetchImages = async () => {
      try {
        const response = await axios.get(
          `http://localhost:9192/api/user/getUserImages/${user.userId}`
        );
        if (response.data.profile_image) {
          setProfileImagePreview(`data:image/jpeg;base64,${response.data.profile_image}`);
        }
      } catch (error) {
        console.error("Error fetching images:", error);
      }
    };

    fetchUserDetails();
    fetchImages();
  }, [user.userId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setImageLoading(true);
      
      // Preview the image
      const reader = new FileReader();
      reader.onload = (event) => {
        setProfileImagePreview(event.target.result);
      };
      reader.readAsDataURL(file);

      // Upload the image
      const formData = new FormData();
      formData.append("profileImage", file);

      const response = await axios.put(
        `http://localhost:9192/api/user/updateImage/${user.userId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

    //  setMessage("Profile image updated successfully!");
    } catch (error) {
      setMessage(error.response?.data || "Failed to update profile image");
    } finally {
      setImageLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await axios.put(
        `http://localhost:9192/api/user/update/${user.userId}`,
        formData,
        {
          headers: {
            "Content-Type": "application/json"  
          }
        }
      );
      
      setMessage("Profile updated successfully!.");

      updateUser({
        username: formData.username,
        fullName: formData.fullName,
        gender: formData.gender,
        dateOfBirth: formData.dateOfBirth,
        email: formData.email,
        phone: formData.phone,
        address: formData.address
      });
      
      setTimeout(() => navigate("/profile"), 2000);
    } catch (error) {
      setMessage(error.response?.data || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
                accept="image/*"
                style={{ display: 'none' }}
              />
              {profileImagePreview ? (
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <img
                    src={profileImagePreview}
                    alt="Profile"
                    className="img-fluid rounded-circle shadow mb-3"
                    style={{
                      width: "150px",
                      height: "150px",
                      objectFit: "cover",
                      border: "3px solid var(--gold)",
                      cursor: "pointer"
                    }}
                    onClick={handleImageClick}
                  />
                  {imageLoading && (
                    <div 
                      className="d-flex justify-content-center align-items-center"
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        borderRadius: '50%'
                      }}
                    >
                      <div className="spinner-border text-light" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div
                  className="bg-primary-light rounded-circle shadow d-flex justify-content-center align-items-center mx-auto mb-3"
                  style={{
                    width: "150px",
                    height: "150px",
                    fontSize: "1.5rem",
                    color: "var(--gold)",
                    cursor: "pointer"
                  }}
                  onClick={handleImageClick}
                >
                  <i className="bi bi-person-fill"></i>
                </div>
              )}
              <h3 className="fw-bold text-primary-dark">Update Profile</h3>
              <p className="text-muted">Edit your personal information</p>
            </div>

            {message && (
              <div className={`alert banking-alert ${message.includes("successfully") ? 'alert-success' : 'alert-danger'}`}>
                <i className={`bi ${message.includes("successfully") ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'} me-2`}></i>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">Username</label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-person-badge-fill"></i>
                      </span>
                      <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                        className="form-control banking-input"
                        placeholder="Enter your username"
                      />
                    </div>
                    <small className="text-muted">Changing username will affect future logins</small>
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">Full Name</label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-person-fill"></i>
                      </span>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        className="form-control banking-input"
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">Gender</label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-gender-ambiguous"></i>
                      </span>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                        className="form-control banking-input"
                      >
                        <option value="">Select Gender</option>
                        <option value="M">Male</option>
                        <option value="F">Female</option>
                        <option value="O">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">Date of Birth</label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-calendar-date"></i>
                      </span>
                      <input
                        type="date"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                        max={new Date().toISOString().split("T")[0]}
                        required
                        className="form-control banking-input"
                      />
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">Email</label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-envelope-fill"></i>
                      </span>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="form-control banking-input"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">Phone</label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-telephone-fill"></i>
                      </span>
                      <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="form-control banking-input"
                        placeholder="Enter your phone number"
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">Address</label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-house-door-fill"></i>
                      </span>
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        className="form-control banking-input"
                        placeholder="Enter your address"
                        rows="3"
                      ></textarea>
                    </div>
                  </div>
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
                      <i className="bi bi-save-fill me-2"></i>
                      Update Profile
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default UpdateProfile;
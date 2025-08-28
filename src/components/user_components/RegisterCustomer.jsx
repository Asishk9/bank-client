import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/UserContext";
import Layout from "../layout_components/Layout";

function RegisterCustomer() {
  const [formData, setFormData] = useState({
    fullName: "",
    gender: "",
    dateOfBirth: "",
    email: "",
    phone: "",
    address: "",
    cityId: "",
    pincode: "",
    username: "",
    password: "",
    profileImage: null,
    addressProof: null,
    idProof: null,
  });

  const [message, setMessage] = useState("");
  const [isRegistered, setIsRegistered] = useState(false);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const fetchStates = async () => {
      try {
        const response = await axios.get("http://localhost:9192/api/state/");
        setStates(response.data);
      } catch (error) {
        console.error("Error fetching states:", error);
      }
    };

    fetchStates();
  }, []);

  const fetchCitiesByState = async (stateId) => {
    try {
      const response = await axios.get(
        `http://localhost:9192/api/city/cities/${stateId}`
      );
      setCities(response.data);
    } catch (error) {
      console.error("Error fetching cities", error);
    }
  };

  const handleStateChange = (e) => {
    handleChange(e);
    fetchCitiesByState(e.target.value);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fullFormData = new FormData();
    Object.keys(formData).forEach((key) => {
      fullFormData.append(key, formData[key]);
    });
    fullFormData.append("role", "Customer");
    fullFormData.append("branchId", user.branchId);
    fullFormData.append("approved", true);
    fullFormData.append("approverId", user.userId);

    try {
      const response = await axios.post(
        "http://localhost:9192/api/user/registerCustomer",
        fullFormData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setMessage("Customer Registered Successfully " + response.data);
      setIsRegistered(true);
    } catch (error) {
      setMessage(
        error.response?.data || "An error occurred during registration."
      );
    }
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="banking-card p-4 p-md-5 mx-auto" style={{ maxWidth: "800px" }}>
          <div className="text-center mb-4">
            <h2 className="bank-name mb-2">Register New Customer</h2> 
          </div>

          
           {message && (
            <div className={`alert text-center banking-alert ${isRegistered ? "alert-success" : "alert-danger"} mb-4`}>
              {message}
            </div>
          )} 

          {/* Form Section */}
          {!isRegistered ? (
            
            <form onSubmit={handleSubmit}>
            <p className="text-muted text-center">Please fill in all required customer details</p>
              <div className="row g-3">
                {/* Personal Information */}
                <div className="col-md-6">
                  <div className="mb-3">
                    <label htmlFor="fullName" className="form-label fw-semibold">
                      Full Name <span className="text-danger">*</span>
                    </label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="bi bi-person-fill"></i>
                      </span>
                      <input
                        type="text"
                        name="fullName"
                        id="fullName"
                        onChange={handleChange}
                        className="form-control banking-input"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mb-3">
                    <label htmlFor="gender" className="form-label fw-semibold">
                      Gender <span className="text-danger">*</span>
                    </label>
                    <select
                      name="gender"
                      id="gender"
                      onChange={handleChange}
                      className="form-select banking-input"
                      required
                    >
                      <option value="">Select Gender</option>
                      <option value="M">Male</option>
                      <option value="F">Female</option>
                      <option value="O">Other</option>
                    </select>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mb-3">
                    <label htmlFor="dateOfBirth" className="form-label fw-semibold">
                      Date of Birth <span className="text-danger">*</span>
                    </label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="bi bi-calendar"></i>
                      </span>
                      <input
                        type="date"
                        name="dateOfBirth"
                        id="dateOfBirth"
                        max={new Date(new Date().setFullYear(new Date().getFullYear() - 18)).toISOString().split("T")[0]}
                        onChange={handleChange}
                        className="form-control banking-input"
                        required
                      />  
                    </div>
                    <div className="form-text text-muted">Minimum age requirement: 18 years</div>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="col-md-6">
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-semibold">
                      Email <span className="text-danger">*</span>
                    </label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="bi bi-envelope"></i>
                      </span>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        onChange={handleChange}
                        className="form-control banking-input"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mb-3">
                    <label htmlFor="phone" className="form-label fw-semibold">
                      Phone Number <span className="text-danger">*</span>
                    </label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="bi bi-telephone"></i>
                      </span>
                      <input
                        type="text"
                        name="phone"
                        id="phone"
                        onChange={handleChange}
                        className="form-control banking-input"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Address Information */}
                <div className="col-12">
                  <div className="mb-3">
                    <label htmlFor="address" className="form-label fw-semibold">
                      Full Address <span className="text-danger">*</span>
                    </label>
                    <textarea
                      name="address"
                      id="address"
                      onChange={handleChange}
                      className="form-control banking-input"
                      rows="3"
                      required
                    ></textarea>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="mb-3">
                    <label htmlFor="stateId" className="form-label fw-semibold">
                      State <span className="text-danger">*</span>
                    </label>
                    <select
                      name="stateId"
                      id="stateId"
                      onChange={handleStateChange}
                      className="form-select banking-input"
                      required
                    >
                      <option value="">Select State</option>
                      {states.map((state) => (
                        <option key={state.stateId} value={state.stateId}>
                          {state.stateName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="mb-3">
                    <label htmlFor="cityId" className="form-label fw-semibold">
                      District <span className="text-danger">*</span>
                    </label>
                    <select
                      name="cityId"
                      id="cityId"
                      onChange={handleChange}
                      className="form-select banking-input"
                      required
                      disabled={!formData.stateId}
                    >
                      <option value="">Select District</option>
                      {cities.map((city) => (
                        <option key={city.cityId} value={city.cityId}>
                          {city.cityName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="mb-3">
                    <label htmlFor="pincode" className="form-label fw-semibold">
                      Pincode <span className="text-danger">*</span>
                    </label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="bi bi-pin-map"></i>
                      </span>
                      <input
                        type="text"
                        name="pincode"
                        id="pincode"
                        onChange={handleChange}
                        className="form-control banking-input"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Document Uploads */}
                <div className="col-md-4">
                  <div className="mb-3">
                    <label htmlFor="profileImage" className="form-label fw-semibold">
                      Profile Photo <span className="text-danger">*</span>
                    </label>
                    <input
                      type="file"
                      name="profileImage"
                      id="profileImage"
                      onChange={handleChange}
                      className="form-control banking-file-input"
                      accept="image/*"
                      required
                    />
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="mb-3">
                    <label htmlFor="addressProof" className="form-label fw-semibold">
                      Address Proof <span className="text-danger">*</span>
                    </label>
                    <input
                      type="file"
                      name="addressProof"
                      id="addressProof"
                      onChange={handleChange}
                      className="form-control banking-file-input"
                      accept="image/*,.pdf"
                      required
                    />
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="mb-3">
                    <label htmlFor="idProof" className="form-label fw-semibold">
                      ID Proof <span className="text-danger">*</span>
                    </label>
                    <input
                      type="file"
                      name="idProof"
                      id="idProof"
                      onChange={handleChange}
                      className="form-control banking-file-input"
                      accept="image/*,.pdf"
                      required
                    />
                  </div>
                </div>

                <div className="col-12 mt-4">
                  <button
                    type="submit"
                    className="banking-btn btn-primary w-100 py-3 fw-semibold"
                  >
                    <i className="bi bi-person-plus me-2"></i> Register Customer
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <div className="text-center mt-5">
              <div className="mb-4">
                <i className="bi bi-check-circle-fill text-success" style={{ fontSize: "4rem" }}></i>
                <h3 className="mt-3">Registration Successful!</h3>
                <div className="alert alert-info text-start mt-3">
                  <strong>Customer Credentials:</strong>
                  <div className="mt-2">{message.replace("Customer Registered Successfully ", "")}</div>
                </div>
              </div>
              <button
                className="banking-btn btn-success px-5 py-2"
                onClick={() => navigate("/add-account", { state: { customerData: formData } })}
              >
                <i className="bi bi-arrow-right-circle me-2"></i> Proceed to Create Account
              </button>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default RegisterCustomer;
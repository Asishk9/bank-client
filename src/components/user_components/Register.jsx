import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../layout_components/Layout";

function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    gender: "",
    dateOfBirth: "",
    email: "",
    phone: "",
    address: "",
    cityId: "",
    pincode: "",
    role: "",
    branchId: "",
    username: "",
    password: "",
    profileImage: null,
    addressProof: null,
    idProof: null,
  });

  const [message, setMessage] = useState("");
  const [isRegistered, setIsRegistered] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const roles = ["Bank Manager", "Bank Employee"];
  const [branches, setBranches] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  useEffect(() => {
    const fetchStates = async () => {
      try {
        const response = await axios.get("http://localhost:9192/api/state/");
        setStates(response.data);
      } catch (error) {
        console.error("Error fetching states:", error);
      }
    };

    const fetchBranches = async () => {
      try {
        const response = await axios.get("http://localhost:9192/api/branch/");
        setBranches(response.data);
      } catch (error) {
        console.error("Error fetching branches", error);
      }
    };

    fetchStates();
    fetchBranches();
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

  const handleRoleChange = async (e) => {
    const selectedRole = e.target.value;
    setFormData((prevState) => ({
      ...prevState,
      role: selectedRole,
      branchId: "",
    }));

    try {
      if (selectedRole === "Bank Manager") {
        const response = await axios.get("http://localhost:9192/api/branch/");
        const filteredBranches = response.data.filter(
          (branch) => branch.bmId === 0
        );
        setBranches(filteredBranches.length > 0 ? filteredBranches : []);
      } else if (selectedRole === "Bank Employee") {
        const response = await axios.get("http://localhost:9192/api/branch/");
        setBranches(response.data);
      }
    } catch (error) {
      console.error("Error fetching branches", error);
    }
  };

  const handleBranchSelection = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      branchId: e.target.value || null,
    }));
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
    setLoading(true);
    setMessage("");

    const formDataToSend = new FormData();
    Object.keys(formData).forEach((key) => {
      formDataToSend.append(key, formData[key]);
    });

    try {
      const response = await axios.post(
        "http://localhost:9192/api/user/register",
        formDataToSend,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setMessage("Registration successful! Please wait for admin approval.");
      setIsRegistered(true);
    } catch (error) {
      setMessage(
        error.response?.data || "An error occurred during registration"
      );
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
              <i className="bi bi-person-plus fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">New Account Registration</h3>
              <p className="text-muted">Join Genpact Bank of India today</p>
            </div>

            {message && (
              <div className={`alert text-center banking-alert ${
                isRegistered ? "alert-success" : "alert-danger"
              }`}>
                <i className={`bi ${
                  isRegistered ? "bi-check-circle-fill" : "bi-exclamation-triangle-fill"
                } me-2`}></i>
                {message}
              </div>
            )}

            {!isRegistered ? (
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-4">
                      <label className="form-label text-primary-dark fw-medium">
                        Full Name
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-primary-light text-gold">
                          <i className="bi bi-person-fill"></i>
                        </span>
                        <input
                          type="text"
                          name="fullName"
                          onChange={handleChange}
                          className="form-control banking-input"
                          required
                        />
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="form-label text-primary-dark fw-medium">
                        Gender
                      </label>
                      <select
                        name="gender"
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

                    <div className="mb-4">
                      <label className="form-label text-primary-dark fw-medium">
                        Date of Birth
                      </label>
                      <input
                        type="date"
                        name="dateOfBirth"
                        max={new Date(new Date().setFullYear(new Date().getFullYear() - 21)).toISOString().split("T")[0]}
                        onChange={handleChange}
                        className="form-control banking-input"
                        required
                      />
                       <div className="form-text text-muted">Minimum age requirement: 21 years</div>
                    </div>

                    <div className="mb-4">
                      <label className="form-label text-primary-dark fw-medium">
                        Email
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-primary-light text-gold">
                          <i className="bi bi-envelope-fill"></i>
                        </span>
                        <input
                          type="email"
                          name="email"
                          onChange={handleChange}
                          className="form-control banking-input"
                          required
                        />
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="form-label text-primary-dark fw-medium">
                        Phone
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-primary-light text-gold">
                          <i className="bi bi-telephone-fill"></i>
                        </span>
                        <input
                          type="text"
                          name="phone"
                          onChange={handleChange}
                          className="form-control banking-input"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="mb-4">
                      <label className="form-label text-primary-dark fw-medium">
                        Address
                      </label>
                      <textarea
                        name="address"
                        onChange={handleChange}
                        className="form-control banking-input"
                        required
                        rows="3"
                      ></textarea>
                    </div>

                    <div className="mb-4">
                      <label className="form-label text-primary-dark fw-medium">
                        State
                      </label>
                      <select
                        name="stateId"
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

                    <div className="mb-4">
                      <label className="form-label text-primary-dark fw-medium">
                        District
                      </label>
                      <select
                        name="cityId"
                        onChange={handleChange}
                        className="form-select banking-input"
                        required
                      >
                        <option value="">Select District</option>
                        {cities.map((city) => (
                          <option key={city.cityId} value={city.cityId}>
                            {city.cityName}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="mb-4">
                      <label className="form-label text-primary-dark fw-medium">
                        Pincode
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-primary-light text-gold">
                          <i className="bi bi-mailbox"></i>
                        </span>
                        <input
                          type="text"
                          name="pincode"
                          onChange={handleChange}
                          className="form-control banking-input"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row mt-2">
                  <div className="col-md-6">
                    <div className="mb-4">
                      <label className="form-label text-primary-dark fw-medium">
                        Role
                      </label>
                      <select
                        name="role"
                        onChange={handleRoleChange}
                        className="form-select banking-input"
                        required
                      >
                        <option value="">Select Role</option>
                        {roles.map((role, index) => (
                          <option key={index} value={role}>
                            {role}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-4">
                      <label className="form-label text-primary-dark fw-medium">
                        Branch
                      </label>
                      <select
                        name="branchId"
                        onChange={handleBranchSelection}
                        className="form-select banking-input"
                      >
                        <option value="">Select Branch</option>
                        {branches.map((branch) => (
                          <option key={branch.branchId} value={branch.branchId}>
                            {branch.branchName}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="row mt-2">
                  <div className="col-md-6">
                    <div className="mb-4">
                      <label className="form-label text-primary-dark fw-medium">
                        Username
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-primary-light text-gold">
                          <i className="bi bi-person-badge-fill"></i>
                        </span>
                        <input
                          type="text"
                          name="username"
                          onChange={handleChange}
                          className="form-control banking-input"
                          required
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-4">
                      <label className="form-label text-primary-dark fw-medium">
                        Password
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-primary-light text-gold">
                          <i className="bi bi-lock-fill"></i>
                        </span>
                        <input
                          type="password"
                          name="password"
                          onChange={handleChange}
                          className="form-control banking-input"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row mt-2">
                  <div className="col-md-4">
                    <div className="mb-4">
                      <label className="form-label text-primary-dark fw-medium">
                        Profile Image
                      </label>
                      <input
                        type="file"
                        name="profileImage"
                        onChange={handleChange}
                        className="form-control banking-file-input"
                        required
                      />
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="mb-4">
                      <label className="form-label text-primary-dark fw-medium">
                        Address Proof
                      </label>
                      <input
                        type="file"
                        name="addressProof"
                        onChange={handleChange}
                        className="form-control banking-file-input"
                        required
                      />
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="mb-4">
                      <label className="form-label text-primary-dark fw-medium">
                        ID Proof
                      </label>
                      <input
                        type="file"
                        name="idProof"
                        onChange={handleChange}
                        className="form-control banking-file-input"
                        required
                      />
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
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Registering...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-person-plus me-2"></i>
                        Complete Registration
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center mt-4">
                <button
                  className="btn btn-success banking-btn"
                  onClick={() => navigate("/login")}
                >
                  <i className="bi bi-box-arrow-in-right me-2"></i>
                  Proceed to Login
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Register;
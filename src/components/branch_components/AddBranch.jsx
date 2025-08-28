import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/UserContext";
import Layout from "../layout_components/Layout";

const AddBranch = () => {
  const { user } = useAuth();
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [BM, setBM] = useState([]);
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [branchData, setBranchData] = useState({
    branchName: "",
    branchCode: "",
    address: "",
    cityId: "",
    pincode: "",
    phone: "",
    bmId: "",
    rmId: user.userId || "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [statesRes, managersRes] = await Promise.all([
          axios.get("http://localhost:9192/api/state/"),
          axios.get("http://localhost:9192/api/user/BM"),
        ]);
        setStates(statesRes.data);
        setBM(managersRes.data.filter(manager => manager.branchId === 0));
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleStateChange = async (e) => {
    const stateId = e.target.value;
    try {
      const response = await axios.get(
        `http://localhost:9192/api/city/cities/${stateId}`
      );
      setCities(response.data);
      setBranchData(prev => ({ ...prev, cityId: "" }));
    } catch (error) {
      console.error("Error fetching cities:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBranchData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const formData = new FormData();
      for (let key in branchData) {
        formData.append(key, branchData[key]);
      }

      await axios.post(
        "http://localhost:9192/api/branch/addBranch",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      
      setMessage("Branch added successfully!");
      setIsSubmitted(true);
      setTimeout(() => navigate("/manage-branches"), 2000);
    } catch (error) {
      setMessage(error.response?.data || "Failed to add branch. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-lg border-0 rounded-4 banking-card">
              <div className="card-body p-4 p-md-5">
                <div className="text-center mb-5">
                  <i className="bi bi-building-add fs-1 text-gold mb-3"></i>
                  <h3 className="fw-bold text-primary-dark">Add New Branch</h3>
                  <p className="text-muted">Fill in the branch details below</p>
                </div>

                {message && (
                  <div className={`alert banking-alert ${isSubmitted ? 'alert-success' : 'alert-danger'}`}>
                    <i className={`bi ${isSubmitted ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'} me-2`}></i>
                    {message}
                  </div>
                )}

                {!isSubmitted && (
                  <form onSubmit={handleSubmit}>
                    <div className="row">
                      <div className="col-md-6 mb-4">
                        <label className="form-label text-primary-dark fw-medium">
                          Branch Name
                        </label>
                        <div className="input-group">
                          <span className="input-group-text bg-primary-light text-gold">
                            <i className="bi bi-building"></i>
                          </span>
                          <input
                            type="text"
                            name="branchName"
                            value={branchData.branchName}
                            onChange={handleChange}
                            required
                            className="form-control banking-input"
                            placeholder="Enter branch name"
                          />
                        </div>
                      </div>

                      <div className="col-md-6 mb-4">
                        <label className="form-label text-primary-dark fw-medium">
                          Address
                        </label>
                        <div className="input-group">
                          <span className="input-group-text bg-primary-light text-gold">
                            <i className="bi bi-geo-alt"></i>
                          </span>
                          <input
                            type="text"
                            name="address"
                            value={branchData.address}
                            onChange={handleChange}
                            required
                            className="form-control banking-input"
                            placeholder="Enter full address"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="row">
                      <div className="col-md-6 mb-4">
                        <label className="form-label text-primary-dark fw-medium">
                          State
                        </label>
                        <div className="input-group">
                          <span className="input-group-text bg-primary-light text-gold">
                            <i className="bi bi-map"></i>
                          </span>
                          <select
                            name="stateId"
                            onChange={handleStateChange}
                            className="form-control banking-input"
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

                      <div className="col-md-6 mb-4">
                        <label className="form-label text-primary-dark fw-medium">
                          District
                        </label>
                        <div className="input-group">
                          <span className="input-group-text bg-primary-light text-gold">
                            <i className="bi bi-geo"></i>
                          </span>
                          <select
                            name="cityId"
                            value={branchData.cityId}
                            onChange={handleChange}
                            className="form-control banking-input"
                            required
                            disabled={!cities.length}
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
                    </div>

                    <div className="row">
                      <div className="col-md-6 mb-4">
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
                            value={branchData.pincode}
                            onChange={handleChange}
                            required
                            className="form-control banking-input"
                            placeholder="Enter pincode"
                          />
                        </div>
                      </div>

                      <div className="col-md-6 mb-4">
                        <label className="form-label text-primary-dark fw-medium">
                          Phone Number
                        </label>
                        <div className="input-group">
                          <span className="input-group-text bg-primary-light text-gold">
                            <i className="bi bi-telephone"></i>
                          </span>
                          <input
                            type="text"
                            name="phone"
                            value={branchData.phone}
                            onChange={handleChange}
                            required
                            className="form-control banking-input"
                            placeholder="Enter phone number"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="form-label text-primary-dark fw-medium">
                        Bank Manager
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-primary-light text-gold">
                          <i className="bi bi-person-badge"></i>
                        </span>
                        <select
                          name="bmId"
                          value={branchData.bmId}
                          onChange={handleChange}
                          className="form-control banking-input"
                          required
                        >
                          <option value="">Select Bank Manager</option>
                          {BM.map((user) => (
                            <option key={user.userId} value={user.userId}>
                              {user.fullName}
                            </option>
                          ))}
                        </select>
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
                            Adding Branch...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-plus-circle me-2"></i>
                            Add Branch
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AddBranch;
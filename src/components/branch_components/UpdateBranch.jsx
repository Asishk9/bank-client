import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../layout_components/Layout";

function UpdateBranch() {
  const { branchId } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    branchName: "",
    address: "",
    phone: "",
    bmId: ""
  });

  const [message, setMessage] = useState("");
  const [availableManagers, setAvailableManagers] = useState([]);
  const [currentManager, setCurrentManager] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch branch details and available managers in parallel
        const [branchRes, managersRes] = await Promise.all([
          axios.get(`http://localhost:9192/api/branch/details/${branchId}`),
          axios.get("http://localhost:9192/api/user/BM")
        ]);

        const { branchName, address, phone, bmId, bmName } = branchRes.data;
        
        setFormData({ branchName, address, phone, bmId });
        setCurrentManager({ userId: bmId, fullName: bmName });
        
        // Filter managers: unassigned (branchId === 0) + current manager
        const filteredManagers = managersRes.data.filter(manager => 
          manager.branchId === 0 || manager.userId === bmId
        );
        
        setAvailableManagers(filteredManagers);
      } catch (error) {
        console.error("Error fetching data:", error);
        setMessage("Failed to load branch data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [branchId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `http://localhost:9192/api/branch/update/${branchId}`,
        {
          branchName: formData.branchName,
          address: formData.address,
          phone: formData.phone,
          bmId: formData.bmId
        }
      );
      
      setMessage("Branch updated successfully!");
      setIsSubmitted(true);
      setTimeout(() => navigate(`/branch-details/${branchId}`), 1500);
    } catch (error) {
      setMessage(error.response?.data || "Failed to update branch");
    }
  };

  return (
    <Layout>
      <div className="container py-4">
        <div className="card shadow-lg banking-card">
          <div className="card-body p-4">
            <h2 className="text-center mb-4 text-primary-dark">
              Update Branch Details
            </h2>
            
            {message && (
              <div className={`alert ${isSubmitted ? 'alert-success' : 'alert-danger'}`}>
                {message}
              </div>
            )}

            {loading ? (
              <div className="text-center py-4">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Branch Name</label>
                  <input
                    type="text"
                    name="branchName"
                    value={formData.branchName}
                    onChange={handleChange}
                    className="form-control banking-input"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="form-control banking-input"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-control banking-input"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Bank Manager</label>
                  <select
                    name="bmId"
                    value={formData.bmId}
                    onChange={handleChange}
                    className="form-control banking-input"
                    required
                  >
                    <option value="">Select Manager</option>
                    {currentManager && (
                      <option value={currentManager.userId}>
                        {currentManager.fullName} (Current Manager)
                      </option>
                    )}
                    {availableManagers
                      .filter(manager => manager.userId !== formData.bmId)
                      .map(manager => (
                        <option key={manager.userId} value={manager.userId}>
                          {manager.fullName} ({manager.username})
                        </option>
                      ))
                    }
                  </select>
                </div>

                <div className="d-grid mt-4">
                  <button type="submit" className="btn banking-btn">
                    Update Branch
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default UpdateBranch;
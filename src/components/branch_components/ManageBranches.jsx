import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/UserContext";
import Layout from "../layout_components/Layout";

function ManageBranches() {
  const [branches, setBranches] = useState([]);
  const [filteredBranches, setFilteredBranches] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { user } = useAuth();

  const fetchBranches = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `http://localhost:9192/api/branch/byRmId/${user.userId}`
      );
      const sortedBranches = response.data.sort(
        (a, b) => b.branchId - a.branchId
      );
      setBranches(sortedBranches);
      setFilteredBranches(sortedBranches);
    } catch (error) {
      setError(error.response?.data || "Failed to fetch branches");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBranches();
  }, []);

  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    const filtered = branches.filter(
      (branch) =>
        branch.branchName.toLowerCase().includes(query) ||
        branch.branchCode.toLowerCase().includes(query) ||
        (branch.bmName && branch.bmName.toLowerCase().includes(query))
    );
    setFilteredBranches(filtered);
  };

  const handleUpdate = (branchId) => {
    navigate(`/update-branch/${branchId}`);
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-buildings fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Branch Management</h3>
              <p className="text-muted">View and manage all branches under your region</p>
            </div>

            {error && (
              <div className="alert banking-alert alert-danger">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                {error}
              </div>
            )}

            <div className="mb-4">
              <div className="input-group">
                <span className="input-group-text bg-primary-light text-gold">
                  <i className="bi bi-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control banking-input"
                  placeholder="Search by branch name, code, or manager"
                  value={searchQuery}
                  onChange={handleSearch}
                />
              </div>
            </div>

            <div className="table-responsive">
              <table className="table banking-table">
                <thead>
                  <tr>
                    <th scope="col" className="text-primary-dark">#</th>
                    <th scope="col" className="text-primary-dark">Branch Name</th>
                    <th scope="col" className="text-primary-dark">Branch Code</th>
                    <th scope="col" className="text-primary-dark">Manager</th>
                    <th scope="col" className="text-primary-dark">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="5" className="text-center py-4">
                        <div className="spinner-border text-primary" role="status">
                          <span className="visually-hidden">Loading...</span>
                        </div>
                      </td>
                    </tr>
                  ) : filteredBranches.length > 0 ? (
                    filteredBranches.map((branch, index) => (
                      <tr key={branch.branchId} className="banking-table-row">
                        <td className="text-primary-dark">{index + 1}</td>
                        <td>{branch.branchName}</td>
                        <td>{branch.branchCode}</td>
                        <td>
                          {branch.bmName || (
                            <span className="text-muted">Not assigned</span>
                          )}
                        </td>
                        <td>
                          <div className="d-flex gap-2">
                            <button
                              className="btn btn-sm banking-btn-outline"
                              onClick={() => navigate(`/branch-details/${branch.branchId}`)}
                            >
                              <i className="bi bi-eye me-1"></i> View
                            </button>
                            <button
                              className="btn btn-sm banking-btn"
                              onClick={() => handleUpdate(branch.branchId)}
                            >
                              <i className="bi bi-pencil-square me-1"></i> Update
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center py-4">
                        {searchQuery ? "No matching branches found" : "No branches available"}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default ManageBranches;
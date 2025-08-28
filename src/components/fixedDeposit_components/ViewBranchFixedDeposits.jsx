import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/UserContext";
import Layout from "../layout_components/Layout";

const ViewBranchFixedDeposits = () => {
  const { user } = useAuth();
  const [fixedDeposits, setFixedDeposits] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredDeposits, setFilteredDeposits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchFixedDeposits = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `http://localhost:9192/api/fixedDeposits/branch/${user.branchId}`
        );
        const sortedFixedDeposits = response.data.sort(
          (a, b) => b.fdId - a.fdId
        );
        setFixedDeposits(sortedFixedDeposits);
        setFilteredDeposits(sortedFixedDeposits);
      } catch (err) {
        setMessage(err.response?.data || "Error fetching fixed deposits");
      } finally {
        setLoading(false);
      }
    };

    fetchFixedDeposits();
  }, [user.branchId]);

  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    const filtered = fixedDeposits.filter(
      (deposit) =>
        deposit.fdId.toString().includes(query) ||
        deposit.depositAmount.toString().includes(query)
    );
    setFilteredDeposits(filtered);
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-safe-fill fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Branch Fixed Deposits</h3>
              <p className="text-muted">Manage and view fixed deposit accounts</p>
            </div>

            {message && (
              <div className={`alert banking-alert ${message.includes("successfully") ? 'alert-success' : 'alert-danger'}`}>
                <i className={`bi ${message.includes("successfully") ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'} me-2`}></i>
                {message}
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
                  placeholder="Search by FD ID or deposit amount"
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
                    <th scope="col" className="text-primary-dark">Account No</th>
                    <th scope="col" className="text-primary-dark">Deposit Amount</th>
                    <th scope="col" className="text-primary-dark">Tenure</th>
                    <th scope="col" className="text-primary-dark">Maturity Date</th>
                    <th scope="col" className="text-primary-dark">Status</th>
                    <th scope="col" className="text-primary-dark">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="6" className="text-center py-4">
                        <div className="spinner-border text-primary" role="status">
                          <span className="visually-hidden">Loading...</span>
                        </div>
                      </td>
                    </tr>
                  ) : filteredDeposits.length > 0 ? (
                    filteredDeposits.map((deposit, index) => (
                      <tr key={deposit.fdId} className="banking-table-row">
                        <td className="text-primary-dark">{index + 1}</td>
                        <td>{deposit.accountNo} </td>
                        <td>
                          ₹{deposit.depositAmount.toLocaleString('en-IN', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                          })}
                        </td>
                        <td>{deposit.tenureMonths} months</td>
                        <td>
                          {new Date(deposit.maturityDate).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </td>
                        <td>
                          <span className={`badge ${deposit.status === 'Active' ? 'bg-success-light text-success-dark' : 'bg-danger-light text-danger-dark'} px-3 py-2`}>
                            {deposit.status}
                          </span>
                        </td>
                        <td>
                          <Link
                            to={`/view-fixed-deposit-details/${deposit.fdId}`}
                            className="btn btn-sm banking-btn-outline"
                          >
                            <i className="bi bi-eye-fill me-1"></i> View Details
                          </Link>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center py-4">
                        {searchQuery ? "No matching fixed deposits found" : "No fixed deposits available"}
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
};

export default ViewBranchFixedDeposits;
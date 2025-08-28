import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/UserContext";
import Layout from "../layout_components/Layout";

const ViewFixedDeposits = () => {
  const { user } = useAuth();
  const [fixedDeposits, setFixedDeposits] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFixedDeposits = async () => {
      try {
        setLoading(true);
        if (user?.userId) {
          const response = await axios.get(
            `http://localhost:9192/api/fixedDeposits/customer/${user.userId}`
          );
          // If createdAt is not available, we'll just use the array as is
          // or sort by another available field like id if needed
          // Sort by ID (assuming higher IDs are newer)
          const sortedFixedDeposits = response.data.sort((a, b) => b.fdId - a.fdId);
          setFixedDeposits(sortedFixedDeposits);
        } else {
          setMessage("User not logged in. Please log in to view fixed deposits.");
        }
      } catch (error) {
        setMessage("An error occurred while fetching fixed deposits. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchFixedDeposits();
  }, [user?.userId]);

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-piggy-bank-fill fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Fixed Deposit Accounts</h3>
              <p className="text-muted">View and manage your fixed deposit investments</p>
            </div>

            {message && (
              <div className={`alert banking-alert ${message.includes("error") ? "alert-danger" : "alert-warning"} text-center`}>
                <i className={`bi ${message.includes("error") ? "bi-exclamation-triangle-fill" : "bi-info-circle-fill"} me-2`}></i>
                {message}
              </div>
            )}

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3 text-muted">Loading your fixed deposits...</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-borderless banking-table">
                  <thead className="banking-table-header">
                    <tr>
                      <th className="text-center">#</th>
                      <th>Account No</th>
                      <th>Amount (₹)</th>
                      <th>Tenure</th>
                      <th>Maturity Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fixedDeposits.length > 0 ? (
                      fixedDeposits.map((fd, index) => (
                        <tr key={fd.id} className="banking-table-row">
                          <td className="text-center">{index + 1}</td>
                          <td>{fd.accountNo} </td>
                          <td className="fw-medium">
                            {fd.depositAmount?.toLocaleString('en-IN', { 
                              minimumFractionDigits: 2, 
                              maximumFractionDigits: 2 
                            })}
                          </td>
                          <td>{fd.tenureMonths} months</td>
                          <td>
                            {new Date(fd.maturityDate).toLocaleDateString('en-IN', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                        </td>
                          <td>
                            <span className={`badge rounded-pill status-badge ${
                              fd.status === 'ACTIVE' ? "approved" : "rejected"
                            }`}>
                              {fd.status}
                            </span>
                          </td>
                          <td>
                            <Link
                              to={`/fixed-deposit-details/${fd.fdId}`}
                              className="btn btn-sm banking-btn-outline"
                            >
                              <i className="bi bi-eye-fill me-1"></i> Details
                            </Link>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="7" className="text-center py-4 no-fd-message">
                          <i className="bi bi-piggy-bank text-muted fs-1"></i>
                          <p className="text-muted mt-2">No fixed deposit accounts found</p>
                          <Link to="/apply-fixed-deposit" className="btn btn-primary banking-btn mt-2">
                            <i className="bi bi-plus-circle me-1"></i> Open New FD
                          </Link>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ViewFixedDeposits;
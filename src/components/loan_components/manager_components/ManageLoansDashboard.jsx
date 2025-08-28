import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/UserContext";
import Layout from "../../layout_components/Layout";

const ManageLoansDashboard = () => {
  const [loans, setLoans] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const fetchLoans = async () => {
      try {
        const response = await axios.get(
          `http://localhost:9192/api/loan/getBranchLoans/${user.branchId}`
        );
        if (response.status === 200) {
          setLoans(response.data);
        } else {
          setError("Failed to fetch loans. Please try again later.");
        }
      } catch (err) {
        console.error("Error fetching loans:", err);
        setError("Unable to connect to the server.");
      } finally {
        setLoading(false);
      }
    };

    fetchLoans();
  }, [user.branchId]);

  const handleViewDetails = (loanId) => {
    navigate(`/manage-loan/${loanId}`);
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="d-flex justify-content-between align-items-center mb-5">
              <div>
                <h3 className="fw-bold text-primary-dark mb-1">
                  <i className="bi bi-clipboard2-data text-gold me-2"></i>
                  Loan Management Dashboard
                </h3>
                <p className="text-muted mb-0">
                  Review and manage all loan applications in your branch
                </p>
              </div>
              <div className="d-flex align-items-center">
                <span className="badge bg-primary-light text-primary-dark rounded-pill me-3">
                  <i className="bi bi-building me-1"></i> Branch {user.branchId}
                </span>
                <span className="badge bg-success-light text-success-dark rounded-pill">
                  <i className="bi bi-people-fill me-1"></i> {loans.length} Loans
                </span>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-gold" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3 text-primary-dark">Loading loan applications...</p>
              </div>
            ) : error ? (
              <div className="alert banking-alert alert-danger text-center">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                {error}
              </div>
            ) : loans.length > 0 ? (
              <div className="table-responsive rounded-3 overflow-hidden">
                <table className="table table-hover mb-0 banking-table">
                  <thead className="banking-table-header">
                    <tr>
                      <th className="ps-4">Loan ID</th>
                      <th>Amount</th>
                      <th>Tenure</th>
                      <th>Rate</th>
                      <th>Applied On</th>
                      <th>Status</th>
                      <th className="pe-5 text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loans.map((loan) => (
                      <tr 
                        key={loan.loan_id} 
                        className="align-middle banking-table-row"
                      >
                        <td className="ps-4 fw-semibold text-primary-dark">
                          #{loan.loan_id}
                        </td>
                        <td className="fw-semibold">
                          ₹{loan.loan_amount?.toLocaleString('en-IN')}
                        </td>
                        <td>{loan.loan_tenure} months</td>
                        <td>{loan.interest_rate}%</td>
                        <td>
                          {new Date(loan.applied_at).toLocaleDateString('en-IN', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </td>
                        <td>
                          <span className={`badge status-badge ${loan.status.toLowerCase()}`}>
                            {loan.status}
                          </span>
                        </td>
                        <td className="pe-4 text-end">
                          <button
                            className="btn btn-sm banking-btn-outline banking-btn-outline-primary"
                            onClick={() => handleViewDetails(loan.loan_id)}
                          >
                            <i className="bi bi-eye-fill me-1"></i> Manage
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-5">
                <div className="no-accounts-message p-4 rounded-3">
                  <i className="bi bi-clipboard-x fs-1 text-gold mb-3"></i>
                  <h5 className="text-primary-dark">No Loan Applications</h5>
                  <p className="text-muted">
                    There are currently no loan applications in your branch.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ManageLoansDashboard;
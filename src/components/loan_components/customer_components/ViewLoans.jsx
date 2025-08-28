import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/UserContext";
import Layout from "../../layout_components/Layout";

const ViewLoans = () => {
  const [loans, setLoans] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLoans = async () => {
      try {
        const response = await axios.get(
          `http://localhost:9192/api/loan/getCustomerLoans/${user.userId}`
        );
        setLoans(response.data);
      } catch (err) {
        setError("Failed to fetch loans. Please try again later.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchLoans();
  }, [user.userId]);

  const viewLoanDetails = (loanId) => {
    navigate(`/view-loan-details/${loanId}`);
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-cash-stack fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Your Loan Accounts</h3>
              <p className="text-muted">View and manage all your loan accounts</p>
            </div>

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-gold" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3 text-primary-dark">Loading your loans...</p>
              </div>
            ) : error ? (
              <div className="alert alert-danger banking-alert text-center">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                {error}
              </div>
            ) : (
              <div className="table-responsive rounded-3 overflow-hidden">
                <table className="table table-hover mb-0 banking-table">
                  <thead className="bg-primary-gradient text-white">
                    <tr>
                      <th className="ps-4">Loan #</th>
                      <th>Amount</th>
                      <th>Duration</th>
                      <th>Interest Rate</th>
                      <th>Status</th>
                      <th>Applied On</th>
                      <th className="pe-4 text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loans.length > 0 ? (
                      loans.map((loan, index) => (
                        <tr 
                          key={loan.loan_id} 
                          className="align-middle banking-table-row"
                          onClick={() => viewLoanDetails(loan.loan_id)}
                        >
                          <td className="ps-4 fw-semibold text-primary-dark">{index + 1}</td>
                          <td>₹{loan.loan_amount?.toLocaleString('en-IN')}</td>
                          <td>{loan.loan_tenure} months</td>
                          <td>{loan.interest_rate}%</td>
                          <td>
                            <span className={`status-badge ${loan.status.toLowerCase()}`}>
                              {loan.status}
                            </span>
                          </td>
                          <td>
                            {new Date(loan.applied_at).toLocaleDateString('en-IN', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </td>
                          <td className="pe-4 text-end">
                            <button
                              className="btn btn-sm banking-btn-outline"
                              onClick={(e) => {
                                e.stopPropagation();
                                viewLoanDetails(loan.loan_id);
                              }}
                            >
                              <i className="bi bi-eye-fill me-1"></i> Details
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="7" className="text-center py-5">
                          <i className="bi bi-info-circle fs-4 text-muted"></i>
                          <p className="mt-2">No loan accounts found</p>
                          <button 
                            className="btn btn-primary mt-3"
                            onClick={() => navigate('/apply-loan')}
                          >
                            <i className="bi bi-plus-circle me-2"></i>Apply for a Loan
                          </button>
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

export default ViewLoans;
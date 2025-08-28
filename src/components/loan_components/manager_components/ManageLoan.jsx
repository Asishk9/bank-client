import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../../layout_components/Layout";

const ManageLoan = () => {
  const { loanId } = useParams();
  const [loanDetails, setLoanDetails] = useState(null);
  const [customerDetails, setCustomerDetails] = useState(null);
  const [repaymentDetails, setRepaymentDetails] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [totalInstallments, setTotalInstallments] = useState(null);
  const [paidInstallments, setPaidInstallments] = useState(0);
  const [accountDetails, setAccountDetails] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        // Fetch loan details
        const loanResponse = await axios.get(
          `http://localhost:9192/api/loan/${loanId}`
        );
        if (loanResponse.status === 200) {
          setLoanDetails(loanResponse.data);
          setTotalInstallments(loanResponse.data.totalInstallments);

          const accountDetailsResponse = await axios.get(
            `http://localhost:9192/api/loan/getAccountDetails/${loanResponse.data.loanAccountId}`
          );
          setAccountDetails(accountDetailsResponse.data);

          // Fetch repayment details if loan is approved
          if (loanResponse.data.status === "Approved") {
            const repaymentResponse = await axios.get(
              `http://localhost:9192/api/loanRepayment/allLoanRepayments/${loanId}`
            );
            if (repaymentResponse.status === 200) {
              setRepaymentDetails(repaymentResponse.data);
              setPaidInstallments(repaymentResponse.data.length);
            }
          }
        }

        // Fetch customer details
        const customerResponse = await axios.get(
          `http://localhost:9192/api/loan/getCustomerDetails/${loanResponse.data.customerId}`
        );
        if (customerResponse.status === 200) {
          setCustomerDetails(customerResponse.data);
        }
      } catch (err) {
        console.error("Error fetching details:", err);
        setError("Unable to connect to the server.");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [loanId]);

  const handleStatusChange = async (status) => {
    try {
      const response = await axios.put(
        `http://localhost:9192/api/loan/manageStatus/${loanId}?status=${status}`
      );
      if (response.status === 200) {
        alert("Loan status updated successfully");
        navigate("/manage-loans");
      }
    } catch (err) {
      console.error("Error updating loan status:", err);
      alert("Unable to connect to the server.");
    }
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="d-flex justify-content-between align-items-center mb-5">
              <div>
                <h3 className="fw-bold text-primary-dark mb-1">
                  <i className="bi bi-clipboard2-check text-gold me-2"></i>
                  Loan Management
                </h3>
                <p className="text-muted mb-0">
                  Loan ID: #{loanId} | Status:{" "}
                  {loanDetails && (
                    <span className={`status-badge ${loanDetails.status.toLowerCase()}`}>
                      {loanDetails.status}
                    </span>
                  )}
                </p>
              </div>
              <button 
                className="btn banking-btn-outline banking-btn-outline-primary"
                onClick={() => navigate('/manage-loans')}
              >
                <i className="bi bi-arrow-left me-2"></i>Back to Loans
              </button>
            </div>

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-gold" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3 text-primary-dark">Loading loan details...</p>
              </div>
            ) : error ? (
              <div className="alert banking-alert alert-danger text-center">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                {error}
              </div>
            ) : loanDetails ? (
              <>
                <div className="row mb-4">
                  <div className="col-md-6 mb-4 mb-md-0">
                    <div className="card h-100 border-0 rounded-3 shadow-sm banking-card">
                      <div className="card-header bg-primary-gradient text-white fw-bold">
                        <i className="bi bi-cash-stack me-2"></i>
                        Loan Details
                      </div>
                      <div className="card-body">
                        <div className="loan-detail-item">
                          <span className="detail-label">Account No:</span>
                          <span className="detail-value">{accountDetails?.accountNo}</span>
                        </div>
                        <div className="loan-detail-item">
                          <span className="detail-label">Loan Amount:</span>
                          <span className="detail-value">₹{loanDetails.loanAmount?.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="loan-detail-item">
                          <span className="detail-label">Tenure:</span>
                          <span className="detail-value">{loanDetails.loanTenure} months</span>
                        </div>
                        <div className="loan-detail-item">
                          <span className="detail-label">Interest Rate:</span>
                          <span className="detail-value">{loanDetails.interestRate}%</span>
                        </div>
                        <div className="loan-detail-item">
                          <span className="detail-label">Monthly Installment:</span>
                          <span className="detail-value">₹{loanDetails.installmentPerMonth?.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="loan-detail-item">
                          <span className="detail-label">Applied On:</span>
                          <span className="detail-value">
                            {new Date(loanDetails.appliedAt).toLocaleDateString('en-IN', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="card h-100 border-0 rounded-3 shadow-sm banking-card">
                      <div className="card-header bg-primary-gradient text-white fw-bold">
                        <i className="bi bi-person-badge me-2"></i>
                        Customer Details
                      </div>
                      <div className="card-body">
                        <div className="loan-detail-item">
                          <span className="detail-label">Name:</span>
                          <span className="detail-value">{customerDetails?.full_name}</span>
                        </div>
                        <div className="loan-detail-item">
                          <span className="detail-label">Contact:</span>
                          <span className="detail-value">{customerDetails?.phone}</span>
                        </div>
                        <div className="loan-detail-item">
                          <span className="detail-label">Email:</span>
                          <span className="detail-value">{customerDetails?.email || 'N/A'}</span>
                        </div>
                        <div className="loan-detail-item">
                          <span className="detail-label">Address:</span>
                          <span className="detail-value text-truncate">{customerDetails?.address}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {loanDetails.status === "Pending" && (
                  <div className="text-center mb-5">
                    <div className="d-inline-flex gap-3">
                      <button
                        className="btn banking-btn me-2"
                        onClick={() => handleStatusChange("Approved")}
                      >
                        <i className="bi bi-check-circle me-2"></i>Approve Loan
                      </button>
                      <button
                        className="btn banking-btn-outline banking-btn-outline-danger"
                        onClick={() => handleStatusChange("Rejected")}
                      >
                        <i className="bi bi-x-circle me-2"></i>Reject Loan
                      </button>
                    </div>
                  </div>
                )}

                {loanDetails.status === "Approved" && (
                  <div className="card border-0 rounded-3 shadow-sm banking-card">
                    <div className="card-header bg-primary-gradient text-white fw-bold">
                      <i className="bi bi-calendar-check me-2"></i>
                      Repayment Schedule
                    </div>
                    <div className="card-body">
                      {repaymentDetails.length > 0 ? (
                        <div className="table-responsive">
                          <table className="table table-hover mb-0 banking-table">
                            <thead className="banking-table-header">
                              <tr>
                                <th className="ps-4">Installment</th>
                                <th>Due Amount</th>
                                <th>Due Date</th>
                                <th>Paid Amount</th>
                                <th>Payment Date</th>
                                <th>Status</th>
                                <th className="pe-4">Balance</th>
                              </tr>
                            </thead>
                            <tbody>
                              {repaymentDetails.map((repayment) => (
                                <tr key={repayment.repayment_id} className="banking-table-row">
                                  <td className="ps-4">{repayment.installment_number}</td>
                                  <td>₹{repayment.expected_amount?.toLocaleString('en-IN')}</td>
                                  <td>
                                    {new Date(repayment.due_date).toLocaleDateString('en-IN', {
                                      day: '2-digit',
                                      month: 'short',
                                      year: 'numeric'
                                    })}
                                  </td>
                                  <td>
                                    {repayment.amount_paid ? 
                                      `₹${repayment.amount_paid?.toLocaleString('en-IN')}` : '-'}
                                  </td>
                                  <td>
                                    {repayment.payment_date ? 
                                      new Date(repayment.payment_date).toLocaleDateString('en-IN', {
                                        day: '2-digit',
                                        month: 'short',
                                        year: 'numeric'
                                      }) : '-'}
                                  </td>
                                  <td>
                                    <span className={`badge status-badge ${repayment.status.toLowerCase()}`}>
                                      {repayment.status}
                                    </span>
                                  </td>
                                  <td className="pe-4">
                                    ₹{repayment.outstanding_balance?.toLocaleString('en-IN')}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div className="text-center py-4">
                          <i className="bi bi-calendar-x fs-1 text-gold mb-3"></i>
                          <h5 className="text-primary-dark">No Repayments Yet</h5>
                          <p className="text-muted">
                            The repayment schedule will be generated after the loan is approved.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-5">
                <i className="bi bi-exclamation-octagon fs-1 text-gold mb-3"></i>
                <h5 className="text-primary-dark">Loan Not Found</h5>
                <p className="text-muted">
                  The requested loan details could not be loaded.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ManageLoan;
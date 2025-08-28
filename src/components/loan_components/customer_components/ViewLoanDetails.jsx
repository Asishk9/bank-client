import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../../layout_components/Layout";

const ViewLoanDetails = () => {
  const { loanId } = useParams();
  const [loanDetails, setLoanDetails] = useState(null);
  const [repayments, setRepayments] = useState([]);
  const [nextDueDate, setNextDueDate] = useState("");
  const [dueAmount, setDueAmount] = useState(null);
  const [installmentNumber, setInstallmentNumber] = useState(1);
  const [outstandingBalance, setOutstandingBalance] = useState(null);
  const [paidInstallments, setPaidInstallments] = useState(0);
  const [accountDetails, setAccountDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLoanDetails = async () => {
      try {
        const loanDetailsResponse = await axios.get(
          `http://localhost:9192/api/loan/${loanId}`
        );
        if (loanDetailsResponse.status === 200) {
          setLoanDetails(loanDetailsResponse.data);
          setDueAmount(loanDetailsResponse.data.installmentPerMonth);

          const accountDetailsResponse = await axios.get(
            `http://localhost:9192/api/loan/getAccountDetails/${loanDetailsResponse.data.loanAccountId}`
          );
          setAccountDetails(accountDetailsResponse.data);
        }

        if (loanDetailsResponse.data.status === "Approved" || 
            loanDetailsResponse.data.status === "Closed") {
          const repaymentsResponse = await axios.get(
            `http://localhost:9192/api/loanRepayment/allLoanRepayments/${loanId}`
          );
          setRepayments(repaymentsResponse.data);
          setPaidInstallments(repaymentsResponse.data.length);

          if (repaymentsResponse.data.length > 0 && 
              loanDetailsResponse.data.status === "Approved") {
            const recentRepayment = repaymentsResponse.data[0];
            const newDueDate = new Date(recentRepayment.due_date);
            newDueDate.setDate(newDueDate.getDate() + 30);
            setNextDueDate(new Date(newDueDate).toLocaleDateString('en-IN'));
            setInstallmentNumber(repaymentsResponse.data.length + 1);
            setOutstandingBalance(recentRepayment.outstanding_balance);
          } else if (loanDetailsResponse.data.status === "Approved") {
            const approvedDate = new Date(loanDetailsResponse.data.approvedAt);
            approvedDate.setDate(approvedDate.getDate() + 30);
            setNextDueDate(new Date(approvedDate).toLocaleDateString('en-IN'));
            setOutstandingBalance(
              loanDetailsResponse.data.loanAmount +
              (loanDetailsResponse.data.loanTenure *
               loanDetailsResponse.data.loanAmount *
               loanDetailsResponse.data.interestRate) /
              (100 * 12)
            );
          }
        }
      } catch (err) {
        setError("Failed to fetch loan details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchLoanDetails();
  }, [loanId]);

  if (loading) {
    return (
      <Layout>
        <div className="container py-5 text-center">
          <div className="spinner-border text-gold" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-primary-dark">Loading loan details...</p>
        </div>
      </Layout>
    );
  }

  if (!loanDetails) {
    return (
      <Layout>
        <div className="container py-5 text-center">
          <i className="bi bi-exclamation-triangle fs-1 text-warning-dark"></i>
          <p className="mt-3">{error || "No loan details found"}</p>
          <button 
            className="btn btn-primary mt-3"
            onClick={() => navigate(-1)}
          >
            <i className="bi bi-arrow-left me-2"></i>Back to Loans
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card mb-5">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-file-earmark-text fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Loan Account Details</h3>
              <p className="text-muted">Complete overview of your loan account</p>
            </div>

            <div className="row">
              <div className="col-md-6">
                <div className="loan-detail-item">
                  <span className="detail-label">Loan Account No:</span>
                  <span className="detail-value">{accountDetails?.accountNo}</span>
                </div>
                <div className="loan-detail-item">
                  <span className="detail-label">Amount:</span>
                  <span className="detail-value">₹{loanDetails.loanAmount?.toLocaleString('en-IN')}</span>
                </div>
                <div className="loan-detail-item">
                  <span className="detail-label">Duration:</span>
                  <span className="detail-value">{loanDetails.loanTenure} months</span>
                </div>
                <div className="loan-detail-item">
                  <span className="detail-label">Status:</span>
                  <span className={`status-badge ${loanDetails.status.toLowerCase()}`}>
                    {loanDetails.status}
                  </span>
                </div>
              </div>
              <div className="col-md-6">
                <div className="loan-detail-item">
                  <span className="detail-label">Interest Rate:</span>
                  <span className="detail-value">{loanDetails.interestRate}%</span>
                </div>
                <div className="loan-detail-item">
                  <span className="detail-label">Total Installments:</span>
                  <span className="detail-value">{loanDetails.totalInstallments}</span>
                </div>
                <div className="loan-detail-item">
                  <span className="detail-label">Paid Installments:</span>
                  <span className="detail-value">{paidInstallments}</span>
                </div>
                <div className="loan-detail-item">
                  <span className="detail-label">Monthly Payment:</span>
                  <span className="detail-value">₹{loanDetails.installmentPerMonth?.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {loanDetails.status === "Approved" && (
          <div className="card shadow-lg border-0 rounded-4 banking-card mb-5">
            <div className="card-body px-4 px-md-5">
              <h4 className="text-center mb-4 text-primary-dark">
                <i className="bi bi-calendar-check me-2 text-gold"></i>
                Next Payment Due
              </h4>
              
              <div className="row text-center">
                <div className="col-md-3 mb-3">
                  <div className="payment-due-item">
                    <div className="due-label">Due Date</div>
                    <div className="due-value">{nextDueDate}</div>
                  </div>
                </div>
                <div className="col-md-3 mb-3">
                  <div className="payment-due-item">
                    <div className="due-label">Installment</div>
                    <div className="due-value">#{installmentNumber}</div>
                  </div>
                </div>
                <div className="col-md-3 mb-3">
                  <div className="payment-due-item">
                    <div className="due-label">Amount Due</div>
                    <div className="due-value">₹{loanDetails.installmentPerMonth?.toLocaleString('en-IN')}</div>
                  </div>
                </div>
                <div className="col-md-3 mb-3">
                  <div className="payment-due-item">
                    <div className="due-label">Balance</div>
                    <div className="due-value">₹{outstandingBalance?.toLocaleString('en-IN')}</div>
                  </div>
                </div>
              </div>

              <div className="text-center mt-4">
                <button
                  className="btn btn-primary banking-btn"
                  onClick={() =>
                    navigate(`/repayment/${loanId}`, {
                      state: { dueAmount, nextDueDate, outstandingBalance },
                    })
                  }
                >
                  <i className="bi bi-credit-card me-2"></i>Make Payment
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <h4 className="text-center mb-4 text-primary-dark">
              <i className="bi bi-clock-history me-2 text-gold"></i>
              Payment History
            </h4>

            {repayments.length > 0 ? (
              <div className="table-responsive">
                <table className="table table-hover mb-0 banking-table">
                  <thead className="bg-primary-gradient text-white">
                    <tr>
                      <th className="ps-4">Installment</th>
                      <th>Due Amount</th>
                      <th>Amount Paid</th>
                      <th>Due Date</th>
                      <th>Status</th>
                      <th>Penalty</th>
                      <th className="pe-4">Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {repayments.map((repayment) => (
                      <tr key={repayment.repayment_id} className="align-middle">
                        <td className="ps-4 fw-medium">#{repayment.installment_number}</td>
                        <td>₹{repayment.expected_amount?.toLocaleString('en-IN')}</td>
                        <td>₹{repayment.amount_paid?.toLocaleString('en-IN')}</td>
                        <td>{new Date(repayment.due_date).toLocaleDateString('en-IN')}</td>
                        <td>
                          <span className={`status-badge ${repayment.status.toLowerCase()}`}>
                            {repayment.status}
                          </span>
                        </td>
                        <td>
                          {repayment.penalty > 0 ? (
                            <span className="text-danger-dark">₹{repayment.penalty?.toLocaleString('en-IN')}</span>
                          ) : (
                            <span className="text-muted">None</span>
                          )}
                        </td>
                        <td className="pe-4">₹{repayment.outstanding_balance?.toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-4">
                <i className="bi bi-info-circle fs-4 text-muted"></i>
                <p className="mt-2">No payment history available</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ViewLoanDetails;
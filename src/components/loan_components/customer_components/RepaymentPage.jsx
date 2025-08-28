import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Layout from "../../layout_components/Layout";

const RepaymentPage = () => {
  const { loanId } = useParams();
  const [paymentAmount, setPaymentAmount] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const { dueAmount = 0, nextDueDate = "", outstandingBalance = 0 } = location.state || {};
  const [penalty, setPenalty] = useState(0);
  const [daysLate, setDaysLate] = useState(0);
  const navigate = useNavigate();

  // Helper function to parse DD/MM/YYYY format
  const parseDate = (dateString) => {
    if (!dateString) return null;
    const parts = dateString.split('/');
    if (parts.length !== 3) return null;
    return new Date(parts[2], parts[1] - 1, parts[0]);
  };

  // Format date as yyyy-MM-dd for backend
  const formatDateForBackend = (dateString) => {
    const date = parseDate(dateString);
    if (!date || isNaN(date.getTime())) return null;
    
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    
    return `${year}-${month}-${day}`;
  };

  // Format date for display
  const formatDateForDisplay = (dateString) => {
    const date = parseDate(dateString);
    if (!date || isNaN(date.getTime())) return "N/A";
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  useEffect(() => {
    const calculatePenalty = () => {
      const today = new Date();
      const dueDate = parseDate(nextDueDate);
      
      if (!dueDate || isNaN(dueDate.getTime())) {
        setDaysLate(0);
        setPenalty(0);
        return;
      }

      const timeDifference = today.getTime() - dueDate.getTime();
      const daysLate = Math.max(0, Math.floor(timeDifference / (1000 * 60 * 60 * 24)));
      setDaysLate(daysLate);
      
      if (daysLate > 5) {
        setPenalty((daysLate - 5) * 69);
      } else {
        setPenalty(0);
      }
    };

    calculatePenalty();
  }, [nextDueDate]);

  const handlePayment = async () => {
    if (!paymentAmount || paymentAmount <= 0) {
      setError("Please enter a valid payment amount");
      return;
    }

    const minPayment = (dueAmount + penalty) * 0.5;
    if (paymentAmount < minPayment) {
      setError(`Minimum payment required: ₹${Math.round(minPayment)} (50% of total due)`);
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    const status = paymentAmount >= dueAmount + penalty ? "Paid" : "Partial";
    const formattedDueDate = formatDateForBackend(nextDueDate);
    
    const paymentData = {
      loanId,
      dueDate: formattedDueDate, // Now properly formatted for backend
      expectedAmount: dueAmount,
      amountPaid: parseFloat(paymentAmount),
      paymentDate: new Date().toISOString().split("T")[0], // yyyy-MM-dd format
      createdAt: new Date().toISOString().split("T")[0],   // yyyy-MM-dd format
      status,
      penalty,
      outstandingBalance: outstandingBalance - parseFloat(paymentAmount) + penalty,
    };

    try {
      const response = await axios.post(
        "http://localhost:9192/api/loanRepayment/create",
        paymentData
      );
      if (response.status === 200) {
        setSuccess("Payment processed successfully! Redirecting...");
        setTimeout(() => {
          navigate(`/view-loan-details/${loanId}`);
        }, 1500);
      }
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message || "Payment failed. Please try again.");
      } else if (err.request) {
        setError("Network error. Please check your connection and try again.");
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
      console.error("Payment error:", err);
    } finally {
      setLoading(false);
    }
  };

  const formattedDueDate = formatDateForDisplay(nextDueDate);
  const totalDue = dueAmount + penalty;

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card mb-4">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-credit-card fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Loan Repayment</h3>
              <p className="text-muted">Make your loan payment securely</p>
            </div>

            <div className="row">
              <div className="col-md-6">
                <div className="repayment-detail-item">
                  <span className="detail-label">Loan ID:</span>
                  <span className="detail-value">{loanId || "N/A"}</span>
                </div>
                <div className="repayment-detail-item">
                  <span className="detail-label">Due Date:</span>
                  <span className="detail-value">{formattedDueDate}</span>
                </div>
                <div className="repayment-detail-item">
                  <span className="detail-label">Days Late:</span>
                  <span className={`detail-value ${daysLate > 5 ? 'text-danger-dark' : ''}`}>
                    {daysLate} {daysLate === 1 ? 'day' : 'days'}
                  </span>
                </div>
              </div>
              <div className="col-md-6">
                <div className="repayment-detail-item">
                  <span className="detail-label">Monthly Due:</span>
                  <span className="detail-value">₹{dueAmount?.toLocaleString('en-IN') || "0"}</span>
                </div>
                <div className="repayment-detail-item">
                  <span className="detail-label">Penalty:</span>
                  <span className="detail-value">₹{penalty?.toLocaleString('en-IN') || "0"}</span>
                </div>
                <div className="repayment-detail-item">
                  <span className="detail-label">Total Due:</span>
                  <span className="detail-value fw-bold">
                    ₹{totalDue?.toLocaleString('en-IN') || "0"}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <div className="mb-4">
                <label className="form-label text-primary-dark fw-medium">
                  Payment Amount (₹)
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-primary-light text-gold">
                    <i className="bi bi-cash"></i>
                  </span>
                  <input
                    type="number"
                    className="form-control banking-input"
                    placeholder="Enter payment amount"
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    min="1"
                    required
                  />
                </div>
                <div className="form-text">
                  Minimum payment: ₹{Math.round(totalDue * 0.5)?.toLocaleString('en-IN')}
                </div>
              </div>

              {error && (
                <div className="alert alert-danger banking-alert">
                  <i className="bi bi-exclamation-triangle-fill me-2"></i>
                  {error}
                </div>
              )}

              {success && (
                <div className="alert alert-success banking-alert">
                  <i className="bi bi-check-circle-fill me-2"></i>
                  {success}
                </div>
              )}

              <div className="d-grid mt-4">
                <button
                  className="btn btn-primary banking-btn"
                  onClick={handlePayment}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Processing...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-credit-card me-2"></i>
                      Submit Payment
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <h5 className="text-center mb-4 text-primary-dark">
              <i className="bi bi-info-circle me-2 text-gold"></i>
              Important Payment Information
            </h5>
            <ul className="list-group list-group-flush banking-info-list">
              <li className="list-group-item d-flex align-items-start">
                <i className="bi bi-exclamation-triangle-fill text-warning-dark me-3 mt-1"></i>
                <span>
                  Late payments (after 5 days) incur a penalty of ₹69 per day
                </span>
              </li>
              <li className="list-group-item d-flex align-items-start">
                <i className="bi bi-percent text-primary-dark me-3 mt-1"></i>
                <span>
                  Minimum payment required is 50% of the total due amount
                </span>
              </li>
              <li className="list-group-item d-flex align-items-start">
                <i className="bi bi-credit-card text-success-dark me-3 mt-1"></i>
                <span>
                  Full payments will be marked as "Paid", partial as "Partial"
                </span>
              </li>
              <li className="list-group-item d-flex align-items-start">
                <i className="bi bi-clock-history text-info-dark me-3 mt-1"></i>
                <span>
                  Payments update your loan status immediately upon success
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default RepaymentPage;
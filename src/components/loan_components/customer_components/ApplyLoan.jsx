import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/UserContext";
import Layout from "../../layout_components/Layout";

const ApplyLoan = () => {
  const [loanAmount, setLoanAmount] = useState("");
  const [loanTenure, setLoanTenure] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [responseMessage, setResponseMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleTenureChange = (e) => {
    const tenure = parseInt(e.target.value, 10);
    setLoanTenure(tenure);

    if (tenure < 12) {
      setInterestRate(9);
    } else if (tenure >= 12 && tenure <= 24) {
      setInterestRate(8);
    } else {
      setInterestRate(7);
    }
  };

  // Calculate simple interest EMI
  const calculateSimpleInterestEMI = () => {
    if (!loanAmount || !loanTenure || !interestRate) return null;
    
    const principal = parseFloat(loanAmount);
    const rate = parseFloat(interestRate) / 100;
    const time = parseFloat(loanTenure) / 12; // Convert months to years
    
    const totalInterest = principal * rate * time;
    const totalPayment = principal + totalInterest;
    const emi = totalPayment / parseFloat(loanTenure);
    
    return Math.round(emi);
  };

  const resetForm = () => {
    setLoanAmount("");
    setLoanTenure("");
    setInterestRate("");
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponseMessage("");

    const amount = Number(loanAmount);
    const tenure = Number(loanTenure);
    const rate = Number(interestRate);

    if (amount <= 0 || tenure <= 0 || rate <= 0) {
      setResponseMessage("Please enter valid details: values must be greater than zero.");
      setLoading(false);
      return;
    }

    const loanData = {
      loanAmount: amount,
      loanTenure: tenure,
      interestRate: rate,
      branchId: user.branchId,
      customerId: user.userId,
      status: "Pending",
      totalInstallments: tenure,
    };

    try {
      const response = await axios.post(
        `http://localhost:9192/api/loan/create/${user.branchId}`,
        loanData
      );
      if (response.status === 200) {
        setResponseMessage("Loan submitted successfully! Redirecting...");
        setTimeout(() => {
          navigate("/view-loans");
        }, 2000);
      }
    } catch (error) {
      console.error("Error submitting loan:", error);
      setResponseMessage(
        error.response?.data || "Loan submission failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const emi = calculateSimpleInterestEMI();

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-file-earmark-plus fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Loan Application</h3>
              <p className="text-muted">Complete your loan application in simple steps</p>
            </div>

            {responseMessage && (
              <div className={`alert text-center banking-alert ${
                responseMessage.includes("success") ? "alert-success" : "alert-danger"
              }`}>
                <i className={`bi ${
                  responseMessage.includes("success") 
                    ? "bi-check-circle-fill" 
                    : "bi-exclamation-triangle-fill"
                } me-2`}></i>
                {responseMessage}
              </div>
            )}

            <form onSubmit={onSubmitHandler}>
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">
                      Loan Amount (₹)
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-currency-rupee"></i>
                      </span>
                      <input
                        type="number"
                        className="form-control banking-input"
                        placeholder="Enter loan amount"
                        value={loanAmount}
                        onChange={(e) => setLoanAmount(e.target.value)}
                        required
                        min="1"
                      />
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">
                      Loan Tenure (months)
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-calendar-month"></i>
                      </span>
                      <input
                        type="number"
                        className="form-control banking-input"
                        placeholder="Enter loan tenure"
                        value={loanTenure}
                        onChange={handleTenureChange}
                        required
                        min="1"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6">
                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">
                      Interest Rate (% p.a.)
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-percent"></i>
                      </span>
                      <input
                        type="number"
                        className="form-control banking-input"
                        value={interestRate}
                        disabled
                      />
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">
                      Estimated EMI (Simple Interest)
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-calculator"></i>
                      </span>
                      <input
                        type="text"
                        className="form-control banking-input"
                        value={
                          emi 
                            ? `₹${emi.toLocaleString('en-IN')} per month` 
                            : "Enter amount and tenure"
                        }
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>

            

              <div className="d-grid mt-2">
                <button
                  type="submit"
                  className="btn btn-primary banking-btn"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-send-check me-2"></i>
                      Submit Application
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ApplyLoan;
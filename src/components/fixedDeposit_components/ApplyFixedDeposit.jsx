import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/UserContext";
import Layout from "../layout_components/Layout";

const ApplyFixedDeposit = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    depositAmount: "",
    interestRate: "",
    tenureMonths: "",
  });
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [maturityAmount, setMaturityAmount] = useState(null);

  // Interest rate tiers based on tenure
  const interestRates = {
    "3": 5.5,    // 3 months - 5.5%
    "6": 6.0,    // 6 months - 6.0%
    "12": 6.5,   // 12 months - 6.5%
    "24": 7.0,   // 24 months - 7.0%
    "36": 7.5,   // 36 months - 7.5%
    "60": 8.0,    // 60 months - 8.0%
    "120": 9.0   // 120 months - 8.5%
  };

  useEffect(() => {
    // When tenure changes, update the interest rate
    if (formData.tenureMonths) {
      const rate = interestRates[formData.tenureMonths] || 
                 (formData.tenureMonths < 3 ? 5.0 : // less than 3 months
                  formData.tenureMonths < 6 ? 5.5 : // 3-5 months
                  formData.tenureMonths < 12 ? 6.0 : // 6-11 months
                  formData.tenureMonths < 24 ? 6.5 : // 12-23 months
                  formData.tenureMonths < 36 ? 7.0 : // 24-35 months
                  formData.tenureMonths < 60 ? 7.5 :  // 36-59 months or more
                  formData.tenureMonths < 120 ? 8.0 : 9.0);
                  
      
      setFormData(prev => ({
        ...prev,
        interestRate: rate.toFixed(1) // Format to 1 decimal place
      }));
      
      // Clear maturity amount when tenure changes
      setMaturityAmount(null);
    } else {
      // Clear interest rate when no tenure is selected
      setFormData(prev => ({
        ...prev,
        interestRate: ""
      }));
    }
  }, [formData.tenureMonths]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
    
    // Clear any existing messages when form changes
    if (message) setMessage("");
    // Clear maturity amount when inputs change
    if (name !== "tenureMonths" && maturityAmount) {
      setMaturityAmount(null);
    }
  };

  const handleCalculateMaturity = () => {
    const { depositAmount, interestRate, tenureMonths } = formData;
    if (depositAmount && interestRate && tenureMonths) {
      const principal = parseFloat(depositAmount);
      const rate = parseFloat(interestRate) / 100;
      const timeInYears = parseFloat(tenureMonths) / 12.0;
      const maturity = principal * Math.pow(1 + rate, timeInYears);
      setMaturityAmount(maturity.toFixed(2));
      setMessage(""); // Clear any previous messages
    } else {
      setMessage("Please fill in all fields to calculate maturity amount.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `http://localhost:9192/api/fixedDeposits/create/${user.userId}`,
        formData
      );
      setMessage("Fixed Deposit Account Created Successfully!");
      setIsSubmitted(true);
      setTimeout(() => {
        navigate("/view-fixed-deposit");
      }, 3000);
    } catch (error) {
      setMessage(
        error.response?.data ||
          "An error occurred while creating the fixed deposit."
      );
    }
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-piggy-bank-fill fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Create Fixed Deposit</h3>
              <p className="text-muted">Secure your savings with fixed returns</p>
            </div>

            {message && (
              <div
                className={`alert banking-alert text-center ${
                  isSubmitted ? "alert-success" : "alert-danger"
                }`}
              >
                <i
                  className={`bi ${
                    isSubmitted ? "bi-check-circle-fill" : "bi-exclamation-triangle-fill"
                  } me-2`}
                ></i>
                {message}
              </div>
            )}

            {!isSubmitted && (
              <form onSubmit={handleSubmit}>
                {/* Deposit Amount */}
                <div className="mb-4">
                  <label className="form-label text-primary-dark fw-medium">
                    Deposit Amount (₹)
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bg-primary-light text-gold">
                      <i className="bi bi-cash-stack"></i>
                    </span>
                    <input
                      type="number"
                      name="depositAmount"
                      className="form-control banking-input"
                      placeholder="Enter deposit amount"
                      value={formData.depositAmount}
                      onChange={handleChange}
                      min="1"
                      required
                    />
                  </div>
                </div>

                {/* Tenure Months */}
                <div className="mb-4">
                  <label className="form-label text-primary-dark fw-medium">
                    Tenure (Months)
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bg-primary-light text-gold">
                      <i className="bi bi-calendar-month"></i>
                    </span>
                    <select
                      name="tenureMonths"
                      className="form-control banking-input"
                      value={formData.tenureMonths}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Tenure</option>
                      <option value="3">3 Months (5.5%)</option>
                      <option value="6">6 Months (6.0%)</option>
                      <option value="12">12 Months (6.5%)</option>
                      <option value="24">24 Months (7.0%)</option>
                      <option value="36">36 Months (7.5%)</option>
                      <option value="60">60 Months (8.0%)</option>
                      <option value="120">120 Months (9.0%)</option>
                    </select>
                  </div>
                </div>

                {/* Interest Rate (Display only) */}
                <div className="mb-4">
                  <label className="form-label text-primary-dark fw-medium">
                    Interest Rate (%)
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bg-primary-light text-gold">
                      <i className="bi bi-percent"></i>
                    </span>
                    <input
                      type="text"
                      name="interestRate"
                      className="form-control banking-input bg-light"
                      value={formData.interestRate || "Select tenure first"}
                      readOnly
                      tabIndex="-1" // Prevent keyboard focus
                    />
                  </div>
                </div>

                {/* Maturity Amount Display */}
                {maturityAmount && (
                  <div className="alert alert-success banking-alert text-center mb-4">
                    <i className="bi bi-graph-up-arrow me-2"></i>
                    Projected Maturity Amount: ₹{parseFloat(maturityAmount).toLocaleString('en-IN')}
                  </div>
                )}

                <div className="d-flex justify-content-between gap-3 mt-4">
                  <button
                    type="button"
                    className="btn btn-info banking-btn flex-grow-1"
                    onClick={handleCalculateMaturity}
                    disabled={!formData.depositAmount || !formData.tenureMonths}
                  >
                    <i className="bi bi-calculator-fill me-2"></i>
                    Calculate Maturity
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary banking-btn flex-grow-1"
                    disabled={!formData.depositAmount || !formData.tenureMonths || !formData.interestRate}
                  >
                    <i className="bi bi-save-fill me-2"></i>
                    Create Fixed Deposit
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ApplyFixedDeposit;
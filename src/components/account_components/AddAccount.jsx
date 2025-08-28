import React, { useState, useEffect } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import Layout from "../layout_components/Layout";
import { useAuth } from "../../context/UserContext";

const AddAccount = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [customerAge, setCustomerAge] = useState(null);
  const [formData, setFormData] = useState({
    accountNo: "",
    accountType: "",
    balance: "",
    interestRate: "",
    active: true,
  });

  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Calculate customer age from DOB passed from registration
  useEffect(() => {
    if (location.state?.customerData?.dateOfBirth) {
      const dob = new Date(location.state.customerData.dateOfBirth);
      const ageDiff = Date.now() - dob.getTime();
      const ageDate = new Date(ageDiff);
      const age = Math.abs(ageDate.getUTCFullYear() - 1970);
      setCustomerAge(age);
      
      // Set initial interest rate based on age
      const rate = age >= 60 ? 4 : 3;
      setFormData(prev => ({
        ...prev,
        interestRate: rate
      }));
    }
  }, [location.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevState) => {
      // When account type changes, set appropriate interest rate
      if (name === "accountType") {
        const rate = value === "Current" ? 0 : customerAge >= 60 ? 4 : 3;
        return {
          ...prevState,
          accountType: value,
          interestRate: rate,
        };
      }
      return {
        ...prevState,
        [name]: value,
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const finalFormData = { 
        ...formData, 
        branchId: user?.branchId,
        interestRate: parseFloat(formData.interestRate),
        balance: parseFloat(formData.balance)
      };

      const response = await axios.post(
        "http://localhost:9192/api/accounts/CreateAccount",
        finalFormData
      );
      
      const accountNo = response.data;
      setMessage(`Account created successfully! #${accountNo} `);
      setIsSubmitted(true);
    } catch (error) {
      console.error("Error creating account:", error);
      setMessage(
        error.response?.data?.message || "An error occurred while creating the account. Please try again."
      );
      setIsSubmitted(true);
    }
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="banking-card p-4 p-md-5 mx-auto" style={{ maxWidth: "600px" }}>
          <div className="text-center mb-4">
            <h2 className="bank-name mb-2">Create New Account</h2>
            <p className="text-muted">
              {location.state?.customerData 
                ? `Customer name: ${location.state.customerData.fullName}`
                : "Please register a customer first"}
            </p>
            {customerAge !== null && (
              <p className="text-muted">
                Customer age: {customerAge} {customerAge >= 60 && "(Senior Citizen)"}
              </p>
            )}
          </div>

          {/* {message && (
            <div className={`banking-alert ${
              message.includes("successfully") ? "alert-success" : "alert-danger"
            } mb-4`}>
              {message}
            </div>
          )} */}

          {!isSubmitted ? (
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="accountType" className="form-label fw-semibold">
                  Account Type <span className="text-danger">*</span>
                </label>
                <select
                  name="accountType"
                  id="accountType"
                  value={formData.accountType}
                  onChange={handleChange}
                  className="form-select banking-input"
                  required
                >
                  <option value="">Select Account Type</option>
                  <option value="Savings">Savings Account</option>
                  <option value="Current">Current Account</option>
                </select>
              </div>

              <div className="mb-4">
                <label htmlFor="balance" className="form-label fw-semibold">
                  Initial Deposit <span className="text-danger">*</span>
                </label>
                <div className="input-group">
                  <span className="input-group-text">₹</span>
                  <input
                    type="number"
                    name="balance"
                    id="balance"
                    min={formData.accountType === "Current" ? "5000" : "500"}
                    step="0.01"
                    value={formData.balance}
                    onChange={handleChange}
                    className="form-control banking-input"
                    required
                  />
                </div>
                <small className="text-muted">
                  Minimum ₹{formData.accountType === "Current" ? "5000" : "500"} required
                </small>
              </div>

              <div className="mb-4">
                <label htmlFor="interestRate" className="form-label fw-semibold">
                  Interest Rate
                </label>
                <div className="input-group">
                  <input
                    type="text"
                    name="interestRate"
                    id="interestRate"
                    value={`${formData.interestRate}%`}
                    className="form-control banking-input"
                    readOnly
                  />
                  <span className="input-group-text">
                    {formData.accountType === "Current" ? (
                      <i className="bi bi-lock text-muted"></i>
                    ) : (
                      <i className="bi bi-percent text-primary"></i>
                    )}
                  </span>
                </div>
                {formData.accountType !== "Current" && (
                  <small className={customerAge >= 60 ? "text-success" : "text-muted"}>
                    {customerAge >= 60
                      ? "Senior citizen rate applied (4%)"
                      : "Standard rate applied (3%)"}
                  </small>
                )}
              </div>

              <div className="d-grid gap-2 mt-4">
                <button
                  type="submit"
                  className="banking-btn btn-primary py-3 fw-semibold"
                >
                  <i className="bi bi-bank me-2"></i> Create Account
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center mt-4">
              <div className="mb-4">
                <i className="bi bi-check-circle-fill text-success" style={{ fontSize: "4rem" }}></i>
                <h3 className="mt-3">Account Created Successfully!</h3>
                <div className="alert alert-info text-start mt-3">
                  <div className="mt-2">{message.replace("Account created successfully! ", "")}</div>
                </div>
              </div>
              <button
                className="banking-btn btn-primary px-5 py-2"
                onClick={() => navigate("/")}
              >
                <i className="bi bi-house-door me-2"></i> Go Back to Dashboard
              </button>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AddAccount;
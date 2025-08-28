import axios from "axios";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../layout_components/Layout";

const Withdraw = () => {
  const { id } = useParams();
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleWithdraw = async () => {
    setLoading(true);
    setMessage("");

    try {
      const url = `http://localhost:9192/api/transactions/withdraw/${id}`;
      const response = await axios.put(url, { amount: parseInt(amount) });

      console.log(response.data);
      if (response.status === 200) {
        const transaction = response.data;
        setMessage({ 
          text: "Withdrawal Successful! Redirecting...", 
          type: "success" 
        });
        setTimeout(() => {
          navigate(`/transaction-details/${transaction.transactionId}`);
        }, 1500);
      }
    } catch (error) {
      console.error("Error during withdrawal:", error);
      let errorMsg = "An error occurred. Please try again.";
      
      if (error.response) {
        if (error.response.status === 400) {
          errorMsg = error.response.data;
        } else if (error.response.data && typeof error.response.data === 'string') {
          errorMsg = error.response.data;
        }
      }
      
      setMessage({ text: errorMsg, type: "danger" });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setAmount(e.target.value);
    if (message.text) setMessage({ text: "", type: "" });
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-4">
              <i className="bi bi-cash-coin fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Withdraw Funds</h3>
              <p className="text-muted">
                Enter the amount you'd like to withdraw from your account
              </p>
            </div>

            {message.text && (
              <div className={`alert banking-alert alert-${message.type} text-center`}>
                <i className={`bi ${message.type === 'success' 
                  ? 'bi-check-circle-fill' 
                  : 'bi-exclamation-triangle-fill'} me-2`}></i>
                {message.text}
              </div>
            )}

            <div className="d-flex flex-column align-items-center">
              <div className="mb-4 w-100" style={{ maxWidth: "400px" }}>
                <label htmlFor="amount" className="form-label fw-medium text-primary-dark">
                  Amount (₹)
                </label>
                <div className="input-group">
              
                  <input
                    id="amount"
                    name="amount"
                    value={amount}
                    onChange={handleChange}
                    type="number"
                    min="1"
                    placeholder="Enter amount to withdraw"
                    className="form-control banking-input"
                  />
                </div>
              </div>

              <button
                className="btn banking-btn mt-2"
                onClick={handleWithdraw}
                disabled={loading || !amount || parseInt(amount) <= 0}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Processing...
                  </>
                ) : (
                  <>
                    <i className="bi bi-cash-stack me-2"></i>
                    Withdraw Now
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Withdraw;

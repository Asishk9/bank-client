import axios from "axios";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../layout_components/Layout";

const MoneyTransfer = () => {
  const { id } = useParams();
  const [amount, setAmount] = useState("");
  const [accountNo, setAccountNo] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {

    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      const response = await axios.put(
        `http://localhost:9192/api/transactions/transfer/${id}`,
        {
          amount: parseInt(amount),
          accountNo: accountNo,
        }
      );
      console.log(response.data);

      if (response.status === 200) {
        const transaction = response.data;
        setMessage({ 
          text: "Transfer Successful! Redirecting...", 
          type: "success" 
        });
        setTimeout(() => {
          navigate(`/transaction-details/${transaction.transactionId}`);
        }, 1500);
      }
    } catch (error) {
      console.error("Error transferring money:", error);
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

  const handleAmountChange = (e) => {
    setAmount(e.target.value);
    if (message.text) setMessage({ text: "", type: "" });
  };

  const handleAccountIdChange = (e) => {
    setAccountNo(e.target.value);
    if (message.text) setMessage({ text: "", type: "" });
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-4">
              <i className="bi bi-send fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Money Transfer</h3>
              <p className="text-muted">
                Enter recipient's account number and transfer amount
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
                <label htmlFor="accountId" className="form-label fw-medium text-primary-dark">
                  Recipient Account Number
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-primary text-white">
                    <i className="bi bi-person-badge"></i>
                  </span>
                  <input
                    id="accountNo"
                    name="accountNo"
                    value={accountNo}
                    onChange={handleAccountIdChange}
                    type="text"
                    placeholder="Enter account number"
                    className="form-control banking-input"
                  />
                </div>
              </div>

              <div className="mb-4 w-100" style={{ maxWidth: "400px" }}>
                <label htmlFor="amount" className="form-label fw-medium text-primary-dark">
                  Amount (₹)
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-primary text-white">
                    <i className="bi bi-currency-rupee"></i>
                  </span>
                  <input
                    id="amount"
                    name="amount"
                    value={amount}
                    onChange={handleAmountChange}
                    type="number"
                    min="1"
                    placeholder="Enter amount"
                    className="form-control banking-input"
                  />
                </div>
              </div>

              <button
                className="btn banking-btn mt-2"
                onClick={handleSubmit}
                disabled={loading || !amount || !accountNo || parseInt(amount) <= 0}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Processing...
                  </>
                ) : (
                  <>
                    <i className="bi bi-send-check me-2"></i>
                    Transfer Money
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

export default MoneyTransfer;

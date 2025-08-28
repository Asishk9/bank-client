import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Layout from "../layout_components/Layout";

const TransactionDetails = () => {
  const { transactionId } = useParams();
  const [transaction, setTransaction] = useState(null);
  const [accountNumber, setAccountNumber] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ text: "", type: "" });

  useEffect(() => {
    const fetchTransactionDetails = async () => {
      try {
        setLoading(true);
        setMessage({ text: "", type: "" });

        const transactionResponse = await axios.get(
          `http://localhost:9192/api/transactions/${transactionId}`
        );

        if (transactionResponse.status === 200) {
          const transactionData = transactionResponse.data;
          setTransaction(transactionData);

          const accountResponse = await axios.get(
            `http://localhost:9192/api/accounts/${transactionData.accountId}`
          );

          if (accountResponse.status === 200) {
            setAccountNumber(accountResponse.data.accountNo);
          } else {
            setMessage({ text: "Account number not found", type: "warning" });
          }
        } else {
          setMessage({ text: "Transaction not found", type: "danger" });
        }
      } catch (error) {
        setMessage({
          text: error.response?.data?.message || "Error fetching transaction details",
          type: "danger"
        });
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactionDetails();
  }, [transactionId]);

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString('en-IN'),
      time: date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    };
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5 printable-area">
            <div className="text-center mb-4">
              <i className="bi bi-receipt-cutoff fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Transaction Receipt</h3>
            </div>

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3 text-muted">Loading transaction details...</p>
              </div>
            ) : message.text ? (
              <div className={`alert banking-alert alert-${message.type} text-center`}>
                <i className={`bi ${message.type === 'danger'
                  ? 'bi-exclamation-triangle-fill'
                  : 'bi-info-circle-fill'} me-2`}></i>
                {message.text}
              </div>
            ) : transaction ? (
              <>
                <div className="row mb-4">
                  <div className="col-md-6 mb-3 mb-md-0">
                    <div className="banking-detail-item p-3 rounded-3">
                      <h6 className="text-muted mb-2">Account Number</h6>
                      <p className="fw-bold fs-5 text-primary-dark">
                        {accountNumber || "N/A"}
                      </p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="banking-detail-item p-3 rounded-3">
                      <h6 className="text-muted mb-2">Transaction Type</h6>
                      <p className="fw-bold fs-5">
                        <span className={`badge rounded-pill transaction-type-${transaction.transactionType.toLowerCase()}`}>
                          {transaction.transactionType}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="row mb-4">
                  <div className="col-md-6 mb-3 mb-md-0">
                    <div className="banking-detail-item p-3 rounded-3">
                      <h6 className="text-muted mb-2">Amount</h6>
                      <p className={`fw-bold fs-4 ${transaction.transactionType === 'Debit' ? 'text-danger' : 'text-success'}`}>
                        {transaction.transactionType === 'Debit' ? '-' : '+'}
                        ₹{transaction.amount.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="banking-detail-item p-3 rounded-3">
                      <h6 className="text-muted mb-2">Final Balance</h6>
                      <p className="fw-bold fs-4 text-primary-dark">
                        ₹{transaction.finalBalance.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="row mb-4">
                  <div className="col-md-6 mb-3 mb-md-0">
                    <div className="banking-detail-item p-3 rounded-3">
                      <h6 className="text-muted mb-2">Date & Time</h6>
                      <p className="fw-bold text-primary-dark">
                        {formatDateTime(transaction.transactionTime).date}
                        <br />
                        {formatDateTime(transaction.transactionTime).time}
                      </p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="banking-detail-item p-3 rounded-3">
                      <h6 className="text-muted mb-2">Status</h6>
                      <p className="fw-bold">
                        <span className={`badge status-badge ${transaction.status.toLowerCase()}`}>
                          {transaction.status}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3 mb-md-0">
                    <div className="banking-detail-item p-3 rounded-3">
                      <h6 className="text-muted mb-2">Reference Number</h6>
                      <p className="fw-bold text-primary-dark">
                        {transaction.referenceNumber || "N/A"}
                      </p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="banking-detail-item p-3 rounded-3">
                      <h6 className="text-muted mb-2">Transaction Mode</h6>
                      <p className="fw-bold text-primary-dark">
                        {transaction.transactionMode}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="row mt-4">
                  <div className="col-12">
                    <div className="banking-detail-item p-3 rounded-3">
                      <h6 className="text-muted mb-2">Description</h6>
                      <p className="fw-bold text-primary-dark">
                        {transaction.description || "No description available"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="text-center mt-5">
                  <button
                    className="btn btn-primary banking-btn print-button"
                    onClick={handlePrint}
                  >
                    <i className="bi bi-printer-fill me-2"></i>
                    Print Receipt
                  </button>
                </div>
              </>
            ) : (
              <div className="alert banking-alert alert-info text-center">
                <i className="bi bi-info-circle-fill me-2"></i>
                No transaction details available
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TransactionDetails;

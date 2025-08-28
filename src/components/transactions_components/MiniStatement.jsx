import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Layout from "../layout_components/Layout";

const MiniStatement = () => {
  const { accountId } = useParams();
  const [transactions, setTransactions] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [accountInfo, setAccountInfo] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch account information
        const accountResponse = await axios.get(
          `http://localhost:9192/api/accounts/${accountId}`
        );
        setAccountInfo(accountResponse.data);

        // Fetch transactions
        const transactionsResponse = await axios.get(
          `http://localhost:9192/api/transactions/statement/${accountId}`
        );

        if (transactionsResponse.status === 204) {
          setMessage("No transactions found for this account.");
        } else if (transactionsResponse.status === 200) {
          const latestTransactions = transactionsResponse.data
            .sort((a, b) => new Date(b.transactionTime) - new Date(a.transactionTime))
            .slice(0, 10);
          setTransactions(latestTransactions);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setMessage("An error occurred while fetching the mini statement. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [accountId]);

  const handlePrint = () => {
    window.print();
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString('en-IN'),
      time: date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    };
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            {/* Printable Area - This content will be visible in print */}
            <div className="printable-content">
              <div className="text-center mb-5">
                <i className="bi bi-receipt fs-1 text-gold mb-3"></i>
                <h3 className="fw-bold text-primary-dark">Mini Statement</h3>
                {accountInfo && (
                  <p className="text-muted">
                    Account: {accountInfo.accountNo} ({accountInfo.accountType}) | 
                    As of: {new Date().toLocaleDateString('en-IN')}
                  </p>
                )}
              </div>

              {message && (
                <div className="alert banking-alert alert-danger text-center">
                  <i className="bi bi-exclamation-triangle-fill me-2"></i>
                  {message}
                </div>
              )}

              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="mt-3 text-muted">Loading transactions...</p>
                </div>
              ) : (
                <>
                  {transactions.length > 0 ? (
                    <div className="table-responsive">
                      <table className="table table-borderless banking-table">
                        <thead className="banking-table-header">
                          <tr>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Reference</th>
                            <th>Type</th>
                            <th className="text-end">Amount (₹)</th>
                            <th className="text-end">Balance (₹)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {transactions.map((transaction, index) => {
                            const { date, time } = formatDateTime(transaction.transactionTime);
                            return (
                              <tr key={index} className="banking-table-row">
                                <td>{date}</td>
                                <td>{time}</td>
                                <td>{transaction.referenceNumber || "N/A"}</td>
                                <td>
                                  <span className={`badge rounded-pill transaction-type-${transaction.transactionType.toLowerCase()}`}>
                                    {transaction.transactionType}
                                  </span>
                                </td>
                                <td className={`text-end fw-medium ${transaction.transactionType === 'Debit' ? 'text-danger' : 'text-success'}`}>
                                  {transaction.transactionType === 'Debit' ? '-' : '+'}
                                  {transaction.amount.toLocaleString('en-IN', { 
                                    minimumFractionDigits: 2, 
                                    maximumFractionDigits: 2 
                                  })}
                                </td>
                                <td className="text-end fw-medium">
                                  {transaction.finalBalance.toLocaleString('en-IN', { 
                                    minimumFractionDigits: 2, 
                                    maximumFractionDigits: 2 
                                  })}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    !message && (
                      <div className="alert banking-alert alert-info text-center">
                        <i className="bi bi-info-circle-fill me-2"></i>
                        No transactions available for this account.
                      </div>
                    )
                  )}
                </>
              )}
            </div>

            {/* Non-printable buttons and controls */}
            {transactions.length > 0 && (
              <div className="text-center mt-4 no-print">
                <button
                  className="btn btn-primary banking-btn"
                  onClick={handlePrint}
                >
                  <i className="bi bi-printer-fill me-2"></i>
                  Print Statement
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MiniStatement;
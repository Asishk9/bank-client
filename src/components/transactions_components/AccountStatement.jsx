import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Layout from "../layout_components/Layout";
 // Import the CSS file

const AccountStatement = () => {
  const { accountId } = useParams();
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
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
          const sortedTransactions = transactionsResponse.data.sort(
            (a, b) => new Date(b.transactionTime) - new Date(a.transactionTime)
          );
          setTransactions(sortedTransactions);
          setFilteredTransactions(sortedTransactions);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setMessage("An error occurred while fetching transactions. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [accountId]);

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchTerm(value);

    const filtered = transactions.filter(
      (transaction) =>
        transaction.transactionType.toLowerCase().includes(value) ||
        transaction.transactionMode.toLowerCase().includes(value) ||
        transaction.status.toLowerCase().includes(value) ||
        transaction.amount.toString().includes(value) ||
        transaction.referenceNumber?.toLowerCase().includes(value)
    );

    setFilteredTransactions(filtered);
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-file-text fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Account Statement</h3>
              {accountInfo && (
                <p className="text-muted">
                  Account: {accountInfo.accountNo} ({accountInfo.accountType})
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
                {/* Search Bar */}
                <div className="mb-4">
                  <div className="input-group">
                    <span className="input-group-text bg-primary-light text-gold">
                      <i className="bi bi-search"></i>
                    </span>
                    <input
                      type="text"
                      className="form-control banking-input"
                      placeholder="Search transactions by type, mode, status, amount or reference..."
                      value={searchTerm}
                      onChange={handleSearch}
                    />
                  </div>
                </div>

                {/* Transactions Table */}
                {filteredTransactions.length > 0 ? (
                  <div className="table-responsive">
                    <table className="table table-borderless banking-table">
                      <thead className="banking-table-header">
                        <tr>
                          <th>#</th>
                          <th>Reference</th>
                          <th>Date</th>
                          <th>Type</th>
                          <th className="text-end">Amount (₹)</th>
                          <th className="text-end">Balance (₹)</th>
                          <th>Mode</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredTransactions.map((transaction, index) => (
                          <tr key={transaction.transactionId} className="banking-table-row">
                            <td>{index + 1}</td>
                            <td>{transaction.referenceNumber || "N/A"}</td>
                            <td>{formatDateTime(transaction.transactionTime)}</td>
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
                            <td>
                              <span className="badge rounded-pill bg-info-light text-info-dark">
                                {transaction.transactionMode}
                              </span>
                            </td>
                            <td>
                              <span className={`badge rounded-pill ${transaction.status === 'SUCCESS' ? 'bg-success-light text-success-dark' : 'bg-warning-light text-warning-dark'}`}>
                                {transaction.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  !message && (
                    <div className="alert banking-alert alert-info text-center">
                      <i className="bi bi-info-circle-fill me-2"></i>
                      {searchTerm ? "No matching transactions found." : "No transactions available for this account."}
                    </div>
                  )
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AccountStatement;
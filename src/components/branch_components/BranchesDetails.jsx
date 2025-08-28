import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../layout_components/Layout";

function BranchDetails() {
  const { branchId } = useParams();
  const navigate = useNavigate();
  const [branch, setBranch] = useState(null);
  const [accounts, setAccounts] = useState(null);
  const [transactions, setTransactions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [accountsError, setAccountsError] = useState(null);
  const [transactionsError, setTransactionsError] = useState(null);

  const fetchBranchDetails = async () => {
    try {
      const response = await axios.get(
        `http://localhost:9192/api/branch/details/${branchId}`
      );
      setBranch(response.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data || "Failed to fetch branch details");
    }
  };

  const fetchAccounts = async () => {
    try {
      const response = await axios.get(
        `http://localhost:9192/api/accounts/branch/${branchId}`
      );
      setAccounts(response.data);
      setAccountsError(null);
    } catch (error) {
      setAccountsError(error.response?.data || "Failed to fetch accounts");
    }
  };

  const fetchTransactions = async () => {
    try {
      const response = await axios.get(
        `http://localhost:9192/api/transactions/branch/${branchId}`
      );
      setTransactions(response.data);
      setTransactionsError(null);
    } catch (error) {
      setTransactionsError(error.response?.data || "Failed to fetch transactions");
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await fetchBranchDetails();
      await fetchAccounts();
      await fetchTransactions();
      setLoading(false);
    };
    fetchData();
  }, [branchId]);

  const getAccountsSummary = () => {
    if (!accounts) return null;
    const lastMonthDate = new Date();
    lastMonthDate.setMonth(lastMonthDate.getMonth() - 1);

    const totalAccounts = accounts.length;
    const accountsByType = accounts.reduce((acc, account) => {
      acc[account.accountType] = (acc[account.accountType] || 0) + 1;
      return acc;
    }, {});

    const recentAccounts = accounts.filter(
      (account) => new Date(account.openedDate) >= lastMonthDate
    );
    const recentAccountsByType = recentAccounts.reduce((acc, account) => {
      acc[account.accountType] = (acc[account.accountType] || 0) + 1;
      return acc;
    }, {});

    return {
      totalAccounts,
      accountsByType,
      recentAccountsByType,
      recentAccountsTotal: recentAccounts.length,
    };
  };

  const calculateTransactionsSummary = (data, startDate = null) => {
    let filteredTransactions = data || [];
    if (startDate) {
      filteredTransactions = filteredTransactions.filter(
        (transaction) => new Date(transaction.transactionTime) >= startDate
      );
    }

    const totalTransactions = filteredTransactions.length;
    const totalCredit = filteredTransactions
      .filter((transaction) => transaction.transactionType === "Credit")
      .reduce((sum, transaction) => sum + transaction.amount, 0);

    const totalDebit = filteredTransactions
      .filter((transaction) => transaction.transactionType === "Debit")
      .reduce((sum, transaction) => sum + transaction.amount, 0);

    return {
      totalTransactions,
      totalCredit,
      totalDebit,
    };
  };

  const accountsSummary = accounts ? getAccountsSummary() : null;
  const transactionsSummary = transactions
    ? calculateTransactionsSummary(transactions)
    : { totalTransactions: 0, totalCredit: 0, totalDebit: 0 };
  const oneMonthAgo = new Date();
  oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
  const lastMonthTransactions = transactions
    ? calculateTransactionsSummary(transactions, oneMonthAgo)
    : { totalTransactions: 0, totalCredit: 0, totalDebit: 0 };

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-building-gear fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Branch Details</h3>
              <p className="text-muted">Comprehensive overview of branch performance</p>
            </div>

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : error ? (
              <div className="alert banking-alert alert-danger">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                {error}
              </div>
            ) : (
              branch && (
                <div>
                  {/* Branch Details Card */}
                  <div className="card shadow-sm border-0 rounded-4 mb-5 banking-card">
                    <div className="card-header bg-primary-gradient text-white rounded-top-4">
                      <h4 className="mb-0 d-flex align-items-center">
                        <i className="bi bi-building me-2"></i>
                        {branch.branchName}
                      </h4>
                    </div>
                    <div className="card-body">
                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <div className="d-flex align-items-center mb-2">
                            <i className="bi bi-qr-code fs-5 text-gold me-2"></i>
                            <span className="fw-medium text-primary-dark">Branch Code:</span>
                            <span className="ms-2">{branch.branchCode}</span>
                          </div>
                          <div className="d-flex align-items-center mb-2">
                            <i className="bi bi-geo-alt fs-5 text-gold me-2"></i>
                            <span className="fw-medium text-primary-dark">Address:</span>
                            <span className="ms-2">{branch.address}, {branch.cityName}, {branch.pincode}</span>
                          </div>
                        </div>
                        <div className="col-md-6 mb-3">
                          <div className="d-flex align-items-center mb-2">
                            <i className="bi bi-telephone fs-5 text-gold me-2"></i>
                            <span className="fw-medium text-primary-dark">Contact:</span>
                            <span className="ms-2">{branch.phone}</span>
                          </div>
                          <div className="d-flex align-items-center mb-2">
                            <i className="bi bi-person-badge fs-5 text-gold me-2"></i>
                            <span className="fw-medium text-primary-dark">Bank Manager:</span>
                            <span className="ms-2">{branch.bmName || "Unassigned"}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Performance Section */}
                  <div className="row">
                    {/* Accounts Summary */}
                    <div className="col-lg-6 mb-4">
                      <div className="card h-100 shadow-sm border-0 rounded-4 banking-card">
                        <div className="card-header bg-primary-gradient text-white rounded-top-4">
                          <h5 className="mb-0 d-flex align-items-center">
                            <i className="bi bi-people-fill me-2"></i>
                            Accounts Summary
                          </h5>
                        </div>
                        <div className="card-body">
                          {accountsError ? (
                            <div className="alert banking-alert alert-danger">
                              <i className="bi bi-exclamation-triangle-fill me-2"></i>
                              {accountsError}
                            </div>
                          ) : accountsSummary ? (
                            <div className="table-responsive">
                              <table className="table banking-table">
                                <thead>
                                  <tr>
                                    <th className="text-primary-dark">Account Type</th>
                                    <th className="text-primary-dark">All-Time</th>
                                    <th className="text-primary-dark">Last Month</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {['savings', 'current', 'fixed_deposit', 'loan'].map((type) => (
                                    <tr key={type} className="banking-table-row">
                                      <td className="text-capitalize">{type.replace('_', ' ')}</td>
                                      <td>{accountsSummary.accountsByType[type] || 0}</td>
                                      <td>{accountsSummary.recentAccountsByType[type] || 0}</td>
                                    </tr>
                                  ))}
                                  <tr className="fw-bold">
                                    <td>Total</td>
                                    <td>{accountsSummary.totalAccounts}</td>
                                    <td>{accountsSummary.recentAccountsTotal}</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          ) : (
                            <div className="text-center py-3">
                              <div className="spinner-border text-primary" role="status">
                                <span className="visually-hidden">Loading...</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Transactions Summary */}
                    <div className="col-lg-6 mb-4">
                      <div className="card h-100 shadow-sm border-0 rounded-4 banking-card">
                        <div className="card-header bg-primary-gradient text-white rounded-top-4">
                          <h5 className="mb-0 d-flex align-items-center">
                            <i className="bi bi-cash-stack me-2"></i>
                            Transactions Summary
                          </h5>
                        </div>
                        <div className="card-body">
                          {transactionsError ? (
                            <div className="alert banking-alert alert-danger">
                              <i className="bi bi-exclamation-triangle-fill me-2"></i>
                              {transactionsError}
                            </div>
                          ) : (
                            <div className="table-responsive">
                              <table className="table banking-table">
                                <thead>
                                  <tr>
                                    <th className="text-primary-dark">Transaction Type</th>
                                    <th className="text-primary-dark">All-Time</th>
                                    <th className="text-primary-dark">Last Month</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr className="banking-table-row">
                                    <td>Transactions Done</td>
                                    <td>{transactionsSummary.totalTransactions}</td>
                                    <td>{lastMonthTransactions.totalTransactions}</td>
                                  </tr>
                                  <tr className="banking-table-row">
                                    <td>Total Credit</td>
                                    <td>₹{transactionsSummary.totalCredit.toFixed(2)}</td>
                                    <td>₹{lastMonthTransactions.totalCredit.toFixed(2)}</td>
                                  </tr>
                                  <tr className="banking-table-row">
                                    <td>Total Debit</td>
                                    <td>₹{transactionsSummary.totalDebit.toFixed(2)}</td>
                                    <td>₹{lastMonthTransactions.totalDebit.toFixed(2)}</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default BranchDetails;
import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../layout_components/Layout";

const OverallPerformance = () => {
  const [accounts, setAccounts] = useState(null);
  const [transactions, setTransactions] = useState(null);
  const [branches, setBranches] = useState(null);
  const [accountsError, setAccountsError] = useState(null);
  const [transactionsError, setTransactionsError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [accountsRes, transactionsRes, branchesRes] = await Promise.all([
          axios.get(`http://localhost:9192/api/accounts`),
          axios.get(`http://localhost:9192/api/transactions`),
          axios.get(`http://localhost:9192/api/branch`)
        ]);
        
        if (accountsRes.status === 200) setAccounts(accountsRes.data);
        if (transactionsRes.status === 200) setTransactions(transactionsRes.data);
        if (branchesRes.status === 200) setBranches(branchesRes.data);
        
      } catch (error) {
        setAccountsError(error.response?.data || "Failed to fetch accounts");
        setTransactionsError(error.response?.data || "Failed to fetch transactions");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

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
              <i className="bi bi-graph-up fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Overall Performance</h3>
              <p className="text-muted">Comprehensive view of bank operations</p>
            </div>

            {/* Summary Cards Section */}
            <div className="row mb-4">
              <div className="col-md-4 mb-3">
                <div className="card h-100 border-0 rounded-4 banking-card shadow-sm">
                  <div className="card-body text-center">
                    <i className="bi bi-bank fs-1 text-primary mb-3"></i>
                    <h5 className="text-primary-dark">Total Branches</h5>
                    { loading ? (
                      <div className="spinner-border spinner-border-sm text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    ) : (
                      <h3 className="fw-bold text-primary">{branches?.length || 0}</h3>
                    )}
                  </div>
                </div>
              </div>

              <div className="col-md-4 mb-3">
                <div className="card h-100 border-0 rounded-4 banking-card shadow-sm">
                  <div className="card-body text-center">
                    <i className="bi bi-people-fill fs-1 text-primary mb-3"></i>
                    <h5 className="text-primary-dark">Total Accounts</h5>
                    {accountsError ? (
                      <div className="alert banking-alert alert-danger py-1 px-2">
                        <i className="bi bi-exclamation-triangle-fill me-1"></i>
                        Error
                      </div>
                    ) : loading ? (
                      <div className="spinner-border spinner-border-sm text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    ) : (
                      <h3 className="fw-bold text-primary">{accountsSummary?.totalAccounts || 0}</h3>
                    )}
                  </div>
                </div>
              </div>

              <div className="col-md-4 mb-3">
                <div className="card h-100 border-0 rounded-4 banking-card shadow-sm">
                  <div className="card-body text-center">
                    <i className="bi bi-cash-stack fs-1 text-primary mb-3"></i>
                    <h5 className="text-primary-dark">Total Transactions</h5>
                    {transactionsError ? (
                      <div className="alert banking-alert alert-danger py-1 px-2">
                        <i className="bi bi-exclamation-triangle-fill me-1"></i>
                        Error
                      </div>
                    ) : loading ? (
                      <div className="spinner-border spinner-border-sm text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    ) : (
                      <h3 className="fw-bold text-primary">{transactionsSummary.totalTransactions}</h3>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Accounts Section */}
            <div className="card shadow-sm border-0 rounded-4 mb-5 banking-card">
              <div className="card-header bg-primary-gradient text-white rounded-top-4">
                <h4 className="mb-0 d-flex align-items-center">
                  <i className="bi bi-people-fill me-2"></i>
                  Accounts Summary
                </h4>
              </div>
              <div className="card-body">
                {accountsError ? (
                  <div className="alert banking-alert alert-danger">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    {accountsError}
                  </div>
                ) : loading ? (
                  <div className="text-center py-3">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                ) : accountsSummary ? (
                  <div>
                    <div className="mb-4">
                      <h5 className="text-primary-dark">Total Accounts: {accountsSummary.totalAccounts}</h5>
                      <h6 className="text-muted">Recent Accounts (Last 30 days): {accountsSummary.recentAccountsTotal}</h6>
                    </div>

                    <div className="row">
                      <div className="col-md-6">
                        <h6 className="text-primary-dark mb-3">All Accounts</h6>
                        <div className="table-responsive">
                          <table className="table banking-table">
                            <thead>
                              <tr>
                                <th className="text-primary-dark">Account Type</th>
                                <th className="text-primary-dark">Count</th>
                              </tr>
                            </thead>
                            <tbody>
                              {['savings', 'current', 'fixed_deposit', 'loan'].map((type) => (
                                <tr key={type} className="banking-table-row">
                                  <td className="text-capitalize">{type.replace('_', ' ')}</td>
                                  <td>{accountsSummary.accountsByType[type] || 0}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      <div className="col-md-6">
                        <h6 className="text-primary-dark mb-3">Recent Accounts</h6>
                        <div className="table-responsive">
                          <table className="table banking-table">
                            <thead>
                              <tr>
                                <th className="text-primary-dark">Account Type</th>
                                <th className="text-primary-dark">Count</th>
                              </tr>
                            </thead>
                            <tbody>
                              {['savings', 'current', 'fixed_deposit', 'loan'].map((type) => (
                                <tr key={type} className="banking-table-row">
                                  <td className="text-capitalize">{type.replace('_', ' ')}</td>
                                  <td>{accountsSummary.recentAccountsByType[type] || 0}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>

            {/* Transactions Section */}
            <div className="card shadow-sm border-0 rounded-4 banking-card">
              <div className="card-header bg-primary-gradient text-white rounded-top-4">
                <h4 className="mb-0 d-flex align-items-center">
                  <i className="bi bi-cash-stack me-2"></i>
                  Transactions Summary
                </h4>
              </div>
              <div className="card-body">
                {transactionsError ? (
                  <div className="alert banking-alert alert-danger">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    {transactionsError}
                  </div>
                ) : loading ? (
                  <div className="text-center py-3">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="mb-4">
                      <h5 className="text-primary-dark">Total Transactions: {transactionsSummary.totalTransactions}</h5>
                      <h6 className="text-muted">Recent Transactions (Last 30 days): {lastMonthTransactions.totalTransactions}</h6>
                    </div>

                    <div className="row">
                      <div className="col-md-6">
                        <h6 className="text-primary-dark mb-3">All Transactions</h6>
                        <div className="table-responsive">
                          <table className="table banking-table">
                            <thead>
                              <tr>
                                <th className="text-primary-dark">Type</th>
                                <th className="text-primary-dark">Amount (₹)</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="banking-table-row">
                                <td>Credit</td>
                                <td>{transactionsSummary.totalCredit.toFixed(2)}</td>
                              </tr>
                              <tr className="banking-table-row">
                                <td>Debit</td>
                                <td>{transactionsSummary.totalDebit.toFixed(2)}</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>

                      <div className="col-md-6">
                        <h6 className="text-primary-dark mb-3">Recent Transactions</h6>
                        <div className="table-responsive">
                          <table className="table banking-table">
                            <thead>
                              <tr>
                                <th className="text-primary-dark">Type</th>
                                <th className="text-primary-dark">Amount (₹)</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="banking-table-row">
                                <td>Credit</td>
                                <td>{lastMonthTransactions.totalCredit.toFixed(2)}</td>
                              </tr>
                              <tr className="banking-table-row">
                                <td>Debit</td>
                                <td>{lastMonthTransactions.totalDebit.toFixed(2)}</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default OverallPerformance;

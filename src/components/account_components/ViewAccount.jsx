import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/UserContext";
import Layout from "../layout_components/Layout";

const ViewAccount = () => {
  const { user } = useAuth();
  const [accounts, setAccounts] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        setLoading(true);
        if (user?.userId) {
          const response = await axios.get(
            `http://localhost:9192/api/accounts/customer/${user.userId}`
          );
          setAccounts(response.data);
        } else {
          setMessage("User not logged in. Please log in to view accounts.");
        }
      } catch (error) {
        setMessage("An error occurred while fetching accounts. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchAccounts();
  }, [user?.userId]);

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-bank fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Your Accounts</h3>
              <p className="text-muted">Manage your banking accounts</p>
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
                <p className="mt-3 text-muted">Loading your accounts...</p>
              </div>
            ) : (
              <>
                <div className="table-responsive">
                  <table className="table table-borderless banking-table">
                    <thead className="banking-table-header">
                      <tr>
                        <th className="text-center">#</th>
                        <th>Account No</th>
                        <th>Type</th>
                        <th className="text-end">Balance (₹)</th>
                        <th className="text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {accounts.length > 0 ? (
                        accounts.map((account, index) => (
                          <tr key={account.account_id} className="banking-table-row">
                            <td className="text-center">{index + 1}</td>
                            <td>{account.accountNo}</td>
                            <td>
                              <span className={`badge rounded-pill account-type-badge ${account.accountType.toLowerCase()}`}>
                                {account.accountType}
                              </span>
                            </td>
                            <td className="text-end fw-medium">
                              {account.balance.toLocaleString('en-IN', { 
                                minimumFractionDigits: 2, 
                                maximumFractionDigits: 2 
                              })}
                            </td>
                            <td>
                              <div className="d-flex flex-wrap justify-content-center gap-2">
                                <Link
                                  to={`/mini-statement/${account.accountId}`}
                                  className="btn btn-sm banking-btn-outline-info"
                                >
                                  <i className="bi bi-receipt me-1"></i> Mini Stmt
                                </Link>
                                <Link
                                  to={`/account-statement/${account.accountId}`}
                                  className="btn btn-sm banking-btn-outline"
                                >
                                  <i className="bi bi-file-text me-1"></i> Statement
                                </Link>
                                <Link
                                  to={`/withdraw/${account.accountId}`}
                                  className="btn btn-sm banking-btn-outline-warning"
                                >
                                  <i className="bi bi-cash-stack me-1"></i> Withdraw
                                </Link>
                                <Link
                                  to={`/deposit/${account.accountId}`}
                                  className="btn btn-sm banking-btn-outline-success"
                                >
                                  <i className="bi bi-coin me-1"></i> Deposit
                                </Link>
                                <Link
                                  to={`/transfer-money/${account.accountId}`}
                                  className="btn btn-sm banking-btn-outline-primary"
                                >
                                  <i className="bi bi-arrow-left-right me-1"></i> Transfer
                                </Link>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="text-center py-4 no-accounts-message">
                            <i className="bi bi-bank text-muted fs-1"></i>
                            <p className="text-muted mt-2">No accounts found</p>
                            <Link to="/open-account" className="btn btn-primary banking-btn mt-2">
                              <i className="bi bi-plus-circle me-1"></i> Open New Account
                            </Link>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Conditional Button Based on Account Type */}
                {accounts.length === 1 && (
                  <div className="text-center mt-4">
                    {accounts[0].accountType.toLowerCase() === "savings" && (
                      <Link to="/open-current-account" className="btn btn-primary banking-btn">
                        <i className="bi bi-bank2 me-1"></i> Open Current Account
                      </Link>
                    )}
                    {accounts[0].accountType.toLowerCase() === "current" && (
                      <Link to="/open-savings-account" className="btn btn-success banking-btn">
                        <i className="bi bi-piggy-bank me-1"></i> Open Savings Account
                      </Link>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ViewAccount;
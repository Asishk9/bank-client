import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/UserContext";
import Layout from "../layout_components/Layout";

const ViewBranchAccounts = () => {
  const { user } = useAuth();
  const [accounts, setAccounts] = useState([]);
  const [filteredAccounts, setFilteredAccounts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `http://localhost:9192/api/accounts/branch/${user.branchId}`
        );
        const savingsAndCurrentAccounts = response.data.filter(
          (account) =>
            account.accountType.toLowerCase() === "savings" ||
            account.accountType.toLowerCase() === "current"
        );
        const sortedAccounts = savingsAndCurrentAccounts.sort(
          (a, b) => b.accountId - a.accountId
        );
        setAccounts(sortedAccounts);
        setFilteredAccounts(sortedAccounts);
      } catch (error) {
        setMessage(error.response?.data || "Error fetching accounts");
      } finally {
        setLoading(false);
      }
    };

    fetchAccounts();
  }, [user.branchId]);

  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    const filtered = accounts.filter(
      (account) =>
        account.accountNo.toLowerCase().includes(query) ||
        account.accountType.toLowerCase().includes(query)
    );
    setFilteredAccounts(filtered);
  };

  const handleClose = async (accountId) => {
    const confirmClose = window.confirm(
      "Are you sure you want to close this account?"
    );
    if (!confirmClose) return;

    try {
      setLoading(true);
      await axios.put(`http://localhost:9192/api/accounts/close/${accountId}`, {
        active: false,
      });

      setMessage("Account closed successfully!");
      setAccounts((prevAccounts) =>
        prevAccounts.map((account) =>
          account.accountId === accountId
            ? { ...account, active: false }
            : account
        )
      );
      setFilteredAccounts((prev) =>
        prev.map((account) =>
          account.accountId === accountId
            ? { ...account, active: false }
            : account
        )
      );
    } catch (error) {
      setMessage(error.response?.data || "Error closing account");
    } finally {
      setLoading(false);
    }
  };

  const handleView = (account) => {
    navigate(`/account-details/${account.accountId}`);
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-bank fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Branch Accounts</h3>
              <p className="text-muted">Manage savings and current accounts</p>
            </div>

            {message && (
              <div className={`alert banking-alert ${message.includes("successfully") ? 'alert-success' : 'alert-danger'}`}>
                <i className={`bi ${message.includes("successfully") ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'} me-2`}></i>
                {message}
              </div>
            )}

            <div className="mb-4">
              <div className="input-group">
                <span className="input-group-text bg-primary-light text-gold">
                  <i className="bi bi-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control banking-input"
                  placeholder="Search by account number or type"
                  value={searchQuery}
                  onChange={handleSearch}
                />
              </div>
            </div>

            <div className="table-responsive">
              <table className="table banking-table">
                <thead>
                  <tr>
                    <th scope="col" className="text-primary-dark">#</th>
                    <th scope="col" className="text-primary-dark">Account No</th>
                    <th scope="col" className="text-primary-dark">Type</th>
                    <th scope="col" className="text-primary-dark">Balance</th>
                    <th scope="col" className="text-primary-dark">Status</th>
                    <th scope="col" className="text-primary-dark">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="6" className="text-center py-4">
                        <div className="spinner-border text-primary" role="status">
                          <span className="visually-hidden">Loading...</span>
                        </div>
                      </td>
                    </tr>
                  ) : filteredAccounts.length > 0 ? (
                    filteredAccounts.map((account, index) => (
                      <tr key={account.accountId} className="banking-table-row">
                        <td className="text-primary-dark">{index + 1}</td>
                        <td>{account.accountNo}</td>
                        <td className="text-capitalize">{account.accountType}</td>
                        <td>₹{account.balance.toFixed(2)}</td>
                        <td>
                          <span className={`badge ${account.active ? 'bg-success-light text-success-dark' : 'bg-danger-light text-danger-dark'} px-3 py-2`}>
                            {account.active ? "Active" : "Closed"}
                          </span>
                        </td>
                        <td>
                          <div className="d-flex gap-2">
                            <button
                              className={`btn btn-sm banking-btn-outline ${!account.active && 'disabled'}`}
                              onClick={() => handleView(account)}
                              disabled={!account.active || loading}
                            >
                              <i className="bi bi-eye-fill me-1"></i> View
                            </button>
                            <button
                              className={`btn btn-sm ${account.active ? 'banking-btn-outline-danger' : 'banking-btn-outline-secondary'} ${!account.active && 'disabled'}`}
                              onClick={() => handleClose(account.accountId)}
                              disabled={!account.active || loading}
                            >
                              <i className="bi bi-x-circle-fill me-1"></i> Close
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center py-4">
                        {searchQuery ? "No matching accounts found" : "No accounts available"}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ViewBranchAccounts;
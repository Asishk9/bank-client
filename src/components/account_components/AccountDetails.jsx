import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Layout from "../layout_components/Layout";
import { useAuth } from "../../context/UserContext";

function AccountDetails() {
  const { accountId } = useParams();
  const [account, setAccount] = useState(null);
  const [customerDetails, setCustomerDetails] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const accountResponse = await axios.get(
          `http://localhost:9192/api/accounts/${accountId}`
        );
        setAccount(accountResponse.data);

        const customerResponse = await axios.get(
          `http://localhost:9192/api/accounts/customerDetails/${accountResponse.data.customerId}`
        );
        setCustomerDetails(customerResponse.data);
      } catch (err) {
        setMessage(err.response?.data || "Error fetching account details");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [accountId]);

  if (loading) {
    return (
      <Layout>
        <div className="container py-5 text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </Layout>
    );
  }

  if (message) {
    return (
      <Layout>
        <div className="container py-5">
          <div className={`alert banking-alert alert-danger`}>
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            {message}
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card mb-5">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-file-earmark-text-fill fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Account and Customer Details</h3>
              <p className="text-muted">Detailed view of account information</p>
            </div>

            {/* Account Details Section */}
            <div className="card shadow-sm border-0 rounded-4 mb-4">
              <div className="card-header bg-dark text-white fw-bold rounded-top-4">
                <i className="bi bi-credit-card-fill me-2"></i>
                Account Information
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-6">
                    <div className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-primary-dark fw-medium">Account No:</span>
                      <span>{account.accountNo}</span>
                    </div>
                    <div className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-primary-dark fw-medium">Account Type:</span>
                      <span className="text-capitalize">{account.accountType}</span>
                    </div>
                    <div className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-primary-dark fw-medium">Status:</span>
                      <span className={`badge ${account.active ? 'bg-success-light text-success-dark' : 'bg-danger-light text-danger-dark'} px-3`}>
                        {account.active ? "Active" : "Closed"}
                      </span>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-primary-dark fw-medium">Balance:</span>
                      <span>₹{account.balance.toFixed(2)}</span>
                    </div>
                    <div className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-primary-dark fw-medium">Interest Rate:</span>
                      <span>{account.interestRate}%</span>
                    </div>
                    <div className="d-flex justify-content-between py-2">
                      <span className="text-primary-dark fw-medium">Opening Date:</span>
                      <span>{new Date(account.openedDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Customer Details Section */}
            <div className="card shadow-sm border-0 rounded-4">
              <div className="card-header bg-dark text-white fw-bold rounded-top-4">
                <i className="bi bi-person-badge-fill me-2"></i>
                Customer Information
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-6">
                    <div className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-primary-dark fw-medium">Full Name:</span>
                      <span>{customerDetails.fullName}</span>
                    </div>
                    <div className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-primary-dark fw-medium">Email:</span>
                      <span>{customerDetails.email}</span>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-primary-dark fw-medium">Phone:</span>
                      <span>{customerDetails.phone}</span>
                    </div>
                    <div className="d-flex justify-content-between py-2">
                      <span className="text-primary-dark fw-medium">Address:</span>
                      <span className="text-end">{customerDetails.address}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default AccountDetails;
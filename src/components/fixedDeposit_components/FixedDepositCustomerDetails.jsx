import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Layout from "../layout_components/Layout";
import { useAuth } from "../../context/UserContext";

function FixedDepositCustomerDetails() {
  const { id } = useParams();
  const [fixedDeposit, setFixedDeposit] = useState(null);
  const [customerDetails, setCustomerDetails] = useState(null);
  const [accountNo, setAccountNo] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const fdResponse = await axios.get(
          `http://localhost:9192/api/fixedDeposits/${id}`
        );

        const accountResponse = await axios.get(
          `http://localhost:9192/api/accounts/${fdResponse.data.accountId}`
        );
        const accountData = accountResponse.data;

        const customerResponse = await axios.get(
          `http://localhost:9192/api/accounts/customerDetails/${accountData.customerId}`
        );

        setFixedDeposit(fdResponse.data);
        setAccountNo(accountData.accountNo);
        setCustomerDetails(customerResponse.data);
      } catch (err) {
        setMessage(err.response?.data || "Error fetching fixed deposit details");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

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
              <i className="bi bi-safe2-fill fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Fixed Deposit and Customer Details</h3>
              <p className="text-muted">Detailed view of fixed deposit information</p>
            </div>

            {/* Fixed Deposit Details Section */}
            <div className="card shadow-sm border-0 rounded-4 mb-4">
              <div className="card-header bg-dark text-white fw-bold rounded-top-4">
                <i className="bi bi-piggy-bank-fill me-2"></i>
                Fixed Deposit Information
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-6">
                    <div className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-primary-dark fw-medium">Account No:</span>
                      <span>{accountNo}</span>
                    </div>
                    <div className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-primary-dark fw-medium">Deposit Amount:</span>
                      <span>₹{fixedDeposit.depositAmount.toFixed(2)}</span>
                    </div>
                    <div className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-primary-dark fw-medium">Tenure:</span>
                      <span>{fixedDeposit.tenureMonths} months</span>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-primary-dark fw-medium">Interest Rate:</span>
                      <span>{fixedDeposit.interestRate}%</span>
                    </div>
                    <div className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-primary-dark fw-medium">Maturity Amount:</span>
                      <span>₹{fixedDeposit.maturityAmount.toFixed(2)}</span>
                    </div>
                    <div className="d-flex justify-content-between py-2">
                      <span className="text-primary-dark fw-medium">Maturity Date:</span>
                      <span>
                        {new Date(fixedDeposit.maturityDate).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </span>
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

export default FixedDepositCustomerDetails;
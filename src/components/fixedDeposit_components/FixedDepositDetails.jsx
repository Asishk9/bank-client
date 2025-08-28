import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../layout_components/Layout";

const FixedDepositDetails = () => {
  const { id } = useParams();
  const [deposit, setDeposit] = useState(null);
  const [accountNo, setAccountNo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFixedDepositDetails = async () => {
      try {
        setLoading(true);
        const fixedDepositResponse = await axios.get(
          `http://localhost:9192/api/fixedDeposits/${id}`
        );
        const fixedDepositData = fixedDepositResponse.data;

        const accountResponse = await axios.get(
          `http://localhost:9192/api/accounts/${fixedDepositData.accountId}`
        );
        const accountData = accountResponse.data;

        setDeposit(fixedDepositData);
        setAccountNo(accountData.accountNo);
      } catch (err) {
        setError("Failed to load fixed deposit details. Please try again.");
        console.error("Error fetching Fixed Deposit or Account details:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFixedDepositDetails();
  }, [id]);

  if (loading) {
    return (
      <Layout>
        <div className="container py-5">
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted">Loading fixed deposit details...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="container py-5">
          <div className="alert alert-danger banking-alert text-center">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            {error}
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-piggy-bank-fill fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Fixed Deposit Details</h3>
              <p className="text-muted">View your fixed deposit account information</p>
            </div>

            <div className="row">
              <div className="col-md-6">
                <div className="repayment-detail-item">
                  <span className="detail-label">Account Number:</span>
                  <span className="detail-value">{accountNo}</span>
                </div>
                <div className="repayment-detail-item">
                  <span className="detail-label">Deposit Amount:</span>
                  <span className="detail-value">₹{deposit.depositAmount?.toLocaleString('en-IN')}</span>
                </div>
                <div className="repayment-detail-item">
                  <span className="detail-label">Interest Rate:</span>
                  <span className="detail-value">{deposit.interestRate}%</span>
                </div>
              </div>
              <div className="col-md-6">
                <div className="repayment-detail-item">
                  <span className="detail-label">Tenure:</span>
                  <span className="detail-value">{deposit.tenureMonths} months</span>
                </div>
                <div className="repayment-detail-item">
                  <span className="detail-label">Maturity Date:</span>
                  <span className="detail-value">{new Date(deposit.maturityDate).toLocaleDateString('en-IN', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                  </span>
                </div>
                <div className="repayment-detail-item">
                  <span className="detail-label">Maturity Amount:</span>
                  <span className="detail-value fw-bold">₹{deposit.maturityAmount?.toLocaleString('en-IN')}</span>
                </div>
                <div className="repayment-detail-item">
                  <span className="detail-label">Status:</span>
                  <span className={`detail-value ${deposit.status === 'ACTIVE' ? 'text-success-dark' : 'text-danger-dark'}`}>
                    {deposit.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-top">
              <div className="d-flex justify-content-between">
                <button
                  className="btn btn-outline-primary banking-btn-outline"
                  onClick={() => navigate(-1)}
                >
                  <i className="bi bi-arrow-left me-2"></i>
                  Back to List
                </button>
                {deposit.status === 'ACTIVE' && (
                  <button className="btn btn-primary banking-btn">
                    <i className="bi bi-printer me-2"></i>
                    Print Details
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default FixedDepositDetails;
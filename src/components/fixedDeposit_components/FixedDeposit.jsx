import React from "react";
import { Link } from "react-router-dom";
import Layout from "../layout_components/Layout";

const FixedDeposit = () => {
  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-piggy-bank fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Fixed Deposit Services</h3>
              <p className="text-muted">Grow your savings with our fixed deposit options</p>
            </div>

            <div className="row justify-content-center g-4">
              {/* View Fixed Deposits Card */}
              <div className="col-md-6 col-lg-5">
                <div className="card shadow-sm border-0 rounded-4 h-100 banking-service-card bg-primary-light">
                  <div className="card-body p-4 d-flex flex-column text-center">
                    <div className="icon-container bg-primary-light mb-3">
                      <i className="bi bi-eye-fill fs-4 text-primary-dark"></i>
                    </div>
                    <h5 className="card-title fw-semibold text-primary-dark mb-3">
                      View Fixed Deposits
                    </h5>
                    <p className="card-text text-muted mb-4">
                      Check details, maturity dates, and returns of your existing fixed deposits
                    </p>
                    <div className="mt-auto">
                      <Link
                        to="/view-fixed-deposit"
                        className="btn btn-primary banking-btn w-100"
                      >
                        <i className="bi bi-eye-fill me-2"></i>
                        View FDs
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Apply for a Fixed Deposit Card */}
              <div className="col-md-6 col-lg-5">
                <div className="card shadow-sm border-0 rounded-4 h-100 banking-service-card bg-success-light">
                  <div className="card-body p-4 d-flex flex-column text-center">
                    <div className="icon-container bg-success-light mb-3">
                      <i className="bi bi-plus-circle-fill fs-4 text-success-dark"></i>
                    </div>
                    <h5 className="card-title fw-semibold text-success-dark mb-3">
                      Open New Fixed Deposit
                    </h5>
                    <p className="card-text text-muted mb-4">
                      Start a new fixed deposit with competitive interest rates
                    </p>
                    <div className="mt-auto">
                      <Link
                        to="/apply-fixed-deposit"
                        className="btn btn-success banking-btn w-100"
                      >
                        <i className="bi bi-plus-circle-fill me-2"></i>
                        Apply FD
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Information Section */}
            <div className="mt-5 pt-4 border-top">
              <h5 className="text-center mb-4 text-primary-dark">
                <i className="bi bi-info-circle me-2 text-gold"></i>
                About Fixed Deposits
              </h5>
              <ul className="list-group list-group-flush banking-info-list">
                <li className="list-group-item d-flex align-items-start">
                  <i className="bi bi-check-circle-fill text-success-dark me-3 mt-1"></i>
                  <span>
                    Guaranteed returns with fixed interest rates
                  </span>
                </li>
                <li className="list-group-item d-flex align-items-start">
                  <i className="bi bi-coin text-gold me-3 mt-1"></i>
                  <span>
                    Flexible tenure options from 7 days to 10 years
                  </span>
                </li>
                <li className="list-group-item d-flex align-items-start">
                  <i className="bi bi-shield-lock text-primary-dark me-3 mt-1"></i>
                  <span>
                    Safe and secure investment option
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default FixedDeposit;
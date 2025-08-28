import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import Layout from "../layout_components/Layout";

const ViewCustomerAccounts = () => {
  const { customerId } = useParams();
  const [accounts, setAccounts] = useState([]);
  const [fixedDeposits, setFixedDeposits] = useState([]);
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCustomerData = async () => {
      try {
        setLoading(true);

        // 1. Fetch accounts
        try {
          const accountsRes = await axios.get(
            `http://localhost:9192/api/accounts/customer/${customerId}`
          );
          setAccounts(accountsRes.data);
        } catch (accountsError) {
          console.log("No accounts found or error fetching accounts");
          setAccounts([]);
        }

        // 2. Fetch fixed deposits
        try {
          const fixedDepositsRes = await axios.get(
            `http://localhost:9192/api/fixedDeposits/customer/${customerId}`
          );
          setFixedDeposits(fixedDepositsRes.data);
        } catch (fdError) {
          console.log("No fixed deposits found or error fetching FDs");
          setFixedDeposits([]);
        }

        // 3. Fetch loans 
        try {
          const loansRes = await axios.get(
            `http://localhost:9192/api/loan/getCustomerLoans/${customerId}`
          );
          setLoans(loansRes.data);
        } catch (loansError) {
          console.log("No loans found or error fetching loans");
          setLoans([]);
        }

      } catch (err) {
        setError("Failed to load customer data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomerData();
  }, [customerId]);

  if (loading) {
    return (
      <Layout>
        <div className="container py-5 text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Loading customer data...</p>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="container py-5">
          <div className="alert alert-danger text-center">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            {error}
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="text-primary-dark mb-0">
            <i className="bi bi-person-lines-fill me-2 text-gold"></i>
            Customer Portfolio
          </h2>
          <Link to="/manage-customers" className="btn banking-btn-outline">
            <i className="bi bi-arrow-left me-1"></i> Back to Customers
          </Link>
        </div>

        {/* Accounts Section */}
        <div className="card shadow-sm mb-4 banking-card">
          <div className="card-header bg-primary-light">
            <h4 className="mb-0 text-primary-dark">
              <i className="bi bi-bank me-2 text-gold"></i>
              Accounts
            </h4>
          </div>
          <div className="card-body">
            {accounts.length > 0 ? (
              <div className="table-responsive">
                <table className="table banking-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Account No</th>
                      <th>Type</th>
                      <th>Balance</th>
                      <th>Active</th>
                    </tr>
                  </thead>
                  <tbody>
                    {accounts.map((account, index) => (
                      <tr key={account.accountId}>
                        <td>{index + 1}</td>
                        <td>{account.accountNo}</td>
                        <td>
                          <span className={`badge account-type-badge ${account.accountType.toLowerCase()}`}>
                            {account.accountType}
                          </span>
                        </td>
                        <td>
                          ₹{account.balance?.toLocaleString('en-IN', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                          })}
                        </td>
                        <td>
                          <span className={`badge ${account.active ? 'bg-success-light text-success-dark' : 'bg-danger-light text-danger-dark'}`}>
                            {account.active ? "Active" : "Inactive"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-3 text-muted">
                <i className="bi bi-bank fs-4"></i>
                <p className="mt-2">No accounts found</p>
              </div>
            )}
          </div>
        </div>

        {/* Fixed Deposits Section */}
        <div className="card shadow-sm mb-4 banking-card">
          <div className="card-header bg-primary-light">
            <h4 className="mb-0 text-primary-dark">
              <i className="bi bi-piggy-bank me-2 text-gold"></i>
              Fixed Deposits
            </h4>
          </div>
          <div className="card-body">
            {fixedDeposits.length > 0 ? (
              <div className="table-responsive">
                <table className="table banking-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Amount</th>
                      <th>Tenure</th>
                      <th>Interest</th>
                      <th>Maturity Date</th>
                      <th>Status</th>
                      
                    </tr>
                  </thead>
                  <tbody>
                    {fixedDeposits.map((fd, index) => (
                      <tr key={fd.fdId}>
                        <td>{index + 1}</td>
                        <td>
                          ₹{fd.depositAmount?.toLocaleString('en-IN')}
                        </td>
                        <td>{fd.tenureMonths} months</td>
                        <td>{fd.interestRate} %</td>
                        <td>
                            {new Date(fd.maturityDate).toLocaleDateString('en-IN', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                        </td>
                        <td>
                          <span className={`badge ${fd.status === 'ACTIVE' ? 'bg-success-light text-success-dark' : 'bg-danger-light text-danger-dark'}`}>
                            {fd.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-3 text-muted">
                <i className="bi bi-piggy-bank fs-4"></i>
                <p className="mt-2">No fixed deposits found</p>
              </div>
            )}
          </div>
        </div>

        {/* Loans Section */}
        <div className="card shadow-sm banking-card">
          <div className="card-header bg-primary-light">
            <h4 className="mb-0 text-primary-dark">
              <i className="bi bi-cash-stack me-2 text-gold"></i>
              Loans
            </h4>
          </div>
          <div className="card-body">
            {loans.length > 0 ? (
              <div className="table-responsive">
                <table className="table banking-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Amount</th>
                      <th>Duration</th>
                      <th>Interest</th>
                      <th>Applied On</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loans.map((loan, index) => (
                      <tr key={loan.loan_id}>
                        <td>{index + 1}</td>
                        <td>
                          ₹{loan.loan_amount?.toLocaleString('en-IN')}
                        </td>
                        <td>{loan.loan_tenure} months</td>
                        <td>{loan.interest_rate} %</td>
                        <td>
                            {new Date(loan.applied_at).toLocaleDateString('en-IN', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </td>
                        <td>
                          <span className={`badge ${loan.status === 'APPROVED' ? 'bg-success-light text-success-dark' : 
                                          loan.status === 'PENDING' ? 'bg-warning-light text-warning-dark' : 
                                          'bg-danger-light text-danger-dark'}`}>
                            {loan.status}
                          </span>
                        </td>
                        
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-3 text-muted">
                <i className="bi bi-cash-stack fs-4"></i>
                <p className="mt-2">No loans found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ViewCustomerAccounts;
import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../layout_components/Layout";
import { useAuth } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";

const ManageCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleViewAccounts = (userId) => {
    navigate(`/customer-accounts/${userId}`);
  };

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `http://localhost:9192/api/user/customer/${user.branchId}`
        );
        const sortedCustomers = response.data.sort(
          (a, b) => b.userId - a.userId
        );
        setCustomers(sortedCustomers);
        setFilteredCustomers(sortedCustomers);
      } catch (error) {
        setMessage(error.response?.data || "Error fetching customers");
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, [user.branchId]);

  const changeApprovalStatus = async (userId, approverId) => {
    try {
      setLoading(true);
      const response = await axios.put(
        `http://localhost:9192/api/user/changeApproval/${userId}?approverId=${approverId}`
      );
      setMessage(response.data);

      const refreshedResponse = await axios.get(
        `http://localhost:9192/api/user/customer/${user.branchId}`
      );
      const sortedCustomers = refreshedResponse.data.sort(
        (a, b) => b.userId - a.userId
      );
      setCustomers(sortedCustomers);
      setFilteredCustomers(sortedCustomers);
    } catch (error) {
      setMessage(error.response?.data || "Error updating approval status");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    const filtered = customers.filter(
      (customer) =>
        customer.fullName.toLowerCase().includes(query) ||
        customer.email.toLowerCase().includes(query) ||
        customer.phone.toLowerCase().includes(query)
    );
    setFilteredCustomers(filtered);
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-people-fill fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Manage Customers</h3>
              <p className="text-muted">Approve or disapprove customer accounts</p>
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
                  placeholder="Search by name, email, or phone"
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
                    <th scope="col" className="text-primary-dark">Full Name</th>
                    <th scope="col" className="text-primary-dark">Email</th>
                    <th scope="col" className="text-primary-dark">Phone</th>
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
                  ) : filteredCustomers.length > 0 ? (
                    filteredCustomers.map((customer, index) => (
                      <tr key={customer.userId} className="banking-table-row">
                        <td className="text-primary-dark">{index + 1}</td>
                        <td>{customer.fullName}</td>
                        <td>{customer.email}</td>
                        <td>{customer.phone}</td>
                        <td>
                          <span className={`badge ${customer.approved ? 'bg-success-light text-success-dark' : 'bg-warning-light text-warning-dark'} px-3 py-2`}>
                            {customer.approved ? "Approved" : "Pending Approval"}
                          </span>
                        </td>
                        <td>
                          <div className="d-flex gap-2">
                            <button
                              className={`btn btn-sm ${customer.approved ? 'banking-btn-outline' : 'banking-btn-outline-success'}`}
                              onClick={() => changeApprovalStatus(customer.userId, user.userId)}
                              disabled={loading}
                            >
                              {customer.approved ? (
                                <>
                                  <i className="bi bi-x-circle me-1"></i> Disapprove
                                </>
                              ) : (
                                <>
                                  <i className="bi bi-check-circle me-1"></i> Approve
                                </>
                              )}
                            </button>
                            <button
                              className="btn btn-sm banking-btn-outline-primary"
                              onClick={() => handleViewAccounts(customer.userId)}
                              disabled={!customer.approved}
                              title={!customer.approved ? "Customer must be approved first" : ""}
                            >
                              <i className="bi bi-bank2 me-1"></i> Accounts
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center py-4">
                        {searchQuery ? "No matching customers found" : "No customers available"}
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

export default ManageCustomers;
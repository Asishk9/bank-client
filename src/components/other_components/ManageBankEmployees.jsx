import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/UserContext";
import Layout from "../layout_components/Layout";

const ManageBankEmployees = () => {
  const [bankEmployees, setBankEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchBankEmployees = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `http://localhost:9192/api/user/BE/${user.branchId}`
        );
        const sortedEmployees = response.data
          .filter(employee => employee.userId !== 0)
          .sort((a, b) => b.userId - a.userId);
        setBankEmployees(sortedEmployees);
        setFilteredEmployees(sortedEmployees);
      } catch (error) {
        setMessage(error.response?.data || "Error fetching bank employees");
      } finally {
        setLoading(false);
      }
    };

    fetchBankEmployees();
  }, [user.branchId]);

  const changeApprovalStatus = async (userId, approverId) => {
    try {
      setLoading(true);
      const response = await axios.put(
        `http://localhost:9192/api/user/changeApproval/${userId}?approverId=${approverId}`
      );
      setMessage(response.data);

      const refreshedResponse = await axios.get(
        `http://localhost:9192/api/user/BE/${user.branchId}`
      );
      const sortedEmployees = refreshedResponse.data
        .filter(employee => employee.userId !== 0)
        .sort((a, b) => b.userId - a.userId);
      setBankEmployees(sortedEmployees);
      setFilteredEmployees(sortedEmployees);
    } catch (error) {
      setMessage(error.response?.data || "Error updating approval status");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    const filtered = bankEmployees.filter(
      employee =>
        employee.fullName.toLowerCase().includes(query) ||
        employee.email.toLowerCase().includes(query) ||
        employee.phone.toLowerCase().includes(query)
    );
    setFilteredEmployees(filtered);
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-person-vcard fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Manage Bank Employees</h3>
              <p className="text-muted">Approve or disapprove bank employee applications</p>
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
                  ) : filteredEmployees.length > 0 ? (
                    filteredEmployees.map((employee, index) => (
                      <tr key={employee.userId} className="banking-table-row">
                        <td className="text-primary-dark">{index + 1}</td>
                        <td>{employee.fullName}</td>
                        <td>{employee.email}</td>
                        <td>{employee.phone}</td>
                        <td>
                          <span className={`badge ${employee.approved ? 'bg-success-light text-success-dark' : 'bg-warning-light text-warning-dark'} px-3 py-2`}>
                            {employee.approved ? "Approved" : "Pending Approval"}
                          </span>
                        </td>
                        <td>
                          <button
                            className={`btn btn-sm ${employee.approved ? 'banking-btn-outline-danger' : 'banking-btn-outline-success'}`}
                            onClick={() => changeApprovalStatus(employee.userId, user.userId)}
                            disabled={loading}
                          >
                            {employee.approved ? (
                              <>
                                <i className="bi bi-x-circle me-1"></i> Disapprove
                              </>
                            ) : (
                              <>
                                <i className="bi bi-check-circle me-1"></i> Approve
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center py-4">
                        {searchQuery ? "No matching employees found" : "No bank employees available"}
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

export default ManageBankEmployees;
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css"; // Import Bootstrap CSS

function UpdateAccount() {
  const { accountId } = useParams(); // Get the accountId from the URL parameters
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    // Fetch account details from backend
    axios.get(`http://localhost:9192/api/accounts/${accountId}`)
      .then(response => setFormData(response.data)) // Update the state with fetched data
      .catch(error => console.error("Error fetching account:", error)); // Log any errors
  }, [accountId]); // Dependency array ensures this runs when accountId changes

  const handleSubmit = (event) => {
    event.preventDefault();
    // Update account details in the backend
    axios.put(`http://localhost:9192/api/accounts/update/${accountId}`, formData)
      .then(() => alert("Account updated successfully!")) // Notify the user of success
      .catch(error => console.error("Error updating account:", error)); // Log any errors
  };

  const handleChange = (event) => {
    const { name, value } = event.target; // Get the name and value of the input field
    setFormData({ ...formData, [name]: value }); // Update the formData state
  };

  if (!formData) {
    return (
      <div className="container text-center my-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    ); // Show a loading spinner until the data is loaded
  }

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Update Account</h2>
      <form onSubmit={handleSubmit} className="shadow p-4 bg-light rounded">
        <div className="mb-3">
          <label className="form-label">Account No</label>
          <input
            name="accountNo"
            value={formData.accountNo}
            onChange={handleChange}
            type="text"
            className="form-control"
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Account Type</label>
          <input
            name="accountType"
            value={formData.accountType}
            onChange={handleChange}
            type="text"
            className="form-control"
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Branch Name</label>
          <input
            name="branchName"
            value={formData.branchName}
            onChange={handleChange}
            type="text"
            className="form-control"
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Balance</label>
          <input
            name="balance"
            value={formData.balance}
            onChange={handleChange}
            type="number"
            className="form-control"
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Interest Rate</label>
          <input
            name="interestRate"
            value={formData.interestRate}
            onChange={handleChange}
            type="number"
            className="form-control"
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">Update Account</button>
      </form>
    </div>
  );
}

export default UpdateAccount;
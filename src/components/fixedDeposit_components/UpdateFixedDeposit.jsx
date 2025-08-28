import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css"; // Import Bootstrap CSS

function UpdateFixedDeposit() {
  const { fdId } = useParams();
  const [formData, setFormData] = useState({
    accountId: "",
    depositAmount: "",
    interestRate: "",
    tenureMonths: "",
    maturityAmount: "",
    status: "",
  });

  useEffect(() => {
    axios
      .get(`http://localhost:9192/api/fixedDeposits/${fdId}`)
      .then((response) => setFormData(response.data))
      .catch((error) => console.error("Error fetching Fixed Deposit details:", error));
  }, [fdId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:9192/api/fixedDeposits/${fdId}`, formData)
      .then(() => {
        alert("Fixed Deposit Updated Successfully");
      })
      .catch((error) => console.error("Error updating Fixed Deposit:", error));
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Update Fixed Deposit</h2>
      <form onSubmit={handleSubmit} className="shadow p-4 bg-light rounded">
        <div className="mb-3">
          <label htmlFor="accountId" className="form-label">Account ID</label>
          <input
            type="number"
            name="accountId"
            id="accountId"
            value={formData.accountId}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="depositAmount" className="form-label">Deposit Amount</label>
          <input
            type="number"
            name="depositAmount"
            id="depositAmount"
            value={formData.depositAmount}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="interestRate" className="form-label">Interest Rate (%)</label>
          <input
            type="number"
            name="interestRate"
            id="interestRate"
            value={formData.interestRate}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="tenureMonths" className="form-label">Tenure (Months)</label>
          <input
            type="number"
            name="tenureMonths"
            id="tenureMonths"
            value={formData.tenureMonths}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="maturityAmount" className="form-label">Maturity Amount</label>
          <input
            type="number"
            name="maturityAmount"
            id="maturityAmount"
            value={formData.maturityAmount}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="status" className="form-label">Status</label>
          <input
            type="text"
            name="status"
            id="status"
            value={formData.status}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">Update</button>
      </form>
    </div>
  );
}

export default UpdateFixedDeposit;
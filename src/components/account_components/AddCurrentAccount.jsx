import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import Layout from "../layout_components/Layout";
import { useAuth } from "../../context/UserContext";

const AddCurrentAccount = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    accountNo: "",
    accountType: "Current",
    balance: 0,
    active: true,
  });

  const [message, setMessage] = useState(""); // To display success/error messages
  const [isSubmitted, setIsSubmitted] = useState(false); // Track submission status

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const finalFormData = {
        ...formData,
        customerId: user?.userId,
        branchId: user?.branchId,
      };

      const response = await axios.post(
        "http://localhost:9192/api/accounts/CreateOtherAccount",
        finalFormData
      );
      const accountNo = response.data;
      setMessage(`Account Created Successfully: ${accountNo}`);
      setIsSubmitted(true);
    } catch (error) {
      console.error("Error creating account:", error);
      setMessage(
        "An error occurred while creating the account. Please try again."
      );
      setIsSubmitted(true);
    }
  };

  return (
    <Layout>
      <div className="container mt-5">
        <div
          className="card shadow-lg p-4 rounded"
          style={{
            backgroundColor: "#f0f4ff",
            borderRadius: "20px",
            boxShadow: "0 6px 20px rgba(0, 0, 0, 0.1)",
          }}
        >
          <div className="card-body">
            <h2 className="card-title text-center mb-4 text-primary">
              Add Current Account
            </h2>

            {isSubmitted ? (
              <div
                className={`alert text-center ${
                  message.includes("Successfully")
                    ? "alert-success"
                    : "alert-danger"
                }`}
              >
                {message}
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="balance" className="form-label">
                    Initial Balance
                  </label>
                  <input
                    type="number"
                    name="balance"
                    id="balance"
                    value={formData.balance}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Add Account
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AddCurrentAccount;

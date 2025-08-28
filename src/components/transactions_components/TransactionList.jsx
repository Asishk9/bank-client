import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../layout_components/Layout";

const TransactionList = () => {
  const [transactions, setTransactions] = useState([]); // State to store transactions
  const [loading, setLoading] = useState(true); // State for loading spinner
  const [errorMessage, setErrorMessage] = useState(""); // State to handle errors

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await axios.get(
          "http://localhost:9190/api/transactions"
        );
        if (response.status === 200) {
          setTransactions(response.data);
        } else if (response.status === 204) {
          setTransactions([]);
          setErrorMessage("No transactions found.");
        }
      } catch (error) {
        setErrorMessage(
          "Error fetching transactions. Please check your connection or server status."
        );
        console.error("Error:", error);
      } finally {
        setLoading(false); // Stop loading spinner
      }
    };

    fetchTransactions();
  }, []);

  // Handle deletion of transactions
  const deleteTransaction = async (transactionId) => {
    try {
      if (window.confirm("Are you sure you want to delete this transaction?")) {
        await axios.delete(
          `http://localhost:9190/api/transactions/delete/${transactionId}`
        );
        setTransactions((prevTransactions) =>
          prevTransactions.filter((transaction) => transaction.transactionId !== transactionId)
        );
        alert("Transaction deleted successfully.");
      }
    } catch (error) {
      alert("Error deleting transaction.");
      console.error("Error:", error);
    }
  };

  return (
    <Layout>
      <div className="container mt-5">
        <div className="card shadow-lg">
          <div className="card-body">
            <h2 className="card-title text-center mb-4">Transaction List</h2>
            {loading && <p className="text-center">Loading transactions...</p>}
            {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
            {!loading && transactions.length > 0 && (
              <div className="table-responsive">
                <table className="table table-bordered table-striped">
                  <thead className="table-dark">
                    <tr>
                      <th>ID</th>
                      <th>Account ID</th>
                      <th>Type</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Transaction Time</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((transaction) => (
                      <tr key={transaction.transactionId}>
                        <td>{transaction.transactionId}</td>
                        <td>{transaction.accountId}</td>
                        <td>{transaction.transactionType}</td>
                        <td>₹{transaction.amount}</td>
                        <td>{transaction.status}</td>
                        <td>
                          {new Date(transaction.transactionTime).toLocaleString()}
                        </td>
                        <td>
                          <div className="btn-group" role="group">
                            <a
                              href={`/transactions/details/${transaction.transactionId}`}
                              className="btn btn-info btn-sm"
                            >
                              View
                            </a>
                           
                            <button
                              onClick={() =>
                                deleteTransaction(transaction.transactionId)
                              }
                              className="btn btn-danger btn-sm"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {!loading && transactions.length === 0 && !errorMessage && (
              <p className="text-center">No transactions available.</p>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TransactionList;
// GetDashboard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/UserContext";
import RegionalManagerDashboard from "./RegionalManagerDashboard";
import BankManagerDashboard from "./BankManagerDashboard";
import BankEmployeeDashboard from "./BankEmployeeDashboard";
import CustomerDashboard from "./CustomerDashboard";

const GetDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const renderPage = () => {
    if (!user) {
      navigate("/login");
      return null;
    }

    switch (user.role) {
      case "Regional Manager":
        return <RegionalManagerDashboard />;

      case "Bank Employee":
        return <BankEmployeeDashboard />;

      case "Bank Manager":
        return <BankManagerDashboard />;

      case "Customer":
        return <CustomerDashboard />;

      default:
        navigate("/login");
        return null;
    }
  };
  return renderPage();
};

export default GetDashboard;

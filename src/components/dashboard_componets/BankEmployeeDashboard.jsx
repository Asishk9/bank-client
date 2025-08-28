import React from "react";
import { Link } from "react-router-dom";
import Layout from "../layout_components/Layout";

const BankEmployeeDashboard = () => {
  const services = [
    {
      title: "Register a Customer",
      description: "Register and open new account for customers",
      icon: "bi-person-plus",
      path: "/register-customer",
      color: "primary"
    },
    {
      title: "Manage Customers",
      description: "Approve customers and manage customer accounts",
      icon: "bi-people",
      path: "/manage-customers",
      color: "success"
    },
    {
      title: "View All Accounts",
      description: "Access and review all customer accounts",
      icon: "bi-wallet2",
      path: "/view-all-accounts",
      color: "warning"
    },
    {
      title: "View Fixed Deposits",
      description: "Access and manage fixed deposit details",
      icon: "bi-safe",
      path: "/view-all-fixed-deposits",
      color: "danger"
    }
  ];

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-person-gear fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Bank Employee Dashboard</h3>
              <p className="text-muted">Manage all customer banking services</p>
            </div>
            
            <div className="row g-4">
              {services.map((service, index) => (
                <div className="col-md-6 col-lg-3" key={index}>
                  <Link 
                    to={service.path} 
                    className="text-decoration-none"
                  >
                    <div className={`card h-100 banking-service-card service-${service.color}`}>
                      <div className="card-body text-center p-4 d-flex flex-column">
                        <div className={`icon-container bg-${service.color}-light mb-4`}>
                          <i className={`bi ${service.icon} fs-3 text-${service.color}`}></i>
                        </div>
                        <h5 className={`card-title fw-semibold text-${service.color} mb-3`}>
                          {service.title}
                        </h5>
                        <p className="card-text text-muted mb-4">
                          {service.description}
                        </p>
                        <div className="mt-auto">
                          <span className={`badge bg-${service.color}-light text-${service.color}`}>
                            Access Service
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default BankEmployeeDashboard;
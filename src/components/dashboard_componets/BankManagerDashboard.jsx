import React from "react";
import { Link } from "react-router-dom";
import Layout from "../layout_components/Layout";

const BankManagerDashboard = () => {
  const services = [
    {
      title: "Manage Loans",
      description: "Approve, reject, and manage loan applications",
      icon: "bi-cash-stack",
      path: "/manage-loans",
      color: "primary"
    },
    {
      title: "Manage Employees",
      description: "Approve and manage bank employees",
      icon: "bi-people-fill",
      path: "/manage-bank-employees",
      color: "success"
    },
    {
      title: "Branch Performance",
      description: "View and analyze branch performance metrics",
      icon: "bi-graph-up",
      path: "/branch-performance",
      color: "warning"
    }
  ];

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-speedometer2 fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Bank Manager Dashboard</h3>
              <p className="text-muted">Manage all banking operations for your branch</p>
            </div>
            
            <div className="row g-4 justify-content-center">
              {services.map((service, index) => (
                <div className="col-md-6 col-lg-4" key={index}>
                  <Link to={service.path} className="text-decoration-none">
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

export default BankManagerDashboard;
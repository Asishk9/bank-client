import React from "react";
import { Link } from "react-router-dom";
import Layout from "../layout_components/Layout";

const RegionalManagerDashboard = () => {
  const services = [
    {
      title: "Add Branch",
      description: "Create a new branch for the organization",
      icon: "bi-building-add",
      path: "/add-branch",
      color: "primary"
    },
    {
      title: "Manage Branches",
      description: "View and manage all branches in the system",
      icon: "bi-buildings",
      path: "/manage-branches",
      color: "success"
    },
    {
      title: "Manage Bank Managers",
      description: "Approve bank managers in the system",
      icon: "bi-person-badge",
      path: "/manage-bank-managers",
      color: "warning"
    },
    {
      title: "Overall Performance",
      description: "View performance metrics and transactions",
      icon: "bi-graph-up",
      path: "/overall-performance",
      color: "info"
    }
  ];

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-globe fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Regional Manager Dashboard</h3>
              <p className="text-muted">Manage regional banking operations</p>
            </div>
            
            <div className="row g-4 justify-content-center">
              {services.map((service, index) => (
                <div className="col-md-6 col-lg-3" key={index}>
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

export default RegionalManagerDashboard;
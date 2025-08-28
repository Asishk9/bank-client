import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../layout_components/Layout";

const Loan = () => {
  const navigate = useNavigate();

  const loanServices = [
    {
      title: "View Loans",
      description: "Check your current loan status and transaction history",
      icon: "bi-clipboard-data",
      path: "/view-loans",
      color: "primary"
    },
    {
      title: "Apply for Loan",
      description: "Begin a new loan application with easy online steps",
      icon: "bi-file-earmark-plus",
      path: "/apply-loan",
      color: "success"
    }
    
   
  ];

  return (
    <Layout>
      <div className="container py-5">
        <div className="card shadow-lg border-0 rounded-4 banking-card">
          <div className="card-body px-4 px-md-5">
            <div className="text-center mb-5">
              <i className="bi bi-cash-stack fs-1 text-gold mb-3"></i>
              <h3 className="fw-bold text-primary-dark">Loan Services</h3>
              <p className="text-muted">Manage all your loan accounts in one place</p>
            </div>
            
            <div className="row justify-content-center g-4">
              {loanServices.map((service, index) => (
                <div className="col-md-6 col-lg-5" key={index}>
                  <div 
                    className="card h-100 banking-service-card"
                    onClick={() => navigate(service.path)}
                  >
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
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Loan;
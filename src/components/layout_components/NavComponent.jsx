import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/UserContext";

const NavComponent = () => {
  const location = useLocation();
  const {user,logout}=useAuth();
  const navigate = useNavigate();
   // Replace with actual auth logic
  const handleLogout = () => {
    logout();
    navigate("/login");
  }
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-banking-gradient custom-navbar">
      <div className="container">
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <i className="bi bi-bank me-2 fs-2 text-gold"></i>
          <span className="brand-text">
            <span className="bank-name">Genpact</span>
            <span className="bank-suffix">Bank of India</span>
          </span>
        </Link>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {user ? (
              <>
               
                <NavItem to="/profile" icon="person-circle" label="Profile" currentPath={location.pathname} />
                <li className="nav-item">
                  <Link  className="nav-link nav-link-logout" onClick={handleLogout}>
                    <i className="bi bi-box-arrow-right me-1"></i>
                    <span>Logout</span>
                  </Link>
                </li>
              </>
            ) : (
              <>
                <NavItem to="/login" icon="box-arrow-in-right" label="Login" currentPath={location.pathname} />
                <NavItem to="/register" icon="person-plus" label="Register" currentPath={location.pathname} />
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

const NavItem = ({ to, icon, label, currentPath }) => (
  <li className="nav-item">
    <Link 
      to={to} 
      className={`nav-link ${currentPath === to ? 'active' : ''}`}
    >
      <i className={`bi bi-${icon} me-1`}></i>
      <span>{label}</span>
    </Link>
  </li>
);

export default NavComponent;
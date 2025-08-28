import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/UserContext";
import Layout from "../layout_components/Layout";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      const response = await axios.post(
        "http://localhost:9192/api/user/login",
        credentials
      );
      if (response.status === 200) {
        const userDetails = response.data.userDetails;
        login(userDetails);
        sessionStorage.setItem("user", JSON.stringify(userDetails));
        navigate("/");
      }
    } catch (error) {
      if (error.response?.status === 401) {
        setErrorMessage("Invalid username or password.");
      } else if (error.response?.status === 403) {
        setErrorMessage("Authorization is pending. Please contact support.");
      } else {
        setErrorMessage("Login failed. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-5 col-md-7">
            <div className="card shadow-lg border-0 rounded-4 banking-card">
              <div className="card-body p-5">
                <div className="text-center mb-5">
                  <i className="bi bi-shield-lock fs-1 text-gold mb-3"></i>
                  <h3 className="fw-bold text-primary-dark">Welcome Back</h3>
                  <p className="text-muted">Sign in to your banking account</p>
                </div>

                {errorMessage && (
                  <div className="alert alert-danger banking-alert">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    {errorMessage}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">
                      Username
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-person-fill"></i>
                      </span>
                      <input
                        type="text"
                        name="username"
                        value={credentials.username}
                        onChange={handleChange}
                        required
                        className="form-control banking-input"
                        placeholder="Enter your username"
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-primary-dark fw-medium">
                      Password
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-primary-light text-gold">
                        <i className="bi bi-lock-fill"></i>
                      </span>
                      <input
                        type="password"
                        name="password"
                        value={credentials.password}
                        onChange={handleChange}
                        required
                        className="form-control banking-input"
                        placeholder="Enter your password"
                      />
                    </div>
                  </div>

                  <div className="d-grid mb-4">
                    <button
                      type="submit"
                      className="btn btn-primary banking-btn"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Signing In...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-box-arrow-in-right me-2"></i>
                          Sign In
                        </>
                      )}
                    </button>
                  </div>

                  <div className="text-center">
                    <>
                    <a
                      href="#"
                      className="text-decoration-none text-primary-dark hover-gold d-block mb-2"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate("/forget-password");
                      }}>
                    
                      <i className="bi bi-key me-1"></i> Forgot Password?
                    </a>
                    <p className="mb-0 text-muted">
                      Don't have an account?{" "}
                      <a
                        href="#"
                        className="text-decoration-none text-primary-dark hover-gold fw-medium"
                        onClick={(e) => {
                          e.preventDefault();
                          navigate("/register");
                        }}
                      >
                        Register Now
                      </a>
                    </p>
                    </>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Login;
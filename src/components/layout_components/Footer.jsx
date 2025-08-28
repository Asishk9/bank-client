import React from "react";

const Footer = () => {
  return (
    <footer className="banking-footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <i className="bi bi-bank fs-2 text-gold"></i>
            <div>
              <h5>Genpact Bank of India</h5>
              <p>Secure Banking Solutions for a Digital India</p>
            </div>
          </div>
          
          <div className="footer-links">
            <div className="quick-links">
              <a href="/privacy-policy"><i className="bi bi-shield-lock"></i> Privacy</a>
              <a href="/terms"><i className="bi bi-file-text"></i> Terms</a>
              <a href="/contact"><i className="bi bi-headset"></i> Contact</a>
            </div>
            
            <div className="social-links">
              <a href="#"><i className="bi bi-facebook"></i></a>
              <a href="#"><i className="bi bi-twitter-x"></i></a>
              <a href="#"><i className="bi bi-linkedin"></i></a>
              <a href="#"><i className="bi bi-instagram"></i></a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} Genpact Bank of India. All rights reserved.
            <span>Registered with RBI</span>
            <span>Member of DICGC</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
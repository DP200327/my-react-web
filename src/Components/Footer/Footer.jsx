import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <p>© {new Date().getFullYear()} Dinal Peraketiya. All rights reserved.</p>
        </div>
       
        
      </div>
    </footer>
  );
};

export default Footer;
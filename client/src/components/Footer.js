import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>🎸 MusicHub</h3>
          <p>Your one-stop shop for quality musical instruments</p>
        </div>

        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>Email: info@musichub.com</p>
          <p>Phone: +972 (054) 786-96-53</p>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="#facebook">Facebook</a>
            <a href="#instagram">Instagram</a>
            <a href="#twitter">Twitter</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 MusicHub. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;

import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-head">
          <h2>Visit Us</h2>
          <p>Khalid Bin Waleed Hostel location</p>
        </div>

        <div className="map-shell">
          <iframe
            src="https://www.google.com/maps?q=31.57311,74.30981&z=16&output=embed"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Khalid Bin Waleed Hostel Location"
          ></iframe>
        </div>

        <p className="copyright">© 2026 Taskflow Studio. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
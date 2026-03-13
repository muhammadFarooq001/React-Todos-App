import React from "react";

function Footer() {
  return (
    <footer style={{ background: "#111", color: "#f5f5f5", padding: "40px 20px" }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "30px"
      }}>
        <h2 style={{ margin: 0, fontSize: "1.8rem", color: "#ffd700" }}>
          Our Location
        </h2>

        <div style={{
          width: "100%",
          maxWidth: "800px",
          borderRadius: "15px",
          overflow: "hidden",
          boxShadow: "0 8px 20px rgba(0,0,0,0.5)"
        }}>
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

        <p style={{ margin: 0, fontSize: "0.9rem", color: "#ccc" }}>
          © 2026 My Website. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
import React from "react";

const Footer = () => {
// Smooth scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        
        {/* opening hours section*/}
        <div style={styles.box}>
          <p style={styles.text}>
            ⏰ <strong>Opening Hours:</strong> Everyday 12:00 PM - 12:00 AM
          </p>
        </div>

        {/* contact & location section*/}
        <div style={styles.box}>
          <p style={styles.text}>
            📞 <strong>Call Us:</strong>{" "}
            <a href="tel:+96170000000" style={styles.phoneLink}>+961 70 000 000</a>
          </p>
          <p style={styles.text}>📍 <strong>Location:</strong> Tyre, Lebanon</p>
        </div>

        {/* quick link back to top button*/}
        <div style={styles.box}>
          <button onClick={scrollToTop} style={styles.topBtn}>
            ⬆️ Back to Top
          </button>
        </div>

      </div>

      <hr style={styles.hr} />

      {/* copyright & credits section*/}
      <div style={styles.bottomInfo}>
        <p style={{ margin: "5px 0", fontWeight: "bold", color: "#ff9900" }}>
          Designed by Adnan Naji Deeb
        </p>
        <p style={{ margin: 0, fontSize: "12px", color: "#777" }}>
          © 2026 All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

// Inline styles objects
const styles = {
  footer: {
    backgroundColor: "#111111",
    color: "#ffffff",
    padding: "30px 20px 15px 20px",
    marginTop: "50px",
    textAlign: "center",
    direction: "ltr",
    fontFamily: "sans-serif",
  },
  container: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-around",
    alignItems: "center",
    gap: "15px",
    maxWidth: "1000px",
    margin: "0 auto",
  },
  box: {
    margin: "5px",
  },
  text: {
    margin: "6px 0",
    fontSize: "14px",
    color: "#ddd",
  },
  phoneLink: {
    color: "#ff9900",
    textDecoration: "none",
    fontWeight: "bold",
  },
  topBtn: {
    backgroundColor: "#ff9900",
    color: "#000",
    border: "none",
    padding: "8px 18px",
    borderRadius: "20px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "13px",
  },
  hr: {
    borderColor: "#222",
    margin: "20px 0 15px 0",
  },
  bottomInfo: {
    fontSize: "13px",
  },
};
export default Footer;

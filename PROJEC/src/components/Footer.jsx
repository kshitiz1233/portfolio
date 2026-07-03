import react from 'react';

function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#1f2937",
        color: "white",
        padding: "40px 20px",
        marginTop: "40px",
        borderTopLeftRadius: "20px",
        borderTopRightRadius: "20px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "30px",
        }}
      >
        {/* Company Info */}
        <div>
          <h2>hey :)</h2>
          <p>
            I can build modern websites and applications using HTML, CSS,
            JavaScript, React, and other latest technologies.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2>Quick Links</h2>
          <p>🏠 Home</p>
          <p>ℹ️ About</p>
          <p>💼 Services</p>
          <p>📞 Contact</p>
        </div>

        {/* Contact */}
        <div>
          <h2>Contact Us</h2>
          <p>📧 Email: awasthi.kshitiz28.com</p>
          <p>📱 Phone: +91 9451539900</p>
          <p>📍 Lucknow, Uttar Pradesh, India</p>
        </div>
      </div>

      <hr
        style={{
          margin: "30px 0",
          border: "1px solid #4b5563",
        }}
      />

      <p
        style={{
          textAlign: "center",
          margin: 0,
          color: "#d1d5db",
        }}
      >
        © THANKYOU FOR VISITING MY PORTFOLIO. 
      </p>
    </footer>
  );
}

export default Footer;
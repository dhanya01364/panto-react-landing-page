import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <h2>Panto</h2>
        <p>
          The advantage of hiring a workspace with us is that givees you
          comfortable service and all-around facilities.
        </p>
      </div>

      <div className="footer-links">
        <div>
          <h4>Services</h4>
          <p>Email Marketing</p>
          <p>Campaigns</p>
          <p>Branding</p>
        </div>

        <div>
          <h4>Furniture</h4>
          <p>Beds</p>
          <p>Chair</p>
          <p>Sofa</p>
        </div>

        <div>
          <h4>Follow Us</h4>
          <p>Facebook</p>
          <p>Twitter</p>
          <p>Instagram</p>
        </div>
      </div>

      <p className="copyright">
        © 2025 Panto Furniture. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
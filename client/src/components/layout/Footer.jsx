import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/*Website branding*/}
        <div className="footer-brand">
          <h2>AutoMarket</h2>
          <p>
            Find your next vehicle with confidence. Explore our inventory and
            discover your next ride.
          </p>
        </div>
        {/* Navigation links */}
        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="/">Home</a>
          <a href="/vehicles">Vehicles</a>
          <a href="/vin-decoder">VIN Decoder</a>
        </div>

        {/* Contact information */}
        <div className="footer-contact">
          <h3>Contact</h3>
          <p>Questions? Contact our team.</p>

          <a href="mailto:support@automarket.com">support@automarket.com</a>
        </div>
      </div>

      {/* Copyright information */}
      <div className="footer-bottom">
        <p>&copy; {currentYear} AutoMarket. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;

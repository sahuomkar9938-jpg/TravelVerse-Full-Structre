import "../../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* TOP GRID */}
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              ✈ TravelVerse
            </div>

            <p>
              TravelVerse helps you discover,
              compare and book flights, hotels
              and holiday packages with a
              premium travel experience.
            </p>

            <div className="footer-socials">
              <a href="/">🌐</a>
              <a href="/">📘</a>
              <a href="/">📸</a>
              <a href="/">▶</a>
            </div>
          </div>

          {/* Company */}
          <div className="footer-column">
            <h3>Company</h3>

            <ul>
              <li>
                <a href="/">About Us</a>
              </li>
              <li>
                <a href="/">Careers</a>
              </li>
              <li>
                <a href="/">Blog</a>
              </li>
              <li>
                <a href="/">Press</a>
              </li>
              <li>
                <a href="/">Investor Relations</a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="footer-column">
            <h3>Support</h3>

            <ul>
              <li>
                <a href="/">Contact Us</a>
              </li>
              <li>
                <a href="/">Help Center</a>
              </li>
              <li>
                <a href="/">Cancellation Policy</a>
              </li>
              <li>
                <a href="/">Refund Policy</a>
              </li>
              <li>
                <a href="/">Terms & Privacy</a>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div className="footer-column">
            <h3>Explore</h3>

            <ul>
              <li>
                <a href="/">Flights</a>
              </li>
              <li>
                <a href="/">Hotels</a>
              </li>
              <li>
                <a href="/">Packages</a>
              </li>
              <li>
                <a href="/">Destinations</a>
              </li>
              <li>
                <a href="/">Travel Deals</a>
              </li>
            </ul>
          </div>

          {/* Popular Destinations */}
          <div className="footer-column">
            <h3>Popular Destinations</h3>

            <ul>
              <li>
                <a href="/">Goa</a>
              </li>
              <li>
                <a href="/">Bali</a>
              </li>
              <li>
                <a href="/">Dubai</a>
              </li>
              <li>
                <a href="/">Singapore</a>
              </li>
              <li>
                <a href="/">Paris</a>
              </li>
            </ul>
          </div>
        </div>

        {/* PAYMENT / TRUST STRIP */}
        <div className="footer-middle">
          <div className="payment-box">
            <h4>Secure Payments</h4>

            <div className="payment-icons">
              <span>💳 Visa</span>
              <span>💳 MasterCard</span>
              <span>🪙 UPI</span>
              <span>🏦 Net Banking</span>
            </div>
          </div>

          <div className="footer-app-box">
            <h4>Download TravelVerse App</h4>
            <div className="footer-app-buttons">
              <button>📱 App Store</button>
              <button>▶ Google Play</button>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="footer-bottom">
          <p>
            © 2026 TravelVerse. All rights
            reserved.
          </p>

          <div className="footer-bottom-links">
            <a href="/">Privacy Policy</a>
            <a href="/">Terms of Use</a>
            <a href="/">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
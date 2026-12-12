import "../../styles/newsletter.css";

function Newsletter() {
  return (
    <section className="newsletter-section">
      <div className="newsletter-container">
        {/* LEFT CONTENT */}
        <div className="newsletter-left">
          <span className="newsletter-badge">
            Exclusive Travel Deals
          </span>

          <h2>
            Get travel offers, flight deals
            and holiday discounts directly in
            your inbox
          </h2>

          <p>
            Subscribe to TravelVerse and stay
            updated with exclusive flight
            offers, hotel discounts, holiday
            package deals and travel
            inspiration for your next trip.
          </p>

          <div className="newsletter-features">
            <div className="newsletter-feature">
              ✈ Flight Offers
            </div>

            <div className="newsletter-feature">
              🏨 Hotel Discounts
            </div>

            <div className="newsletter-feature">
              🎁 Holiday Packages
            </div>

            <div className="newsletter-feature">
              💳 Bank & Coupon Deals
            </div>
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="newsletter-right">
          <div className="newsletter-card">
            <h3>Subscribe & Save More</h3>

            <p>
              Join our travel community and
              unlock member-only offers.
            </p>

            <form className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email address"
              />

              <button type="submit">
                Subscribe Now
              </button>
            </form>

            <div className="newsletter-divider">
              <span>or</span>
            </div>

            <div className="app-download-box">
              <h4>Get the TravelVerse App</h4>

              <p>
                Book faster, save more and
                access exclusive app-only
                deals.
              </p>

              <div className="app-buttons">
                <button className="store-btn">
                  📱 App Store
                </button>

                <button className="store-btn">
                  ▶ Google Play
                </button>
              </div>
            </div>

            <div className="newsletter-note">
              No spam. Only the best travel
              deals and updates.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
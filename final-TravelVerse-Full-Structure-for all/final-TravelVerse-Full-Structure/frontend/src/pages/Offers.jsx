import { useState } from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "../styles/offers.css";

function Offers() {
  const [copiedCode, setCopiedCode] =
    useState("");

  const bankOffers = [
    {
      id: 1,
      label: "BEST SELLER",
      bank: "HDFC",
      title: "10% Instant Discount",
      subtitle:
        "On HDFC Credit Cards for Flights & Hotels",
      code: "HDFC10",
      minBooking: "Min. booking: ₹3,000",
      validTill: "Valid till 30 Sep 2026",
      theme: "blue",
    },
    {
      id: 2,
      label: "LIMITED DEAL",
      bank: "ICICI Bank",
      title: "Flat ₹1500 OFF",
      subtitle:
        "On ICICI Cards for Holiday Packages",
      code: "ICICI1500",
      minBooking: "Min. booking: ₹10,000",
      validTill: "Valid till 15 Oct 2026",
      theme: "purple",
    },
    {
      id: 3,
      label: "WALLET DEAL",
      bank: "TravelVerse Wallet",
      title: "Extra 12% OFF",
      subtitle:
        "Use TravelVerse Wallet on Hotel Bookings",
      code: "TVWALLET12",
      minBooking: "Min. booking: ₹2,000",
      validTill: "Valid till 05 Nov 2026",
      theme: "green",
    },
  ];

  const handleCopy = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);

      setTimeout(() => {
        setCopiedCode("");
      }, 1800);
    } catch (error) {
      alert("Unable to copy code");
    }
  };

  return (
    <>
      <Navbar />

      <div className="offers-page">
        {/* HERO */}
        <section className="offers-hero">
          <div className="offers-hero-overlay"></div>

          <div className="offers-hero-content">
            <div className="offers-hero-left">
              <span className="offers-hero-badge">
                ⭐ EXCLUSIVE TRAVEL DEALS
              </span>

              <h1>
                Best Offers, Bigger Savings
                <br />
                for Your{" "}
                <span>Next Journey</span>
              </h1>

              <p>
                Grab bank offers, coupon codes
                and exciting discounts on flights,
                hotels and holiday packages.
              </p>

              <div className="offers-search-box">
                <input
                  type="text"
                  placeholder="Search offers, coupons, destinations..."
                />
                <button>🔍</button>
              </div>

              <div className="hero-features">
                <div className="hero-feature-item">
                  <span>🪙</span>
                  <div>
                    <strong>
                      50+ Live Offers
                    </strong>
                    <p>
                      Updated regularly
                    </p>
                  </div>
                </div>

                <div className="hero-feature-item">
                  <span>🛡️</span>
                  <div>
                    <strong>
                      Secure Payments
                    </strong>
                    <p>
                      100% safe & secure
                    </p>
                  </div>
                </div>

                <div className="hero-feature-item">
                  <span>💚</span>
                  <div>
                    <strong>
                      Best Price Guarantee
                    </strong>
                    <p>
                      Lowest prices
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="offers-hero-right">
              <div className="featured-offer-card floating-card">
                <span className="featured-tag">
                  Featured Deal ✨
                </span>

                <h3>
                  Flat ₹2,500 OFF
                  <br />
                  on Premium Packages
                </h3>

                <p>
                  Use code on international
                  holiday packages and save
                  instantly.
                </p>

                <div className="featured-code-box">
                  <div>
                    <span>Use Code</span>
                    <strong>
                      TVPREMIUM
                    </strong>
                  </div>

                  <button
                    onClick={() =>
                      handleCopy(
                        "TVPREMIUM"
                      )
                    }
                  >
                    {copiedCode ===
                    "TVPREMIUM"
                      ? "COPIED"
                      : "COPY"}
                  </button>
                </div>

                <div className="featured-footer">
                  Valid till 31 Oct 2026
                  <a href="/">
                    View Details →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FILTER STRIP */}
        <section className="offers-filter-strip">
          <div className="offers-container">
            <div className="offers-top-tabs">
              <button className="active">
                All Offers
              </button>
              <button>Bank Offers</button>
              <button>Flights</button>
              <button>Hotels</button>
              <button>Packages</button>
              <button>Wallet Offers</button>
            </div>

            <div className="offers-chip-row">
              <button className="active">
                All (24)
              </button>
              <button>Bank (8)</button>
              <button>Flights (6)</button>
              <button>Hotels (6)</button>
              <button>Packages (4)</button>

              <div className="offers-sort-box">
                <span>Sort by:</span>
                <select>
                  <option>
                    Popularity
                  </option>
                  <option>
                    Latest
                  </option>
                  <option>
                    Biggest Discount
                  </option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* MAIN CONTENT */}
        <section className="offers-main-section">
          <div className="offers-container">
            <div className="offers-main-layout">
              {/* LEFT */}
              <div className="offers-left-column">
                {/* BANK OFFERS SECTION */}
                <div className="offers-section-card fade-in-up">
                  <div className="section-heading">
                    <h2>
                      Bank & Coupon Offers
                    </h2>
                    <p>
                      Additional savings on top of
                      existing discounts
                    </p>
                  </div>

                  <div className="bank-offers-grid">
                    {bankOffers.map((offer) => (
                      <div
                        key={offer.id}
                        className={`bank-offer-card ${offer.theme}`}
                      >
                        <div className="bank-card-top-wave"></div>

                        <div className="bank-offer-label">
                          {offer.label}
                        </div>

                        <div className="bank-logo-circle">
                          {offer.bank}
                        </div>

                        <h3>{offer.title}</h3>

                        <p className="offer-subtitle">
                          {offer.subtitle}
                        </p>

                        <div className="coupon-box">
                          <span>
                            {offer.code}
                          </span>

                          <button
                            onClick={() =>
                              handleCopy(
                                offer.code
                              )
                            }
                          >
                            {copiedCode ===
                            offer.code
                              ? "COPIED"
                              : "COPY"}
                          </button>
                        </div>

                        <div className="offer-meta">
                          <p>
                            {offer.minBooking}
                          </p>
                          <p className="valid-text">
                            {
                              offer.validTill
                            }
                          </p>
                        </div>

                        <button className="view-details-btn">
                          View Details →
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="slider-dots">
                    <span className="active"></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>

                {/* TOP DEALS SECTION */}
                <div className="offers-section-card fade-in-up delay-1">
                  <div className="section-heading">
                    <h2>
                      Top Travel Deals
                    </h2>
                    <p>
                      Explore amazing deals across
                      flights, hotels and packages
                    </p>
                  </div>

                  <div className="top-deals-grid">
                    <div className="deal-card">
                      <div className="deal-image">
                        <img
                          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop"
                          alt="Flights"
                        />
                        <span className="deal-tag blue">
                          FLIGHT DEAL
                        </span>
                      </div>

                      <div className="deal-content">
                        <h3>
                          Domestic Flights
                          <br />
                          from ₹1,299
                        </h3>
                        <p>
                          Limited time fares on top
                          routes across India.
                        </p>
                        <button>
                          Book Now →
                        </button>
                      </div>
                    </div>

                    <div className="deal-card">
                      <div className="deal-image">
                        <img
                          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop"
                          alt="Hotels"
                        />
                        <span className="deal-tag purple">
                          HOTEL DEAL
                        </span>
                      </div>

                      <div className="deal-content">
                        <h3>
                          Luxury Hotels
                          <br />
                          Up to 40% OFF
                        </h3>
                        <p>
                          Premium stays at
                          unbeatable prices.
                        </p>
                        <button>
                          Book Hotel →
                        </button>
                      </div>
                    </div>

                    <div className="deal-card">
                      <div className="deal-image">
                        <img
                          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop"
                          alt="Packages"
                        />
                        <span className="deal-tag green">
                          PACKAGE DEAL
                        </span>
                      </div>

                      <div className="deal-content">
                        <h3>
                          Bali Packages
                          <br />
                          from ₹49,999
                        </h3>
                        <p>
                          Flights + Hotel +
                          Sightseeing + Transfers.
                        </p>
                        <button>
                          Explore Now →
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="slider-dots">
                    <span className="active"></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>

                {/* CTA */}
                <div className="offers-subscribe-banner fade-in-up delay-2">
                  <div className="subscribe-left">
                    <div className="subscribe-icon">
                      🧳
                    </div>

                    <div>
                      <h3>
                        Don’t miss out on the best
                        travel offers!
                      </h3>
                      <p>
                        Subscribe to get exclusive
                        deals, offers and travel
                        tips directly in your
                        inbox.
                      </p>
                    </div>
                  </div>

                  <div className="subscribe-right">
                    <input
                      type="email"
                      placeholder="Enter your email"
                    />
                    <button>
                      Subscribe
                    </button>
                  </div>
                </div>
              </div>

              {/* RIGHT SIDEBAR */}
              <aside className="offers-right-column">
                <div className="sidebar-card saver-card fade-in-up">
                  <h3>
                    ⚡ Super Saver Zone
                  </h3>
                  <p>
                    Limited time deals you
                    shouldn’t miss!
                  </p>

                  <div className="countdown-box">
                    <div>
                      <strong>02</strong>
                      <span>Days</span>
                    </div>
                    <div>
                      <strong>13</strong>
                      <span>Hrs</span>
                    </div>
                    <div>
                      <strong>45</strong>
                      <span>Mins</span>
                    </div>
                    <div>
                      <strong>18</strong>
                      <span>Secs</span>
                    </div>
                  </div>

                  <button>
                    Explore Now →
                  </button>
                </div>

                <div className="sidebar-card benefits-card fade-in-up delay-1">
                  <h3>
                    Unlock Extra Benefits
                  </h3>

                  <ul>
                    <li>
                      Exclusive Member Prices
                    </li>
                    <li>
                      Early Access to Offers
                    </li>
                    <li>
                      Additional Cashback
                    </li>
                  </ul>

                  <button>
                    Become a Member →
                  </button>
                </div>

                <div className="sidebar-card howto-card fade-in-up delay-2">
                  <h3>
                    How to use Offers?
                  </h3>

                  <ol>
                    <li>
                      Select your offer & copy
                      code
                    </li>
                    <li>
                      Add services to your trip
                    </li>
                    <li>
                      Paste code at payment step
                    </li>
                    <li>
                      Enjoy instant savings!
                    </li>
                  </ol>

                  <a href="/">
                    View All Terms &
                    Conditions →
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}

export default Offers;
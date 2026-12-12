import { useState } from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "../styles/helpCenter.css";

function HelpCenter() {
  const [searchTerm, setSearchTerm] =
    useState("");

  const [openFaq, setOpenFaq] =
    useState(0);

  const helpCategories = [
    {
      icon: "✈️",
      title: "Flight Booking Help",
      desc: "Manage flight changes, cancellations, refunds and travel schedules.",
    },
    {
      icon: "🏨",
      title: "Hotel Reservation Help",
      desc: "Get support for hotel bookings, check-in details and cancellations.",
    },
    {
      icon: "🎁",
      title: "Packages & Holidays",
      desc: "Assistance for package bookings, itineraries and holiday planning.",
    },
    {
      icon: "💳",
      title: "Payments & Refunds",
      desc: "Track failed payments, refund timelines and billing support.",
    },
    {
      icon: "🧾",
      title: "Booking Management",
      desc: "Access invoices, booking confirmations, trip details and reschedules.",
    },
    {
      icon: "🔐",
      title: "Account & Login",
      desc: "Fix login issues, profile settings, saved travellers and account help.",
    },
  ];

  const faqData = [
    {
      question:
        "How can I cancel my flight booking?",
      answer:
        "Go to My Trips / Bookings, open the selected flight booking and click on Cancel Booking. Cancellation charges and refund eligibility will be shown before confirmation.",
    },
    {
      question:
        "How do I check my refund status?",
      answer:
        "Open your booking details from My Trips and look for the Refund Status section. Refund timelines usually depend on the airline, hotel or payment method used.",
    },
    {
      question:
        "Can I modify hotel check-in dates after booking?",
      answer:
        "Yes, for eligible hotels. Open the booking from My Trips and check whether date change or reschedule is available. Some properties may charge modification fees.",
    },
    {
      question:
        "Where can I download my booking invoice or ticket?",
      answer:
        "You can open the booking details page and use the Download Ticket or Download Invoice button. This will give you the latest booking confirmation document.",
    },
    {
      question:
        "How do I contact TravelVerse support?",
      answer:
        "You can reach us via Live Chat, Email Support or our 24x7 customer care line. You can also use the support cards on this page to connect quickly.",
    },
    {
      question:
        "Why is my payment successful but booking not confirmed?",
      answer:
        "Sometimes payment gets captured before booking confirmation is finalized. In such cases, the booking is either confirmed within a short time or the amount is automatically refunded.",
    },
  ];

  const filteredFaqs = faqData.filter(
    (faq) =>
      faq.question
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      faq.answer
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="help-center-page">
        {/* HERO */}
        <section className="help-hero">
          <div className="help-hero-overlay"></div>

          <div className="help-hero-content">
            <div className="help-hero-left">
              <span className="help-badge">
                TravelVerse Support Center
              </span>

              <h1>
                How can we help you with your
                trip today?
              </h1>

              <p>
                Get help with bookings,
                cancellations, refunds, hotel
                reservations, flights, payments
                and account support — all from
                one professional help center.
              </p>

              <div className="help-search-box">
                <input
                  type="text"
                  placeholder="Search for booking, refund, cancellation, hotel, flight help..."
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(
                      e.target.value
                    )
                  }
                />
                <button>
                  Search Help
                </button>
              </div>

              <div className="help-hero-tags">
                <span>Flight Cancellation</span>
                <span>Refund Status</span>
                <span>Hotel Support</span>
                <span>Booking Invoice</span>
              </div>
            </div>

            <div className="help-hero-right">
              <div className="support-highlight-card floating-help-card">
                <span className="support-card-label">
                  24x7 Travel Support
                </span>

                <h3>
                  Need urgent booking help?
                </h3>

                <p>
                  Our support team is available
                  for cancellations, refunds,
                  payment issues and travel
                  assistance.
                </p>

                <div className="support-card-points">
                  <div>
                    <strong>2 min</strong>
                    <span>Avg chat reply</span>
                  </div>
                  <div>
                    <strong>24x7</strong>
                    <span>Travel assistance</span>
                  </div>
                </div>

                <button>
                  Start Live Support
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* QUICK SUPPORT BAR */}
        <section className="quick-support-strip">
          <div className="help-container">
            <div className="quick-support-grid">
              <div className="quick-support-card">
                <div className="qs-icon blue">
                  📞
                </div>
                <div>
                  <h4>Call Support</h4>
                  <p>+91 98765 43210</p>
                </div>
              </div>

              <div className="quick-support-card">
                <div className="qs-icon green">
                  💬
                </div>
                <div>
                  <h4>Live Chat</h4>
                  <p>Available 24x7</p>
                </div>
              </div>

              <div className="quick-support-card">
                <div className="qs-icon orange">
                  📧
                </div>
                <div>
                  <h4>Email Support</h4>
                  <p>support@travelverse.com</p>
                </div>
              </div>

              <div className="quick-support-card dark">
                <div>
                  <h4>Priority Booking Help</h4>
                  <p>
                    Flights • Hotels • Packages
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HELP CATEGORIES */}
        <section className="help-categories-section">
          <div className="help-container">
            <div className="section-heading center">
              <span className="section-badge">
                Support Categories
              </span>
              <h2>
                Popular help topics for travelers
              </h2>
              <p>
                Choose a category to quickly find
                the right support information for
                your booking or account.
              </p>
            </div>

            <div className="help-categories-grid">
              {helpCategories.map(
                (item, index) => (
                  <div
                    className={`help-category-card fade-up delay-${
                      (index % 3) + 1
                    }`}
                    key={item.title}
                  >
                    <div className="help-category-icon">
                      {item.icon}
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <button>
                      Explore Help
                    </button>
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* FAQ + SUPPORT SIDEBAR */}
        <section className="help-main-section">
          <div className="help-container">
            <div className="help-layout">
              {/* LEFT FAQ */}
              <div className="help-left">
                <div className="faq-panel fade-up">
                  <div className="section-heading">
                    <span className="section-badge">
                      FAQs
                    </span>
                    <h2>
                      Frequently asked questions
                    </h2>
                    <p>
                      Find quick answers for the
                      most common booking and
                      travel support issues.
                    </p>
                  </div>

                  <div className="faq-list">
                    {filteredFaqs.length > 0 ? (
                      filteredFaqs.map(
                        (faq, index) => (
                          <div
                            key={index}
                            className={`faq-item ${
                              openFaq === index
                                ? "active"
                                : ""
                            }`}
                          >
                            <button
                              className="faq-question"
                              onClick={() =>
                                setOpenFaq(
                                  openFaq ===
                                    index
                                    ? -1
                                    : index
                                )
                              }
                            >
                              <span>
                                {faq.question}
                              </span>
                              <span className="faq-toggle">
                                {openFaq ===
                                index
                                  ? "−"
                                  : "+"}
                              </span>
                            </button>

                            {openFaq ===
                              index && (
                              <div className="faq-answer">
                                <p>
                                  {
                                    faq.answer
                                  }
                                </p>
                              </div>
                            )}
                          </div>
                        )
                      )
                    ) : (
                      <div className="no-results-box">
                        No matching help results
                        found. Try another keyword.
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* RIGHT SIDEBAR */}
              <aside className="help-right">
                <div className="support-side-card fade-up">
                  <span className="side-label">
                    Need Fast Help?
                  </span>
                  <h3>
                    Connect with TravelVerse
                    Support
                  </h3>
                  <p>
                    For urgent travel issues,
                    payment problems or booking
                    assistance, contact our
                    support team.
                  </p>

                  <div className="support-actions">
                    <button className="primary-support-btn">
                      Start Live Chat
                    </button>
                    <button className="secondary-support-btn">
                      Call Support
                    </button>
                  </div>
                </div>

                <div className="support-side-card dark fade-up delay-1">
                  <span className="side-label light">
                    Booking Support
                  </span>

                  <div className="booking-help-list">
                    <div>
                      <span>Flight Help</span>
                      <strong>24x7 Active</strong>
                    </div>
                    <div>
                      <span>Hotel Help</span>
                      <strong>24x7 Active</strong>
                    </div>
                    <div>
                      <span>Refund Queries</span>
                      <strong>Priority Desk</strong>
                    </div>
                    <div>
                      <span>Package Support</span>
                      <strong>Travel Expert</strong>
                    </div>
                  </div>
                </div>

                <div className="support-side-card fade-up delay-2">
                  <span className="side-label">
                    Popular Support Links
                  </span>

                  <ul className="support-links-list">
                    <li>Check refund status</li>
                    <li>Cancel flight booking</li>
                    <li>Modify hotel reservation</li>
                    <li>Download ticket / invoice</li>
                    <li>Payment failed but amount deducted</li>
                  </ul>

                  <button className="secondary-support-btn full-width">
                    Open My Bookings
                  </button>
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

export default HelpCenter;
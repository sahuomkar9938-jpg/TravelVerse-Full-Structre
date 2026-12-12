import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "../styles/success.css";

function Success() {
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState(null);

  useEffect(() => {
    const savedBooking = localStorage.getItem(
      "travelverseBookingSuccess"
    );

    if (savedBooking) {
      try {
        setBookingData(JSON.parse(savedBooking));
      } catch (error) {
        console.error("Invalid booking success data", error);
      }
    }
  }, []);

  if (!bookingData) {
    return (
      <>
        <Navbar />

        <div className="success-empty-page">
          <div className="success-empty-card">
            <div className="success-empty-icon">🎟️</div>

            <h2>No booking confirmation found</h2>

            <p>
              Your booking confirmation data is not available right now.
              Please complete a booking first.
            </p>

            <button onClick={() => navigate("/")}>
              Back to Home
            </button>
          </div>
        </div>

        <Footer />
      </>
    );
  }

  const { bookingItem, travellerData, pricing, paymentInfo, bookingId, status } =
    bookingData;

  const bookingTitle =
    bookingItem?.hotelName ||
    bookingItem?.packageName ||
    bookingItem?.flightName ||
    bookingItem?.destination ||
    "Travel Booking";

  const bookingType =
    bookingItem?.bookingType || "Travel Booking";

  const amountPaid =
    pricing?.finalAmount || paymentInfo?.amount || 0;

  const paymentMethodLabel = (() => {
    switch (paymentInfo?.paymentMethod) {
      case "upi":
        return "UPI Payment";
      case "card":
        return "Card Payment";
      case "netbanking":
        return "Net Banking";
      case "wallet":
        return "Wallet Payment";
      default:
        return "Online Payment";
    }
  })();

  const handleGoHome = () => {
    navigate("/");
  };

  const handleMyBookings = () => {
    navigate("/bookings");
  };

  return (
    <>
      <Navbar />

      <div className="success-page">
        {/* HERO */}
        <section className="success-hero">
          <div className="success-hero-overlay"></div>

          <div className="success-hero-content">
            <div className="success-checkmark-wrap">
              <div className="success-checkmark">✓</div>
            </div>

            <span className="success-badge">
              Booking Confirmed • Payment Successful • TravelVerse
            </span>

            <h1>Your booking is confirmed</h1>

            <p>
              Thank you for booking with TravelVerse. Your payment has been
              completed successfully and your trip is now confirmed.
            </p>
          </div>
        </section>

        {/* MAIN */}
        <section className="success-main">
          <div className="success-container">
            <div className="success-layout">
              {/* LEFT */}
              <div className="success-left">
                {/* TOP CONFIRM CARD */}
                <div className="success-card success-confirm-card">
                  <div className="success-confirm-top">
                    <div>
                      <span className="success-small-badge">
                        Confirmation Details
                      </span>
                      <h2>{bookingTitle}</h2>
                      <p>{bookingType}</p>
                    </div>

                    <div className="success-status-pill">
                      {status || "Confirmed"}
                    </div>
                  </div>

                  <div className="success-confirm-grid">
                    <div className="success-info-box">
                      <span>Booking ID</span>
                      <strong>{bookingId}</strong>
                    </div>

                    <div className="success-info-box">
                      <span>Destination</span>
                      <strong>
                        {bookingItem?.destination || "—"}
                      </strong>
                    </div>

                    <div className="success-info-box">
                      <span>Amount Paid</span>
                      <strong>
                        ₹{Number(amountPaid).toLocaleString("en-IN")}
                      </strong>
                    </div>

                    <div className="success-info-box">
                      <span>Payment Method</span>
                      <strong>{paymentMethodLabel}</strong>
                    </div>

                    <div className="success-info-box">
                      <span>Travellers</span>
                      <strong>
                        {travellerData?.travellers || "1 Traveller"}
                      </strong>
                    </div>

                    <div className="success-info-box">
                      <span>Booking Type</span>
                      <strong>{bookingType}</strong>
                    </div>
                  </div>
                </div>

                {/* BOOKING SUMMARY */}
                <div className="success-card">
                  <div className="success-section-head">
                    <span>Booking Summary</span>
                    <h2>Your confirmed trip details</h2>
                  </div>

                  <div className="success-booking-summary">
                    <div className="success-booking-image">
                      <img
                        src={
                          bookingItem?.image ||
                          "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1400&auto=format&fit=crop"
                        }
                        alt={bookingTitle}
                      />
                    </div>

                    <div className="success-booking-content">
                      <div className="success-booking-top">
                        <span className="success-booking-type">
                          {bookingType}
                        </span>

                        {bookingItem?.rating && (
                          <span className="success-booking-rating">
                            ⭐ {bookingItem.rating}
                          </span>
                        )}
                      </div>

                      <h3>{bookingTitle}</h3>

                      <p className="success-booking-destination">
                        📍 {bookingItem?.destination || "Selected Destination"}
                      </p>

                      <div className="success-booking-meta">
                        {bookingItem?.duration && (
                          <span>{bookingItem.duration}</span>
                        )}

                        {bookingItem?.hotel && (
                          <span>{bookingItem.hotel}</span>
                        )}

                        {bookingItem?.roomInfo && (
                          <span>{bookingItem.roomInfo}</span>
                        )}

                        {bookingItem?.checkIn && (
                          <span>Check In: {bookingItem.checkIn}</span>
                        )}

                        {bookingItem?.checkOut && (
                          <span>Check Out: {bookingItem.checkOut}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* TRAVELLER DETAILS */}
                <div className="success-card">
                  <div className="success-section-head">
                    <span>Traveller Details</span>
                    <h2>Primary booking contact</h2>
                  </div>

                  <div className="success-traveller-grid">
                    <div className="success-traveller-box">
                      <span>Full Name</span>
                      <strong>
                        {travellerData?.fullName || "—"}
                      </strong>
                    </div>

                    <div className="success-traveller-box">
                      <span>Email Address</span>
                      <strong>
                        {travellerData?.email || "—"}
                      </strong>
                    </div>

                    <div className="success-traveller-box">
                      <span>Phone Number</span>
                      <strong>
                        {travellerData?.phone || "—"}
                      </strong>
                    </div>

                    <div className="success-traveller-box">
                      <span>City</span>
                      <strong>
                        {travellerData?.city || "—"}
                      </strong>
                    </div>

                    <div className="success-traveller-box">
                      <span>Travellers</span>
                      <strong>
                        {travellerData?.travellers || "1 Traveller"}
                      </strong>
                    </div>

                    <div className="success-traveller-box">
                      <span>Special Request</span>
                      <strong>
                        {travellerData?.specialRequest?.trim()
                          ? travellerData.specialRequest
                          : "No special request"}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* PAYMENT BREAKDOWN */}
                <div className="success-card">
                  <div className="success-section-head">
                    <span>Payment Summary</span>
                    <h2>Fare & payment breakdown</h2>
                  </div>

                  <div className="success-price-list">
                    <div className="success-price-row">
                      <span>Base Amount</span>
                      <strong>
                        ₹
                        {Number(pricing?.baseAmount || 0).toLocaleString(
                          "en-IN"
                        )}
                      </strong>
                    </div>

                    <div className="success-price-row">
                      <span>Taxes & Charges</span>
                      <strong>
                        ₹
                        {Number(pricing?.taxes || 0).toLocaleString("en-IN")}
                      </strong>
                    </div>

                    <div className="success-price-row">
                      <span>Convenience Fee</span>
                      <strong>
                        ₹
                        {Number(pricing?.convenienceFee || 0).toLocaleString(
                          "en-IN"
                        )}
                      </strong>
                    </div>

                    {Number(pricing?.discount || 0) > 0 && (
                      <div className="success-price-row discount">
                        <span>Discount</span>
                        <strong>
                          - ₹
                          {Number(pricing?.discount || 0).toLocaleString(
                            "en-IN"
                          )}
                        </strong>
                      </div>
                    )}

                    <div className="success-total-row">
                      <span>Total Paid</span>
                      <strong>
                        ₹
                        {Number(amountPaid).toLocaleString("en-IN")}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT */}
              <aside className="success-right">
                {/* STATUS CARD */}
                <div className="success-side-card">
                  <div className="success-side-top">
                    <span className="success-side-pill">
                      Booking Status
                    </span>
                    <h3>Trip Confirmed</h3>
                  </div>

                  <div className="success-status-list">
                    <div className="success-status-item">
                      <span>✓</span>
                      <p>Payment completed successfully</p>
                    </div>

                    <div className="success-status-item">
                      <span>✓</span>
                      <p>Your booking has been added to My Bookings</p>
                    </div>

                    <div className="success-status-item">
                      <span>✓</span>
                      <p>Booking reference generated and saved</p>
                    </div>
                  </div>
                </div>

                {/* QUICK FACTS */}
                <div className="success-side-card">
                  <div className="success-section-head small">
                    <span>Quick Facts</span>
                    <h2>Booking snapshot</h2>
                  </div>

                  <div className="success-quick-row">
                    <span>Booking ID</span>
                    <strong>{bookingId}</strong>
                  </div>

                  <div className="success-quick-row">
                    <span>Payment Method</span>
                    <strong>{paymentMethodLabel}</strong>
                  </div>

                  <div className="success-quick-row">
                    <span>Status</span>
                    <strong>{status || "Confirmed"}</strong>
                  </div>

                  <div className="success-quick-row">
                    <span>Total Paid</span>
                    <strong>
                      ₹{Number(amountPaid).toLocaleString("en-IN")}
                    </strong>
                  </div>

                  <div className="success-quick-row">
                    <span>Traveller</span>
                    <strong>{travellerData?.fullName || "—"}</strong>
                  </div>
                </div>

                {/* ACTIONS */}
                <div className="success-side-card">
                  <div className="success-section-head small">
                    <span>Next Actions</span>
                    <h2>What do you want to do next?</h2>
                  </div>

                  <div className="success-actions">
                    <button
                      className="success-primary-btn"
                      onClick={handleMyBookings}
                    >
                      Go to My Bookings
                    </button>

                    <button
                      className="success-secondary-btn"
                      onClick={handleGoHome}
                    >
                      Back to Home
                    </button>
                  </div>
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

export default Success;
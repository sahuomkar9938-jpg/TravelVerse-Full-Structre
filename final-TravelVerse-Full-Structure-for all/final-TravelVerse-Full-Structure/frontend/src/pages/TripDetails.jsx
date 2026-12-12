import { useEffect, useMemo, useState } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "../styles/tripdetails.css";

function TripDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [booking, setBooking] = useState(null);

  useEffect(() => {
    const savedBookings = JSON.parse(
      localStorage.getItem("travelverseBookings") ||
        "[]"
    );

    const foundBooking = savedBookings.find(
      (item) => String(item.id) === String(id)
    );

    if (foundBooking) {
      setBooking(foundBooking);
      return;
    }

    const demoBooking = {
      id: id || "TV-1001",
      bookingId: `TV-${id || "1001"}`,
      tripTitle: "Bali Summer Escape",
      type: "Package",
      destination: "Bali, Indonesia",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1400&auto=format&fit=crop",
      status: "Confirmed",
      startDate: "12 Oct 2026",
      endDate: "17 Oct 2026",
      duration: "5 Nights / 6 Days",
      travelers: 2,
      hotelName: "Blue Lagoon Resort Bali",
      roomType: "Deluxe Ocean View Room",
      airline: "IndiGo + Partner Airline",
      departureCity: "Bhubaneswar",
      arrivalCity: "Denpasar",
      departureTime: "08:45 AM",
      arrivalTime: "03:10 PM",
      packageIncludes: [
        "Round-trip flight tickets",
        "Airport transfers",
        "Daily breakfast",
        "3 sightseeing tours",
        "Hotel stay for 5 nights",
      ],
      travelerDetails: [
        {
          name: "Pabitra Panda",
          age: 22,
          gender: "Male",
          passport: "T1234567",
        },
        {
          name: "Travel Companion",
          age: 23,
          gender: "Female",
          passport: "T7654321",
        },
      ],
      payment: {
        amount: 89999,
        taxes: 4999,
        discount: 7000,
        paidVia: "UPI",
        transactionId: "TXN-TV-2026-78421",
        paidOn: "20 Sep 2026",
      },
      timeline: [
        {
          title: "Booking Created",
          date: "20 Sep 2026",
          desc: "Your holiday package booking was created successfully.",
        },
        {
          title: "Payment Confirmed",
          date: "20 Sep 2026",
          desc: "Payment received and booking has been marked as confirmed.",
        },
        {
          title: "Travel Documents Shared",
          date: "25 Sep 2026",
          desc: "Hotel voucher and flight itinerary were shared to your account.",
        },
        {
          title: "Trip Departure",
          date: "12 Oct 2026",
          desc: "Your trip starts from Bhubaneswar airport.",
        },
      ],
      supportMessage:
        "For flight timing changes, hotel modifications or cancellation support, please contact TravelVerse support.",
    };

    setBooking(demoBooking);
  }, [id]);

  const bookingSummary = useMemo(() => {
    if (!booking) return null;

    const baseFare =
      Number(booking?.payment?.amount || 0) -
      Number(booking?.payment?.taxes || 0) +
      Number(booking?.payment?.discount || 0);

    return {
      baseFare,
      taxes: Number(booking?.payment?.taxes || 0),
      discount: Number(booking?.payment?.discount || 0),
      total: Number(booking?.payment?.amount || 0),
    };
  }, [booking]);

  const handleCancelBooking = () => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel || !booking) return;

    const savedBookings = JSON.parse(
      localStorage.getItem("travelverseBookings") ||
        "[]"
    );

    const updatedBookings = savedBookings.map((item) =>
      String(item.id) === String(booking.id)
        ? { ...item, status: "Cancelled" }
        : item
    );

    localStorage.setItem(
      "travelverseBookings",
      JSON.stringify(updatedBookings)
    );

    const existingNotifications = JSON.parse(
      localStorage.getItem(
        "travelverseNotifications"
      ) || "[]"
    );

    const newNotification = {
      id: Date.now(),
      type: "cancellation",
      title: "Booking Cancelled",
      message: `Your booking for ${booking.tripTitle} has been cancelled successfully.`,
      time: "Just now",
      read: false,
    };

    localStorage.setItem(
      "travelverseNotifications",
      JSON.stringify([
        newNotification,
        ...existingNotifications,
      ])
    );

    setBooking((prev) => ({
      ...prev,
      status: "Cancelled",
    }));

    alert("Booking cancelled successfully.");
  };

  if (!booking) {
    return (
      <>
        <Navbar />
        <div className="tripdetails-loading-page">
          <div className="tripdetails-loading-card">
            <h2>Loading trip details...</h2>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="tripdetails-page">
        {/* HERO */}
        <section className="tripdetails-hero">
          <div className="tripdetails-hero-overlay"></div>

          <div className="tripdetails-hero-content">
            <div className="tripdetails-hero-left">
              <span className="tripdetails-badge">
                Booking Details • Travel Itinerary •
                TravelVerse
              </span>

              <h1>{booking.tripTitle}</h1>

              <p>
                Review your booking summary, traveler
                details, hotel stay, travel timeline
                and payment information from one place.
              </p>

              <div className="tripdetails-hero-meta">
                <span>{booking.destination}</span>
                <span>{booking.duration}</span>
                <span>{booking.travelers} Travelers</span>
              </div>
            </div>

            <div className="tripdetails-status-box">
              <span className="status-label">
                Booking Status
              </span>

              <h3
                className={`status-text ${booking.status
                  .toLowerCase()
                  .replace(/\s/g, "-")}`}
              >
                {booking.status}
              </h3>

              <p>Booking ID: {booking.bookingId}</p>
            </div>
          </div>
        </section>

        {/* MAIN */}
        <section className="tripdetails-main">
          <div className="tripdetails-container">
            {/* TOP ACTIONS */}
            <div className="tripdetails-top-actions">
              <button
                className="tripdetails-back-btn"
                onClick={() => navigate("/bookings")}
              >
                ← Back to Bookings
              </button>

              <div className="tripdetails-action-right">
                <button
                  className="tripdetails-secondary-btn"
                  onClick={() => window.print()}
                >
                  Download / Print
                </button>

                {booking.status !== "Cancelled" && (
                  <button
                    className="tripdetails-danger-btn"
                    onClick={handleCancelBooking}
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            </div>

            {/* GRID */}
            <div className="tripdetails-layout">
              {/* LEFT */}
              <div className="tripdetails-left">
                {/* TRIP OVERVIEW */}
                <div className="tripdetails-card">
                  <div className="tripdetails-section-head">
                    <span>Trip Overview</span>
                    <h2>Your itinerary summary</h2>
                  </div>

                  <div className="tripdetails-overview-grid">
                    <div className="tripdetails-image-box">
                      <img
                        src={booking.image}
                        alt={booking.tripTitle}
                      />
                    </div>

                    <div className="tripdetails-overview-info">
                      <div className="tripdetails-info-row">
                        <h4>Destination</h4>
                        <p>{booking.destination}</p>
                      </div>

                      <div className="tripdetails-info-row">
                        <h4>Trip Type</h4>
                        <p>{booking.type}</p>
                      </div>

                      <div className="tripdetails-info-row">
                        <h4>Travel Dates</h4>
                        <p>
                          {booking.startDate} -{" "}
                          {booking.endDate}
                        </p>
                      </div>

                      <div className="tripdetails-info-row">
                        <h4>Duration</h4>
                        <p>{booking.duration}</p>
                      </div>

                      <div className="tripdetails-info-row">
                        <h4>Travelers</h4>
                        <p>{booking.travelers}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* HOTEL + FLIGHT */}
                <div className="tripdetails-double-grid">
                  <div className="tripdetails-card">
                    <div className="tripdetails-section-head small">
                      <span>Hotel Stay</span>
                      <h2>Accommodation details</h2>
                    </div>

                    <div className="tripdetails-info-stack">
                      <div className="tripdetails-info-row">
                        <h4>Hotel Name</h4>
                        <p>{booking.hotelName}</p>
                      </div>

                      <div className="tripdetails-info-row">
                        <h4>Room Type</h4>
                        <p>{booking.roomType}</p>
                      </div>

                      <div className="tripdetails-info-row">
                        <h4>Stay Dates</h4>
                        <p>
                          {booking.startDate} -{" "}
                          {booking.endDate}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="tripdetails-card">
                    <div className="tripdetails-section-head small">
                      <span>Flight Details</span>
                      <h2>Journey information</h2>
                    </div>

                    <div className="tripdetails-info-stack">
                      <div className="tripdetails-info-row">
                        <h4>Airline</h4>
                        <p>{booking.airline}</p>
                      </div>

                      <div className="tripdetails-info-row">
                        <h4>Route</h4>
                        <p>
                          {booking.departureCity} →{" "}
                          {booking.arrivalCity}
                        </p>
                      </div>

                      <div className="tripdetails-info-row">
                        <h4>Departure / Arrival</h4>
                        <p>
                          {booking.departureTime} /{" "}
                          {booking.arrivalTime}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* PACKAGE INCLUSIONS */}
                <div className="tripdetails-card">
                  <div className="tripdetails-section-head">
                    <span>Package Inclusions</span>
                    <h2>What’s included in your trip</h2>
                  </div>

                  <div className="tripdetails-includes-list">
                    {booking.packageIncludes?.map(
                      (item, index) => (
                        <div
                          className="tripdetails-include-item"
                          key={index}
                        >
                          <span>✓</span>
                          <p>{item}</p>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* TRAVELLERS */}
                <div className="tripdetails-card">
                  <div className="tripdetails-section-head">
                    <span>Traveler Details</span>
                    <h2>Passenger / traveler information</h2>
                  </div>

                  <div className="tripdetails-travelers-grid">
                    {booking.travelerDetails?.map(
                      (traveler, index) => (
                        <div
                          className="tripdetails-traveler-card"
                          key={index}
                        >
                          <h3>{traveler.name}</h3>
                          <p>
                            <strong>Age:</strong>{" "}
                            {traveler.age}
                          </p>
                          <p>
                            <strong>Gender:</strong>{" "}
                            {traveler.gender}
                          </p>
                          <p>
                            <strong>Passport:</strong>{" "}
                            {traveler.passport}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* TIMELINE */}
                <div className="tripdetails-card">
                  <div className="tripdetails-section-head">
                    <span>Trip Timeline</span>
                    <h2>Booking and journey milestones</h2>
                  </div>

                  <div className="tripdetails-timeline">
                    {booking.timeline?.map(
                      (step, index) => (
                        <div
                          className="tripdetails-timeline-item"
                          key={index}
                        >
                          <div className="timeline-dot"></div>

                          <div className="timeline-content">
                            <div className="timeline-top">
                              <h3>{step.title}</h3>
                              <span>{step.date}</span>
                            </div>
                            <p>{step.desc}</p>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* RIGHT */}
              <aside className="tripdetails-right">
                {/* PAYMENT */}
                <div className="tripdetails-card sticky-card">
                  <div className="tripdetails-section-head small">
                    <span>Payment Summary</span>
                    <h2>Fare breakdown</h2>
                  </div>

                  <div className="tripdetails-summary-list">
                    <div className="summary-row">
                      <span>Base Fare</span>
                      <strong>
                        ₹
                        {bookingSummary?.baseFare?.toLocaleString()}
                      </strong>
                    </div>

                    <div className="summary-row">
                      <span>Taxes & Fees</span>
                      <strong>
                        ₹
                        {bookingSummary?.taxes?.toLocaleString()}
                      </strong>
                    </div>

                    <div className="summary-row discount">
                      <span>Discount</span>
                      <strong>
                        - ₹
                        {bookingSummary?.discount?.toLocaleString()}
                      </strong>
                    </div>

                    <div className="summary-row total">
                      <span>Total Paid</span>
                      <strong>
                        ₹
                        {bookingSummary?.total?.toLocaleString()}
                      </strong>
                    </div>
                  </div>

                  <div className="tripdetails-payment-meta">
                    <p>
                      <strong>Paid Via:</strong>{" "}
                      {booking.payment?.paidVia}
                    </p>
                    <p>
                      <strong>Transaction ID:</strong>{" "}
                      {booking.payment?.transactionId}
                    </p>
                    <p>
                      <strong>Paid On:</strong>{" "}
                      {booking.payment?.paidOn}
                    </p>
                  </div>
                </div>

                {/* SUPPORT */}
                <div className="tripdetails-card">
                  <div className="tripdetails-section-head small">
                    <span>Support</span>
                    <h2>Need help with this trip?</h2>
                  </div>

                  <p className="tripdetails-support-text">
                    {booking.supportMessage}
                  </p>

                  <div className="tripdetails-support-actions">
                    <button
                      className="tripdetails-primary-btn"
                      onClick={() => navigate("/contact")}
                    >
                      Contact Support
                    </button>

                    <button
                      className="tripdetails-secondary-btn full"
                      onClick={() =>
                        navigate("/help-center")
                      }
                    >
                      Open Help Center
                    </button>
                  </div>
                </div>

                {/* QUICK LINKS */}
                <div className="tripdetails-card">
                  <div className="tripdetails-section-head small">
                    <span>Quick Links</span>
                    <h2>More travel actions</h2>
                  </div>

                  <div className="tripdetails-quick-links">
                    <button
                      onClick={() =>
                        navigate("/notifications")
                      }
                    >
                      Notifications
                    </button>

                    <button
                      onClick={() => navigate("/offers")}
                    >
                      Offers & Coupons
                    </button>

                    <button
                      onClick={() =>
                        navigate("/destinations")
                      }
                    >
                      Explore Destinations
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

export default TripDetails;
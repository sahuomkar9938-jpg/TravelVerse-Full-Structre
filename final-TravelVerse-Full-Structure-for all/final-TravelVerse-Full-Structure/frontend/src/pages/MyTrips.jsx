import { getHotelById } from "../services/hotelService";
import { getFlightById } from "../services/flightService";
import { getPackageById } from "../services/packageService";
import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  getBookings,
  cancelBooking,
} from "../services/bookingService";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "../styles/mytrips.css";

function MyTrips() {
  const [activeTab, setActiveTab] =
    useState("All");

  // const bookings = [
  //   {
  //     id: "TV-FL-1042",
  //     type: "Flight",
  //     title: "Bengaluru → Goa",
  //     subTitle: "Round Trip • Indigo",
  //     traveler: "Pabitra Panda",
  //     date: "24 Jun 2026",
  //     amount: "₹12,499",
  //     status: "Upcoming",
  //     image:
  //       "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1400&auto=format&fit=crop",
  //     location: "Goa, India",
  //     details:
  //       "Departure 08:40 AM • Return 29 Jun • 2 Travelers",
  //   },
  //   {
  //     id: "TV-HT-2218",
  //     type: "Hotel",
  //     title: "Sea Breeze Resort",
  //     subTitle: "4 Star Hotel • Breakfast Included",
  //     traveler: "Pabitra Panda",
  //     date: "25 Jun 2026",
  //     amount: "₹18,999",
  //     status: "Upcoming",
  //     image:
  //       "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1400&auto=format&fit=crop",
  //     location: "North Goa, India",
  //     details:
  //       "3 Nights • Deluxe Sea View Room • Free Cancellation",
  //   },
  //   {
  //     id: "TV-PK-9321",
  //     type: "Package",
  //     title: "Bali Summer Escape",
  //     subTitle: "Flights + Hotel + Sightseeing",
  //     traveler: "Pabitra Panda",
  //     date: "15 May 2026",
  //     amount: "₹59,999",
  //     status: "Completed",
  //     image:
  //       "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400&auto=format&fit=crop",
  //     location: "Bali, Indonesia",
  //     details:
  //       "5 Nights • Airport Transfer • Guided Tours Included",
  //   },
  //   {
  //     id: "TV-FL-7784",
  //     type: "Flight",
  //     title: "Chennai → Dubai",
  //     subTitle: "One Way • Emirates",
  //     traveler: "Pabitra Panda",
  //     date: "10 Apr 2026",
  //     amount: "₹28,400",
  //     status: "Cancelled",
  //     image:
  //       "https://images.unsplash.com/photo-1517479149777-5f3b1511d5ad?q=80&w=1400&auto=format&fit=crop",
  //     location: "Dubai, UAE",
  //     details:
  //       "Cancelled before departure • Refund in process",
  //   },
  //   {
  //     id: "TV-HT-3389",
  //     type: "Hotel",
  //     title: "Royal Palm Suites",
  //     subTitle: "Luxury Stay • Free Breakfast",
  //     traveler: "Pabitra Panda",
  //     date: "08 Mar 2026",
  //     amount: "₹14,200",
  //     status: "Completed",
  //     image:
  //       "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1400&auto=format&fit=crop",
  //     location: "Jaipur, India",
  //     details:
  //       "2 Nights • King Suite • Couple Stay",
  //   },
  //   {
  //     id: "TV-PK-5520",
  //     type: "Package",
  //     title: "Dubai Family Holiday",
  //     subTitle: "Flights + Hotel + Desert Safari",
  //     traveler: "Pabitra Panda",
  //     date: "20 Jul 2026",
  //     amount: "₹89,999",
  //     status: "Upcoming",
  //     image:
  //       "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1400&auto=format&fit=crop",
  //     location: "Dubai, UAE",
  //     details:
  //       "6 Days • Burj Khalifa + Safari + Marina Cruise",
  //   },
  // ];

  const [bookings, setBookings] =
  useState([]);

const [loading, setLoading] =
  useState(true);

  useEffect(() => {
  loadBookings();
}, []);

const loadBookings = async () => {
  try {
    setLoading(true);

    const data = await getBookings();

    const enrichedBookings = await Promise.all(
  data.map(async (booking) => {
    try {
      if (booking.hotelId) {
        const hotel = await getHotelById(booking.hotelId);

        return {
          ...booking,
          image: hotel.image,
          bookingTitle: hotel.name,
          destination: `${hotel.area}, ${hotel.city}`,
          amount: hotel.price,
        };
      }

      if (booking.flightId) {
        const flight = await getFlightById(booking.flightId);

        return {
          ...booking,
          image: flight.image,
          bookingTitle: `${flight.airline} ${flight.flightNumber}`,
          destination: `${flight.fromCity} → ${flight.toCity}`,
          amount: flight.price,
        };
      }

      if (booking.packageId) {
        const pkg = await getPackageById(booking.packageId);

        return {
          ...booking,
          image: pkg.image,
          bookingTitle: pkg.title,
          destination: pkg.destination,
          amount: pkg.price,
        };
      }

      return booking;
    } catch (e) {
      console.error(e);
      return booking;
    }
  })
);

   const formatted = enrichedBookings.map((booking) => ({
  id: booking.bookingCode || booking.id,

  bookingId: booking.id,

  type: booking.bookingType || "PACKAGE",

  title:
    booking.bookingTitle ||
    booking.itemName ||
    "Travel Booking",

  subTitle:
    booking.destination ||
    booking.city ||
    "",

  traveler:
    booking.customerName ||
    booking.user?.fullName ||
    "Traveler",

  date:
    booking.travelDate ||
    booking.createdAt?.substring(0, 10) ||
    "",

  amount: `₹${Number(
    booking.amount ?? 0
  ).toLocaleString("en-IN")}`,

  status:
    booking.bookingStatus ||
    "CONFIRMED",

  image:
    booking.itemImage ||
    booking.image ||
    "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1400&auto=format&fit=crop",

  location:
    booking.destination ||
    booking.city ||
    "",

  details:
    booking.notes ||
    booking.specialRequests ||
    "",
}));
    setBookings(formatted);
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
};

  const tabs = [
    "All",
    "Flight",
    "Hotel",
    "Package",
  ];

  const filteredBookings = useMemo(() => {
    if (activeTab === "All") return bookings;
    return bookings.filter(
      (booking) => booking.type === activeTab
    );
 }, [activeTab, bookings]);

  const upcomingCount = bookings.filter(
  (item) => item.status === "CONFIRMED"
).length;

const completedCount = bookings.filter(
  (item) => item.status === "COMPLETED"
).length;

const cancelledCount = bookings.filter(
  (item) => item.status === "CANCELLED"
).length;

const getStatusClass = (status) => {
  if (status === "CONFIRMED")
    return "status-upcoming";

  if (status === "COMPLETED")
    return "status-completed";

  return "status-cancelled";
};

const handleCancelBooking = async (bookingId) => {
  const confirmCancel = window.confirm(
    "Are you sure you want to cancel this booking?"
  );

  if (!confirmCancel) return;

  try {
    await cancelBooking(bookingId);

    alert("Booking cancelled successfully.");

    await loadBookings();
  } catch (error) {
    console.error(error);

    alert("Failed to cancel booking.");
  }
};

  return (
    <>
      <Navbar />

      <div className="mytrips-page">
        {/* HERO */}
        <section className="mytrips-hero">
          <div className="mytrips-hero-overlay"></div>

          <div className="mytrips-hero-content">
            <div className="mytrips-hero-left">
              <span className="mytrips-badge">
                TravelVerse Booking Center
              </span>

              <h1>
                Manage your trips,
                <br />
                bookings & travel plans
              </h1>

              <p>
                View upcoming flights, hotel
                stays, holiday packages,
                cancellations and completed trips
                — all in one professional booking
                dashboard.
              </p>

              <div className="hero-mini-info">
                <div className="hero-mini-card">
                  <strong>
                    {bookings.length}
                  </strong>
                  <span>Total Bookings</span>
                </div>

                <div className="hero-mini-card">
                  <strong>
                    {upcomingCount}
                  </strong>
                  <span>Upcoming Trips</span>
                </div>

                <div className="hero-mini-card">
                  <strong>₹8,450</strong>
                  <span>Total Savings</span>
                </div>
              </div>
            </div>

            <div className="mytrips-hero-right">
              <div className="mytrips-hero-card floating-card">
                <span className="hero-card-label">
                  Next Upcoming Trip
                </span>

                <h3>Goa Summer Getaway</h3>

                <p>
                  Flight + hotel bookings are
                  confirmed for your next trip.
                </p>

                <div className="hero-card-trip-meta">
                  <div>
                    <span>Travel Date</span>
                    <strong>24 Jun 2026</strong>
                  </div>

                  <div>
                    <span>Status</span>
                    <strong>Confirmed</strong>
                  </div>
                </div>

                <button>
                  View Trip Details
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SUMMARY CARDS */}
        <section className="mytrips-summary-section">
          <div className="mytrips-container">
            <div className="summary-grid">
              <div className="summary-card">
                <div className="summary-icon blue">
                  ✈️
                </div>
                <div>
                  <h3>{upcomingCount}</h3>
                  <p>Upcoming Trips</p>
                </div>
              </div>

              <div className="summary-card">
                <div className="summary-icon green">
                  ✅
                </div>
                <div>
                  <h3>{completedCount}</h3>
                  <p>Completed Bookings</p>
                </div>
              </div>

              <div className="summary-card">
                <div className="summary-icon red">
                  ❌
                </div>
                <div>
                  <h3>{cancelledCount}</h3>
                  <p>Cancelled Trips</p>
                </div>
              </div>

              <div className="summary-card dark">
                <div>
                  <h3>₹8,450</h3>
                  <p>Saved via Offers</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MAIN CONTENT */}
        <section className="mytrips-main-section">
          <div className="mytrips-container">
            <div className="mytrips-layout">
              {/* LEFT */}
              <div className="mytrips-left">
                <div className="trips-panel fade-in-up">
                  <div className="trips-panel-top">
                    <div>
                      <span className="panel-badge">
                        My Bookings
                      </span>
                      <h2>
                        Your Trips & Booking
                        History
                      </h2>
                      <p>
                        Filter your flight, hotel
                        and holiday package
                        bookings.
                      </p>
                    </div>
                  </div>

                  <div className="booking-tabs">
                    {tabs.map((tab) => (
                      <button
                        key={tab}
                        className={
                          activeTab === tab
                            ? "active"
                            : ""
                        }
                        onClick={() =>
                          setActiveTab(tab)
                        }
                      >
                        {tab === "All"
                          ? "All Bookings"
                          : `${tab}s`}
                      </button>
                    ))}
                  </div>

                  <div className="bookings-list">

  {loading ? (
    <div
      style={{
        textAlign: "center",
        padding: "40px",
      }}
    >
      Loading Bookings...
    </div>
  ) : filteredBookings.length === 0 ? (
    <div
      style={{
        textAlign: "center",
        padding: "40px",
      }}
    >
      No Bookings Found
    </div>
  ) : (

    filteredBookings.map(
                      (booking, index) => (
                        <div
                          key={booking.id}
                          className={`booking-card fade-in-up delay-${
                            (index % 3) + 1
                          }`}
                        >
                          <div className="booking-image-wrap">
                            <img
                              src={booking.image}
                              alt={booking.title}
                            />
                            <span className="booking-type-badge">
                              {booking.type}
                            </span>
                          </div>

                          <div className="booking-content">
                            <div className="booking-content-top">
                              <div>
                                <h3>
                                  {
                                    booking.title
                                  }
                                </h3>
                                <h4>
                                  {
                                    booking.subTitle
                                  }
                                </h4>
                              </div>

                              <span
                                className={`booking-status ${getStatusClass(
                                  booking.status
                                )}`}
                              >
                                {
                                  booking.status
                                }
                              </span>
                            </div>

                            <div className="booking-meta-grid">
                              <div>
                                <span>
                                  Booking ID
                                </span>
                                <strong>
                                  {
                                    booking.id
                                  }
                                </strong>
                              </div>

                              <div>
                                <span>
                                  Traveler
                                </span>
                                <strong>
                                  {
                                    booking.traveler
                                  }
                                </strong>
                              </div>

                              <div>
                                <span>
                                  Travel Date
                                </span>
                                <strong>
                                  {
                                    booking.date
                                  }
                                </strong>
                              </div>

                              <div>
                                <span>
                                  Amount Paid
                                </span>
                                <strong>
                                  {
                                    booking.amount
                                  }
                                </strong>
                              </div>
                            </div>

                            <div className="booking-extra-info">
                              <p>
                                📍{" "}
                                {
                                  booking.location
                                }
                              </p>
                              <p>
                                {
                                  booking.details
                                }
                              </p>
                            </div>

                            <div className="booking-actions">
                              <button className="primary-btn">
                                View Details
                              </button>

                              <button className="secondary-btn">
                                Download Ticket
                              </button>

                              {booking.status === "CONFIRMED" && (
                                <button
  className="danger-btn"
  onClick={() =>
    handleCancelBooking(booking.bookingId)
  }
>
  Cancel Booking
</button>
                              )}
                            </div>
                          </div>
                        </div>
                      )
                                       )
                  )}

                </div>
                </div>
              </div>

              {/* RIGHT */}
              <aside className="mytrips-right">
                <div className="sidebar-card fade-in-up">
                  <span className="sidebar-label">
                    Upcoming Reminder
                  </span>
                  <h3>
                    Check-in for Goa flight opens
                    soon
                  </h3>
                  <p>
                    Your next flight check-in will
                    open 24 hours before departure.
                    Keep documents ready.
                  </p>
                  <button>
                    View Flight Booking
                  </button>
                </div>

                <div className="sidebar-card dark fade-in-up delay-1">
                  <span className="sidebar-label light-text">
                    Travel Summary
                  </span>

                  <div className="travel-summary-list">
                    <div>
                      <span>Total Flights</span>
                      <strong>2</strong>
                    </div>
                    <div>
                      <span>Total Hotels</span>
                      <strong>2</strong>
                    </div>
                    <div>
                      <span>Total Packages</span>
                      <strong>2</strong>
                    </div>
                    <div>
                      <span>Offer Savings</span>
                      <strong>₹8,450</strong>
                    </div>
                  </div>
                </div>

                <div className="sidebar-card fade-in-up delay-2">
                  <span className="sidebar-label">
                    Need Help?
                  </span>
                  <h3>Support & Trip Assistance</h3>
                  <ul className="help-list">
                    <li>
                      Flight cancellation support
                    </li>
                    <li>
                      Hotel booking modifications
                    </li>
                    <li>
                      Refund & payment queries
                    </li>
                    <li>
                      Trip insurance & travel help
                    </li>
                  </ul>
                  <button>
                    Contact Support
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

export default MyTrips;
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "../styles/notifications.css";

function Notifications() {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState(
    []
  );
  const [activeFilter, setActiveFilter] =
    useState("all");

  useEffect(() => {
    const savedNotifications =
      localStorage.getItem(
        "travelverseNotifications"
      );

    if (savedNotifications) {
      try {
        const parsed = JSON.parse(
          savedNotifications
        );

        if (Array.isArray(parsed)) {
          setNotifications(parsed);
          return;
        }
      } catch (error) {
        console.error(
          "Invalid notifications data",
          error
        );
      }
    }

    const demoNotifications = [
      {
        id: 1,
        type: "booking",
        title: "Booking Confirmed",
        message:
          "Your Bali holiday package booking has been confirmed successfully.",
        time: "2 hours ago",
        read: false,
      },
      {
        id: 2,
        type: "payment",
        title: "Payment Successful",
        message:
          "Payment of ₹49,999 has been received for your Dubai package booking.",
        time: "5 hours ago",
        read: false,
      },
      {
        id: 3,
        type: "offer",
        title: "Special Offer for You",
        message:
          "Get up to 25% off on selected beach destinations and premium hotels this weekend.",
        time: "1 day ago",
        read: true,
      },
      {
        id: 4,
        type: "cancellation",
        title: "Cancellation Processed",
        message:
          "Your hotel booking cancellation request has been processed successfully.",
        time: "2 days ago",
        read: true,
      },
      {
        id: 5,
        type: "travel",
        title: "Trip Reminder",
        message:
          "Your Goa trip starts tomorrow. Please review your booking details before departure.",
        time: "3 days ago",
        read: false,
      },
    ];

    localStorage.setItem(
      "travelverseNotifications",
      JSON.stringify(demoNotifications)
    );
    setNotifications(demoNotifications);
  }, []);

  const filteredNotifications = useMemo(() => {
    if (activeFilter === "all")
      return notifications;

    if (activeFilter === "unread") {
      return notifications.filter(
        (item) => !item.read
      );
    }

    return notifications.filter(
      (item) => item.type === activeFilter
    );
  }, [notifications, activeFilter]);

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  const bookingCount = notifications.filter(
    (item) => item.type === "booking"
  ).length;

  const paymentCount = notifications.filter(
    (item) => item.type === "payment"
  ).length;

  const offerCount = notifications.filter(
    (item) => item.type === "offer"
  ).length;

  const saveNotifications = (updatedData) => {
    setNotifications(updatedData);
    localStorage.setItem(
      "travelverseNotifications",
      JSON.stringify(updatedData)
    );
  };

  const toggleReadStatus = (id) => {
    const updated = notifications.map((item) =>
      item.id === id
        ? { ...item, read: !item.read }
        : item
    );

    saveNotifications(updated);
  };

  const markAllAsRead = () => {
    const updated = notifications.map((item) => ({
      ...item,
      read: true,
    }));

    saveNotifications(updated);
  };

  const clearAllNotifications = () => {
    const confirmClear = window.confirm(
      "Are you sure you want to clear all notifications?"
    );

    if (!confirmClear) return;

    saveNotifications([]);
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case "booking":
        return "📘";
      case "payment":
        return "💳";
      case "offer":
        return "🎁";
      case "cancellation":
        return "❌";
      case "travel":
        return "✈️";
      default:
        return "🔔";
    }
  };

  return (
    <>
      <Navbar />

      <div className="notifications-page">
        {/* HERO */}
        <section className="notifications-hero">
          <div className="notifications-hero-overlay"></div>

          <div className="notifications-hero-content">
            <span className="notifications-badge">
              Alerts • Booking Updates • TravelVerse
            </span>

            <h1>Stay updated with every travel activity</h1>

            <p>
              Track booking confirmations, payment
              updates, cancellations, travel reminders
              and exclusive offers from one clean
              notification dashboard.
            </p>
          </div>
        </section>

        {/* MAIN */}
        <section className="notifications-main">
          <div className="notifications-container">
            {/* STATS */}
            <div className="notifications-stats-grid">
              <div className="notifications-stat-card">
                <div className="notifications-stat-icon">
                  🔔
                </div>
                <div>
                  <h3>{notifications.length}</h3>
                  <p>Total Notifications</p>
                </div>
              </div>

              <div className="notifications-stat-card">
                <div className="notifications-stat-icon red">
                  🟠
                </div>
                <div>
                  <h3>{unreadCount}</h3>
                  <p>Unread Alerts</p>
                </div>
              </div>

              <div className="notifications-stat-card">
                <div className="notifications-stat-icon blue">
                  📘
                </div>
                <div>
                  <h3>{bookingCount}</h3>
                  <p>Booking Updates</p>
                </div>
              </div>

              <div className="notifications-stat-card">
                <div className="notifications-stat-icon green">
                  💳
                </div>
                <div>
                  <h3>{paymentCount + offerCount}</h3>
                  <p>Payments & Offers</p>
                </div>
              </div>
            </div>

            {/* TOOLBAR */}
            <div className="notifications-toolbar">
              <div className="notifications-filter-group">
                <button
                  className={
                    activeFilter === "all"
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setActiveFilter("all")
                  }
                >
                  All
                </button>

                <button
                  className={
                    activeFilter === "unread"
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setActiveFilter("unread")
                  }
                >
                  Unread
                </button>

                <button
                  className={
                    activeFilter === "booking"
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setActiveFilter("booking")
                  }
                >
                  Booking
                </button>

                <button
                  className={
                    activeFilter === "payment"
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setActiveFilter("payment")
                  }
                >
                  Payment
                </button>

                <button
                  className={
                    activeFilter === "offer"
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setActiveFilter("offer")
                  }
                >
                  Offers
                </button>

                <button
                  className={
                    activeFilter ===
                    "cancellation"
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setActiveFilter(
                      "cancellation"
                    )
                  }
                >
                  Cancellation
                </button>
              </div>

              <div className="notifications-toolbar-actions">
                <button
                  className="mark-read-btn"
                  onClick={markAllAsRead}
                  disabled={notifications.length === 0}
                >
                  Mark All Read
                </button>

                <button
                  className="clear-all-btn"
                  onClick={clearAllNotifications}
                  disabled={notifications.length === 0}
                >
                  Clear All
                </button>
              </div>
            </div>

            {/* CONTENT */}
            {filteredNotifications.length === 0 ? (
              <div className="notifications-empty-card">
                <div className="notifications-empty-icon">
                  🔔
                </div>

                <h2>No notifications found</h2>

                <p>
                  {notifications.length === 0
                    ? "You don’t have any notifications right now. Booking updates, payment alerts and travel reminders will appear here."
                    : "No notification matched your selected filter. Try another filter to view more alerts."}
                </p>

                {notifications.length === 0 ? (
                  <button
                    onClick={() =>
                      navigate("/destinations")
                    }
                  >
                    Explore Trips
                  </button>
                ) : (
                  <button
                    onClick={() =>
                      setActiveFilter("all")
                    }
                  >
                    Show All Notifications
                  </button>
                )}
              </div>
            ) : (
              <div className="notifications-list">
                {filteredNotifications.map((item) => (
                  <div
                    key={item.id}
                    className={`notification-card ${
                      !item.read
                        ? "notification-unread"
                        : ""
                    }`}
                  >
                    <div className="notification-left">
                      <div className="notification-icon">
                        {getNotificationIcon(
                          item.type
                        )}
                      </div>
                    </div>

                    <div className="notification-content">
                      <div className="notification-top">
                        <div>
                          <div className="notification-badges">
                            <span className="notification-type">
                              {item.type}
                            </span>

                            {!item.read && (
                              <span className="notification-new">
                                New
                              </span>
                            )}
                          </div>

                          <h3>{item.title}</h3>
                        </div>

                        <span className="notification-time">
                          {item.time}
                        </span>
                      </div>

                      <p>{item.message}</p>

                      <div className="notification-actions">
                        <button
                          className="notification-action-btn"
                          onClick={() =>
                            toggleReadStatus(item.id)
                          }
                        >
                          {item.read
                            ? "Mark as Unread"
                            : "Mark as Read"}
                        </button>

                        <button
                          className="notification-view-btn"
                          onClick={() =>
                            navigate("/bookings")
                          }
                        >
                          View Bookings
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}

export default Notifications;
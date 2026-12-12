import { useEffect, useMemo, useState } from "react";
import {
  getAllBookings,
  updateBookingStatus,
  deleteBooking,
} from "../services/bookingService";

import "../styles/adminBookings.css";

function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState("ALL");

 const loadBookings = async () => {
  try {
    setLoading(true);

    const data = (await getAllBookings()) || [];

    setBookings(data);

  } catch (err) {
    console.error(err);

  } finally {
    setLoading(false);
  }
};

 useEffect(() => {
  loadBookings();
}, []);

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const keyword = search.toLowerCase();

      const matchSearch =
        (booking.bookingTitle|| "")
          .toLowerCase()
          .includes(keyword) ||
        (booking.customerName || "")
          .toLowerCase()
          .includes(keyword) ||
        (booking.email || "")
          .toLowerCase()
          .includes(keyword);

      const status =
        booking.bookingStatus ||
        booking.status ||
        "";

      const matchStatus =
        statusFilter === "ALL"
          ? true
          : status === statusFilter;

      return (
        matchSearch && matchStatus
      );
    });
  }, [
    bookings,
    search,
    statusFilter,
  ]);

 const changeStatus = async (
  id,
  status
) => {

  try {

    const booking = bookings.find(
      (b) => b.id === id
    );

    await updateBookingStatus(
      id,
      {
        ...booking,
        bookingStatus: status,
      }
    );

   await loadBookings();

  } catch (err) {

    console.error(err);

  }

};

 const changePayment = async (
  id,
  paymentStatus
) => {

  try {

    const booking = bookings.find(
      (b) => b.id === id
    );

    await updateBookingStatus(
      id,
      {
        ...booking,
        paymentStatus,
      }
    );

    await loadBookings();

  } catch (err) {

    console.error(err);

  }

};

  const removeBooking = async (id) => {
    const ok = window.confirm(
      "Delete this booking?"
    );

    if (!ok) return;

    await deleteBooking(id);

    await loadBookings();
  };
    const totalBookings = bookings.length;

  const confirmedBookings = bookings.filter(
    (booking) =>
      (booking.bookingStatus ||
        booking.status) === "Confirmed" ||
      (booking.bookingStatus ||
        booking.status) === "CONFIRMED"
  ).length;

  const cancelledBookings = bookings.filter(
    (booking) =>
      (booking.bookingStatus ||
        booking.status) === "Cancelled" ||
      (booking.bookingStatus ||
        booking.status) === "CANCELLED"
  ).length;

  const totalRevenue = bookings.reduce(
    (sum, booking) =>
      sum +
      Number(
        booking.amount ||
          booking.price ||
          0
      ),
    0
  );

  return (
    <main className="admin-bookings-page">

    <div className="admin-bookings-hero">

  <div className="hero-left">

    <span className="hero-badge">
      TravelVerse Admin
    </span>

    <h1>
      Booking Management
    </h1>

    <p>
      Manage customer bookings,
      monitor revenue, update
      booking status and handle
      travel reservations from
      one professional dashboard.
    </p>

  </div>

  <div className="hero-right">

    <div className="hero-stat-card blue">

      <h2>{totalBookings}</h2>

      <span>
        Total Bookings
      </span>

    </div>

    <div className="hero-stat-card green">

      <h2>
        {confirmedBookings}
      </h2>

      <span>
        Confirmed
      </span>

    </div>

    <div className="hero-stat-card red">

      <h2>
        {cancelledBookings}
      </h2>

      <span>
        Cancelled
      </span>

    </div>

    <div className="hero-stat-card purple">

      <h2>
        ₹
        {totalRevenue.toLocaleString()}
      </h2>

      <span>
        Revenue
      </span>

    </div>

  </div>

</div>

      <div className="admin-bookings-toolbar">

  <div className="toolbar-left">

    <input
      type="text"
      placeholder="🔍 Search customer, booking..."
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
    />

  </div>

  <div className="toolbar-right">

    <select
      value={statusFilter}
      onChange={(e) =>
        setStatusFilter(e.target.value)
      }
    >
      <option value="ALL">
        All Bookings
      </option>

      <option value="CONFIRMED">
        Confirmed
      </option>

      <option value="CANCELLED">
        Cancelled
      </option>

    </select>

    <button
      className="export-btn"
    >
      📄 Export
    </button>

  </div>

</div>
            {loading ? (
        <div className="admin-loading">
          Loading bookings...
        </div>
      ) : filteredBookings.length === 0 ? (
        <div className="admin-empty">
          No bookings found.
        </div>
      ) : (
        <div className="admin-bookings-table">

          <table>

            <thead>
              <tr>
                <th>ID</th>
<th>Traveller</th>
<th>Trip</th>
<th>Amount</th>
<th>Status</th>
<th>Payment</th>
<th>Manage</th>
              </tr>
            </thead>

            <tbody>

              {filteredBookings.map((booking) => {

                const bookingStatus =
                  booking.bookingStatus ||
                  booking.status ||
                  "CONFIRMED";

                const paymentStatus =
                  booking.paymentStatus ||
                  "Paid";

                return (

                  <tr
                    key={
                      booking.id ||
                      booking.bookingId
                    }
                  >

                    <td>
                      {booking.bookingId ||
                        booking.id}
                    </td>

                    <td>

  <div className="customer-box">

    <div className="customer-avatar">
      {(booking.customerName|| "G")
        .charAt(0)
        .toUpperCase()}
    </div>

    <div>

      <strong>
        {booking.customerName || "Guest"}
      </strong>

      <small>
        {booking.email}
      </small>

    </div>

  </div>

</td>

                    <td>

  <div className="trip-box">

    <strong>
      {booking.bookingTitle ||
  booking.title}
    </strong>

    <small>
      {booking.destination ||
        booking.from ||
        ""}
    </small>

  </div>

</td>

                   <td>

<span className="amount-text">

₹
{Number(
booking.amount ||
0
).toLocaleString()}

</span>

</td>

                    <td>

  <div className="status-wrapper">

    <span
      className={`status-badge ${
        bookingStatus === "CONFIRMED"
          ? "confirmed"
          : "cancelled"
      }`}
    >
      {bookingStatus}
    </span>

    <br />

    <select
      value={bookingStatus}
      onChange={(e) =>
        changeStatus(
          booking.id,
          e.target.value
        )
      }
    >
      <option value="CONFIRMED">
        Confirmed
      </option>

      <option value="CANCELLED">
        Cancelled
      </option>

    </select>

  </div>

</td>

                    <td>

  <div className="payment-wrapper">

    <span
      className={`payment-badge ${
        paymentStatus === "Paid"
          ? "paid"
          : "pending"
      }`}
    >
      {paymentStatus}
    </span>

    <br />

    <select
      value={paymentStatus}
      onChange={(e) =>
        changePayment(
          booking.id,
          e.target.value
        )
      }
    >
      <option value="Paid">
        Paid
      </option>

      <option value="Pending">
        Pending
      </option>

    </select>

  </div>

</td>

                   <td>

<div className="action-buttons">

<button
className="view-btn"
onClick={() =>
window.alert(
"Booking Details page coming soon."
)
}
>
👁 View
</button>

<button
className="ticket-btn"
>
📄 Ticket
</button>

<button
className="delete-btn"
onClick={() =>
removeBooking(
booking.id
)
}
>
🗑 Delete
</button>

</div>

</td>

                  </tr>

                );

              })}

            </tbody>

          </table>

        </div>
      )}
          </main>
  );
}

export default AdminBookings;
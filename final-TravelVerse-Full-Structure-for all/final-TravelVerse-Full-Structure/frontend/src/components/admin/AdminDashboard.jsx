function AdminDashboard() {
  const stats = [
    {
      title: "Total Users",
      value: "320",
      change: "+12% this month",
      icon: "👥",
    },
    {
      title: "Bookings",
      value: "125",
      change: "+8% this week",
      icon: "📅",
    },
    {
      title: "Hotels",
      value: "52",
      change: "+4 added",
      icon: "🏨",
    },
    {
      title: "Packages",
      value: "87",
      change: "+9 active offers",
      icon: "🎁",
    },
    {
      title: "Revenue",
      value: "₹2,40,000",
      change: "+18% growth",
      icon: "💰",
    },
    {
      title: "Pending Bookings",
      value: "18",
      change: "Need approval",
      icon: "⏳",
    },
  ];

  const recentBookings = [
    {
      id: "#TV1001",
      user: "Rahul Sharma",
      type: "Package",
      destination: "Bali",
      amount: "₹49,999",
      status: "Confirmed",
    },
    {
      id: "#TV1002",
      user: "Priya Patel",
      type: "Hotel",
      destination: "Dubai",
      amount: "₹39,999",
      status: "Pending",
    },
    {
      id: "#TV1003",
      user: "Aman Verma",
      type: "Flight",
      destination: "Goa",
      amount: "₹14,999",
      status: "Completed",
    },
    {
      id: "#TV1004",
      user: "Sneha Das",
      type: "Package",
      destination: "Paris",
      amount: "₹72,999",
      status: "Confirmed",
    },
  ];

  const recentUsers = [
    {
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      joined: "18 Jun 2026",
      status: "Active",
    },
    {
      name: "Priya Patel",
      email: "priya@gmail.com",
      joined: "17 Jun 2026",
      status: "Active",
    },
    {
      name: "Aman Verma",
      email: "aman@gmail.com",
      joined: "16 Jun 2026",
      status: "Blocked",
    },
    {
      name: "Sneha Das",
      email: "sneha@gmail.com",
      joined: "15 Jun 2026",
      status: "Active",
    },
  ];

  return (
    <div className="admin-dashboard-page">
      <section className="admin-stats-grid">
        {stats.map((item, index) => (
          <div className="admin-stat-card" key={index}>
            <div className="admin-stat-top">
              <div>
                <p className="admin-stat-title">{item.title}</p>
                <h2 className="admin-stat-value">{item.value}</h2>
                <span className="admin-stat-change">{item.change}</span>
              </div>

              <div className="admin-stat-icon">{item.icon}</div>
            </div>
          </div>
        ))}
      </section>

      <section className="admin-dashboard-grid">
        <div className="admin-panel large-panel">
          <div className="panel-header">
            <div>
              <h3>Revenue Overview</h3>
              <p>Monthly business performance</p>
            </div>
            <button className="panel-action-btn">View Report</button>
          </div>

          <div className="revenue-summary">
            <div className="revenue-box">
              <h4>Monthly Revenue</h4>
              <p>₹2,40,000</p>
            </div>

            <div className="revenue-box">
              <h4>Bookings Growth</h4>
              <p>+18%</p>
            </div>

            <div className="revenue-box">
              <h4>Cancellation Rate</h4>
              <p>4.2%</p>
            </div>
          </div>

          <div className="chart-placeholder">
            <div className="chart-bars">
              <div style={{ height: "50%" }}></div>
              <div style={{ height: "70%" }}></div>
              <div style={{ height: "45%" }}></div>
              <div style={{ height: "85%" }}></div>
              <div style={{ height: "60%" }}></div>
              <div style={{ height: "90%" }}></div>
              <div style={{ height: "68%" }}></div>
            </div>
            <p>Revenue Chart Preview</p>
          </div>
        </div>

        <div className="admin-panel">
          <div className="panel-header">
            <div>
              <h3>Quick Actions</h3>
              <p>Manage platform faster</p>
            </div>
          </div>

          <div className="quick-actions">
            <button className="quick-action-btn">+ Add Flight</button>
            <button className="quick-action-btn">+ Add Hotel</button>
            <button className="quick-action-btn">+ Add Package</button>
            <button className="quick-action-btn">+ Add User</button>
            <button className="quick-action-btn">View Payments</button>
            <button className="quick-action-btn">Open Reviews</button>
          </div>
        </div>
      </section>

      <section className="admin-dashboard-grid">
        <div className="admin-panel large-panel">
          <div className="panel-header">
            <div>
              <h3>Recent Bookings</h3>
              <p>Latest activity on TravelVerse</p>
            </div>
            <button className="panel-action-btn">See All</button>
          </div>

          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>User</th>
                  <th>Type</th>
                  <th>Destination</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {recentBookings.map((booking, index) => (
                  <tr key={index}>
                    <td>{booking.id}</td>
                    <td>{booking.user}</td>
                    <td>{booking.type}</td>
                    <td>{booking.destination}</td>
                    <td>{booking.amount}</td>
                    <td>
                      <span
                        className={`status-badge ${
                          booking.status === "Confirmed"
                            ? "status-confirmed"
                            : booking.status === "Pending"
                            ? "status-pending"
                            : "status-completed"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="admin-panel">
          <div className="panel-header">
            <div>
              <h3>Recent Users</h3>
              <p>Latest registrations</p>
            </div>
          </div>

          <div className="recent-users-list">
            {recentUsers.map((user, index) => (
              <div className="recent-user-item" key={index}>
                <div className="recent-user-avatar">
                  {user.name.charAt(0)}
                </div>

                <div className="recent-user-info">
                  <h4>{user.name}</h4>
                  <p>{user.email}</p>
                  <span>Joined: {user.joined}</span>
                </div>

                <div
                  className={`user-status-pill ${
                    user.status === "Active"
                      ? "pill-active"
                      : "pill-blocked"
                  }`}
                >
                  {user.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default AdminDashboard;
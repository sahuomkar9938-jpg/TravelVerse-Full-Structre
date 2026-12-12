import { NavLink, useNavigate } from "react-router-dom";

function AdminSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    navigate("/");
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-brand">
        <div className="admin-brand-logo">✈</div>
        <div>
          <h2>TravelVerse</h2>
          <p>Admin Panel</p>
        </div>
      </div>

      <nav className="admin-nav">
        <NavLink to="/admin-dashboard" end className="admin-nav-link">
          <span>📊</span>
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/admin-dashboard/users" className="admin-nav-link">
          <span>👥</span>
          <span>Users</span>
        </NavLink>

        <NavLink to="/admin-dashboard/flights" className="admin-nav-link">
          <span>✈</span>
          <span>Flights</span>
        </NavLink>

        <NavLink to="/admin-dashboard/hotels" className="admin-nav-link">
          <span>🏨</span>
          <span>Hotels</span>
        </NavLink>

        <NavLink to="/admin-dashboard/packages" className="admin-nav-link">
          <span>🎁</span>
          <span>Packages</span>
        </NavLink>

        <NavLink to="/admin-dashboard/bookings" className="admin-nav-link">
          <span>📅</span>
          <span>Bookings</span>
        </NavLink>

        <NavLink to="/admin-dashboard/payments" className="admin-nav-link">
          <span>💳</span>
          <span>Payments</span>
        </NavLink>

        <NavLink to="/admin-dashboard/reviews" className="admin-nav-link">
          <span>⭐</span>
          <span>Reviews</span>
        </NavLink>

        <NavLink to="/admin-dashboard/analytics" className="admin-nav-link">
          <span>📈</span>
          <span>Analytics</span>
        </NavLink>

        <NavLink to="/admin-dashboard/settings" className="admin-nav-link">
          <span>⚙</span>
          <span>Settings</span>
        </NavLink>
      </nav>

      <button className="admin-logout-btn" onClick={handleLogout}>
        🚪 Logout
      </button>
    </aside>
  );
}

export default AdminSidebar;
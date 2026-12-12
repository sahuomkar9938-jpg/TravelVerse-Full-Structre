function AdminTopbar() {
  return (
    <header className="admin-topbar">
      <div className="admin-topbar-left">
        <h1>Admin Dashboard</h1>
        <p>Manage bookings, hotels, flights, packages and users.</p>
      </div>

      <div className="admin-topbar-right">
        <div className="admin-search-box">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search users, bookings, packages..."
          />
        </div>

        <button className="admin-icon-btn">🔔</button>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>
          <div>
            <h4>Admin</h4>
            <p>Super Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default AdminTopbar;
function HotelsManagement() {
  return (
    <div className="admin-page-card">
      <div className="page-head">
        <div>
          <h2>Hotels Management</h2>
          <p>Manage hotels, rooms, pricing and availability.</p>
        </div>
        <button className="primary-btn">+ Add Hotel</button>
      </div>

      <div className="empty-admin-box">
        <h3>Hotels module ready</h3>
        <p>Next step: hotel table + CRUD controls.</p>
      </div>
    </div>
  );
}

export default HotelsManagement;
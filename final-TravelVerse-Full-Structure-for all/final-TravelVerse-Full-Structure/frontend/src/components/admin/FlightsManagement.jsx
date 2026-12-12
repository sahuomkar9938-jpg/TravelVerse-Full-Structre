function FlightsManagement() {
  return (
    <div className="admin-page-card">
      <div className="page-head">
        <div>
          <h2>Flights Management</h2>
          <p>Add, edit, delete and manage flight inventory.</p>
        </div>
        <button className="primary-btn">+ Add Flight</button>
      </div>

      <div className="empty-admin-box">
        <h3>Flights module ready</h3>
        <p>Next step: flight table + CRUD controls.</p>
      </div>
    </div>
  );
}

export default FlightsManagement;
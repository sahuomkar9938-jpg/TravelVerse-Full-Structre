function PackagesManagement() {
  return (
    <div className="admin-page-card">
      <div className="page-head">
        <div>
          <h2>Packages Management</h2>
          <p>Manage packages, prices, offers and destinations.</p>
        </div>
        <button className="primary-btn">+ Add Package</button>
      </div>

      <div className="empty-admin-box">
        <h3>Packages module ready</h3>
        <p>Next step: package table + CRUD controls.</p>
      </div>
    </div>
  );
}

export default PackagesManagement;
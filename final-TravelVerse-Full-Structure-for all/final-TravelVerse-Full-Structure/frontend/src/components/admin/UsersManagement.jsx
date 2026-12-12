function UsersManagement() {
  return (
    <div className="admin-page-card">
      <div className="page-head">
        <div>
          <h2>Users Management</h2>
          <p>View, add, edit, block or delete users.</p>
        </div>
        <button className="primary-btn">+ Add User</button>
      </div>

      <div className="empty-admin-box">
        <h3>Users module ready</h3>
        <p>Next step: table + add/edit/delete actions.</p>
      </div>
    </div>
  );
}

export default UsersManagement;
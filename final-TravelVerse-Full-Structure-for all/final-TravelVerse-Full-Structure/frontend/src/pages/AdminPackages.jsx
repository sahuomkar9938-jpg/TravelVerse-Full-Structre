import {
  getPackages,
  createPackage,
  updatePackage,
  deletePackage,
} from "../services/packageService";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";





const createEmptyForm = () => ({
  id: "",
  title: "",
  destination: "",
  duration: "",
  category: "",
  meals: "",
  sightseeing: "",
  transport: "",
  hotel: "",
  price: "",
  taxes: "",
  discount: "",
  rating: "",
  status: "Active",
  featured: false,
  image: "",
  description: "",
});

function AdminPackages() {
  const navigate = useNavigate();

  const [adminName, setAdminName] = useState("TravelVerse Admin");
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [editingPackageId, setEditingPackageId] =
    useState(null);
  const [formData, setFormData] =
    useState(createEmptyForm());
  const [formError, setFormError] = useState("");

  useEffect(() => {

  const isAdminLoggedIn =
    localStorage.getItem("adminLoggedIn") === "true";

  if (!isAdminLoggedIn) {
    navigate("/admin-login");
    return;
  }

  const adminUser = JSON.parse(
    localStorage.getItem("adminUser") || "{}"
  );

  setAdminName(
    adminUser.name || "TravelVerse Admin"
  );

  loadPackages();

}, [navigate]);

  const loadPackages = async () => {
  try {
    setLoading(true);

    const data = await getPackages();

    setPackages(data);

  } catch (err) {
    console.error(err);

  } finally {
    setLoading(false);
  }
};

  const stats = useMemo(() => {
    const totalPackages = packages.length;
    const activePackages = packages.filter(
      (item) => item.status === "Active"
    ).length;
    const avgPrice =
      packages.length > 0
        ? Math.round(
            packages.reduce(
              (sum, item) => sum + Number(item.price || 0),
              0
            ) / packages.length
          )
        : 0;

    return {
      totalPackages,
      activePackages,
      avgPrice,
    };
  }, [packages]);

  const filteredPackages = useMemo(() => {
    return packages.filter((item) => {
      const query = searchTerm.trim().toLowerCase();

      const matchesSearch =
        !query ||
        item.title?.toLowerCase().includes(query) ||
        item.destination
          ?.toLowerCase()
          .includes(query) ||
        item.category?.toLowerCase().includes(query) ||
        item.duration?.toLowerCase().includes(query);

      const matchesStatus =
        selectedStatus === "All" ||
        item.status === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [packages, searchTerm, selectedStatus]);

  const resetForm = () => {
    setFormData(createEmptyForm());
    setEditingPackageId(null);
    setFormError("");
    setShowForm(false);
  };

  const openAddForm = () => {
    setEditingPackageId(null);
    setFormData(createEmptyForm());
    setFormError("");
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

 const openEditForm = (pkg) => {

  setEditingPackageId(pkg.id);

  setFormData({
    ...pkg,
    featured: Boolean(pkg.featured),
  });

  setFormError("");

  setShowForm(true);

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });

};

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (formError) setFormError("");
  };

  const handleSubmit = async (e) => {

  e.preventDefault();

  if (
    !formData.title.trim() ||
    !formData.destination.trim() ||
    !formData.duration.trim() ||
    !formData.price
  ) {
    setFormError(
      "Please fill package title, destination, duration and price."
    );
    return;
  }

  try {

    const payload = {

      title: formData.title.trim(),
      destination: formData.destination.trim(),
      duration: formData.duration.trim(),
      category: formData.category.trim(),
      meals: formData.meals.trim(),
      sightseeing: formData.sightseeing.trim(),
      transport: formData.transport.trim(),
      hotel: formData.hotel.trim(),
      price: Number(formData.price),
      taxes: Number(formData.taxes),
      discount: Number(formData.discount),
      rating: Number(formData.rating),
      status: formData.status,
      featured: formData.featured,
      image: formData.image.trim(),
      description: formData.description.trim(),

    };

    if (editingPackageId) {

      await updatePackage(
        editingPackageId,
        payload
      );

    } else {

      await createPackage(payload);

    }

    await loadPackages();

    resetForm();

  } catch (err) {

    console.error(err);

    setFormError(
      "Unable to save package."
    );

  }

};

const handleDelete = async (packageId) => {

  const confirmDelete =
    window.confirm(
      "Are you sure you want to delete this package?"
    );

  if (!confirmDelete) return;

  try {

    await deletePackage(packageId);

    await loadPackages();

    if (editingPackageId === packageId) {
      resetForm();
    }

  } catch (err) {

    console.error(err);

    alert("Unable to delete package.");

  }

};

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    localStorage.removeItem("adminUser");
    localStorage.removeItem("travelverseToken");
    navigate("/admin-login");
  };

  if (loading) {
    return (
      <div style={pageStyle}>
        <div style={loadingCardStyle}>
          Loading Admin Packages...
        </div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <div style={shellStyle}>
        {/* SIDEBAR */}
        <aside style={sidebarStyle}>
          <div>
            <div style={brandStyle}>
              <div style={brandIconStyle}>✈</div>
              <div>
                <h2
                  style={{
                    margin: 0,
                    fontSize: "28px",
                  }}
                >
                  TravelVerse
                </h2>
                <p style={sidebarSubText}>
                  Admin Control Panel
                </p>
              </div>
            </div>

            <div style={profileBoxStyle}>
              <div style={avatarStyle}>A</div>
              <div>
                <h4 style={{ margin: "0 0 4px" }}>
                  {adminName}
                </h4>
                <p style={sidebarSubText}>
                  Super Admin
                </p>
              </div>
            </div>

            <div style={navListStyle}>
              <button
                style={sidebarButtonStyle}
                onClick={() =>
                  navigate("/admin-dashboard")
                }
              >
                Dashboard
              </button>

              <button
                style={sidebarButtonStyle}
                onClick={() =>
                  navigate("/admin-hotels")
                }
              >
                Manage Hotels
              </button>

              <button
                style={sidebarButtonStyle}
                onClick={() =>
                  navigate("/admin-flights")
                }
              >
                Manage Flights
              </button>

              <button
                style={sidebarButtonActiveStyle}
              >
                Manage Packages
              </button>

              <button
                style={sidebarButtonStyle}
                onClick={() =>
                  navigate("/admin-bookings")
                }
              >
                Manage Bookings
              </button>
            </div>
          </div>

          <div style={{ marginTop: "auto" }}>
            <button
              style={viewSiteBtnStyle}
              onClick={() => navigate("/")}
            >
              View Public Website
            </button>

            <button
              style={logoutBtnStyle}
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </aside>

        {/* MAIN */}
        <main style={mainStyle}>
          <section style={topCardStyle}>
            <div>
              <span style={chipStyle}>
                TravelVerse Packages Admin
              </span>
              <h1 style={mainTitleStyle}>
                Holiday Package Management
              </h1>
              <p style={mainTextStyle}>
                Add, edit and manage travel packages with
                destination, hotel, meals, sightseeing,
                transport, pricing, discounts and status.
              </p>
            </div>

            <button
              style={primaryBtn}
              onClick={openAddForm}
            >
              + Add New Package
            </button>
          </section>

          <section style={statsGridStyle}>
            <div
              style={{
                ...statCardStyle,
                background: "#2563eb",
                color: "#fff",
              }}
            >
              <span>Total Packages</span>
              <h3 style={statNumberStyle}>
                {stats.totalPackages}
              </h3>
              <p style={statTextLight}>
                Packages currently listed in admin
                inventory
              </p>
            </div>

            <div
              style={{
                ...statCardStyle,
                background: "#111827",
                color: "#fff",
              }}
            >
              <span>Active Packages</span>
              <h3 style={statNumberStyle}>
                {stats.activePackages}
              </h3>
              <p style={statTextLight}>
                Packages available for customer booking
              </p>
            </div>

            <div
              style={{
                ...statCardStyle,
                background: "#059669",
                color: "#fff",
              }}
            >
              <span>Average Price</span>
              <h3 style={statNumberStyle}>
                ₹{stats.avgPrice}
              </h3>
              <p style={statTextLight}>
                Average package price across current
                listings
              </p>
            </div>
          </section>

          {showForm && (
            <section style={cardStyle}>
              <div style={cardHeaderStyle}>
                <div>
                  <span style={chipStyle}>
                    {editingPackageId
                      ? "Edit Package"
                      : "Add Package"}
                  </span>
                  <h2 style={sectionTitleStyle}>
                    {editingPackageId
                      ? "Update package details"
                      : "Create a new travel package"}
                  </h2>
                  <p style={sectionTextStyle}>
                    Fill all important package information
                    below.
                  </p>
                </div>

                <button
                  style={secondaryBtn}
                  onClick={resetForm}
                >
                  Close
                </button>
              </div>

              {formError && (
                <div style={errorBoxStyle}>
                  {formError}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div style={formGridStyle}>
                  <input
                    name="title"
                    placeholder="Package Title"
                    value={formData.title}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                  <input
                    name="destination"
                    placeholder="Destination"
                    value={formData.destination}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                  <input
                    name="duration"
                    placeholder="Duration"
                    value={formData.duration}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                  <input
                    name="category"
                    placeholder="Category"
                    value={formData.category}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                  <input
                    name="meals"
                    placeholder="Meals"
                    value={formData.meals}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                  <input
                    name="sightseeing"
                    placeholder="Sightseeing"
                    value={formData.sightseeing}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                  <input
                    name="transport"
                    placeholder="Transport"
                    value={formData.transport}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                  <input
                    name="hotel"
                    placeholder="Hotel Stay"
                    value={formData.hotel}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                  <input
                    name="price"
                    type="number"
                    placeholder="Price"
                    value={formData.price}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                  <input
                    name="taxes"
                    type="number"
                    placeholder="Taxes"
                    value={formData.taxes}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                  <input
                    name="discount"
                    type="number"
                    placeholder="Discount %"
                    value={formData.discount}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                  <input
                    name="rating"
                    type="number"
                    step="0.1"
                    placeholder="Rating"
                    value={formData.rating}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                  <input
                    name="image"
                    placeholder="Image URL"
                    value={formData.image}
                    onChange={handleChange}
                    style={inputStyle}
                  />

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    style={inputStyle}
                  >
                    <option value="Active">
                      Active
                    </option>
                    <option value="Paused">
                      Paused
                    </option>
                    <option value="Sold Out">
                      Sold Out
                    </option>
                  </select>
                </div>

                <textarea
                  name="description"
                  placeholder="Package Description"
                  value={formData.description}
                  onChange={handleChange}
                  style={textareaStyle}
                />

                <label style={checkboxLabelStyle}>
                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                  />
                  Featured Package
                </label>

                <div style={formActionStyle}>
                  <button
                    type="button"
                    style={secondaryBtn}
                    onClick={resetForm}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    style={primaryBtn}
                  >
                    {editingPackageId
                      ? "Update Package"
                      : "Save Package"}
                  </button>
                </div>
              </form>
            </section>
          )}

          <section style={cardStyle}>
            <div style={cardHeaderStyle}>
              <div>
                <span style={chipStyle}>
                  Package Records
                </span>
                <h2 style={sectionTitleStyle}>
                  Search and manage packages
                </h2>
                <p style={sectionTextStyle}>
                  Filter by package title, destination,
                  category or duration.
                </p>
              </div>
            </div>

            <div style={filterGridStyle}>
              <input
                type="text"
                placeholder="Search by title, destination, category or duration..."
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }
                style={inputStyle}
              />

              <select
                value={selectedStatus}
                onChange={(e) =>
                  setSelectedStatus(e.target.value)
                }
                style={inputStyle}
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Paused">Paused</option>
                <option value="Sold Out">Sold Out</option>
              </select>
            </div>
          </section>

          <section style={cardsGridStyle}>
            {filteredPackages.length === 0 ? (
              <div style={emptyStateStyle}>
                <h3 style={{ margin: "0 0 8px" }}>
                  No packages found
                </h3>
                <p
                  style={{
                    margin: 0,
                    color: "#6b7280",
                  }}
                >
                  Try another search or add a new
                  package.
                </p>
              </div>
            ) : (
              filteredPackages.map((pkg) => (
                <div key={pkg.id} style={packageCardStyle}>
                  <div style={packageImageWrapStyle}>
                    {pkg.image ? (
                      <img
                        src={pkg.image}
                        alt={pkg.title}
                        style={packageImageStyle}
                      />
                    ) : (
                      <div style={packageNoImageStyle}>
                        No Image
                      </div>
                    )}

                    <div style={imageBadgeWrapStyle}>
                      <span style={darkBadgeStyle}>
                        {pkg.id}
                      </span>
                      {pkg.featured && (
                        <span style={goldBadgeStyle}>
                          Featured
                        </span>
                      )}
                    </div>
                  </div>

                  <div style={packageBodyStyle}>
                    <div style={packageTopStyle}>
                      <div>
                        <h3 style={packageTitleStyle}>
                          {pkg.title}
                        </h3>
                        <p style={packageLocationStyle}>
                          {pkg.destination} •{" "}
                          {pkg.duration}
                        </p>
                      </div>

                      <div
                        style={{
                          ...statusBadgeStyle,
                          background:
                            pkg.status === "Active"
                              ? "#dcfce7"
                              : pkg.status === "Paused"
                              ? "#fef3c7"
                              : "#fee2e2",
                          color:
                            pkg.status === "Active"
                              ? "#166534"
                              : pkg.status === "Paused"
                              ? "#92400e"
                              : "#b91c1c",
                        }}
                      >
                        {pkg.status}
                      </div>
                    </div>

                    <div style={infoGridThreeStyle}>
                      <InfoBox
                        label="Price"
                        value={`₹${pkg.price}`}
                      />
                      <InfoBox
                        label="Taxes"
                        value={`₹${pkg.taxes}`}
                      />
                      <InfoBox
                        label="Discount"
                        value={`${pkg.discount || 0}%`}
                      />
                    </div>

                    <div style={infoGridTwoStyle}>
                      <InfoBox
                        label="Category"
                        value={pkg.category || "-"}
                      />
                      <InfoBox
                        label="Meals"
                        value={pkg.meals || "-"}
                      />
                      <InfoBox
                        label="Hotel"
                        value={pkg.hotel || "-"}
                      />
                      <InfoBox
                        label="Rating"
                        value={pkg.rating || "-"}
                      />
                    </div>

                    {pkg.description && (
                      <p style={descriptionStyle}>
                        {pkg.description}
                      </p>
                    )}

                    <div style={featureListWrapStyle}>
                      {pkg.sightseeing && (
                        <span style={amenityChipStyle}>
                          Sightseeing: {pkg.sightseeing}
                        </span>
                      )}
                      {pkg.transport && (
                        <span style={amenityChipStyle}>
                          Transport: {pkg.transport}
                        </span>
                      )}
                    </div>

                    <div style={recordActionsStyle}>
                      <button
                        style={secondaryBtn}
                        onClick={() =>
                          openEditForm(pkg)
                        }
                      >
                        Edit Package
                      </button>

                      <button
                        style={deleteBtnStyle}
                        onClick={() =>
                          handleDelete(pkg.id)
                        }
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

function InfoBox({ label, value }) {
  return (
    <div style={infoBoxStyle}>
      <div style={infoBoxLabelStyle}>{label}</div>
      <div style={infoBoxValueStyle}>{value}</div>
    </div>
  );
}

/* ===================== COMMON STYLES ===================== */

const pageStyle = {
  minHeight: "100vh",
  background: "#f3f6fb",
  padding: "20px",
  fontFamily: "Arial, sans-serif",
};

const shellStyle = {
  display: "grid",
  gridTemplateColumns: "320px 1fr",
  gap: "24px",
  alignItems: "start",
};

const sidebarStyle = {
  minHeight: "calc(100vh - 40px)",
  background:
    "linear-gradient(180deg, #071847 0%, #0b1f63 100%)",
  borderRadius: "28px",
  padding: "24px",
  color: "#fff",
  display: "flex",
  flexDirection: "column",
  position: "sticky",
  top: "20px",
};

const brandStyle = {
  display: "flex",
  alignItems: "center",
  gap: "14px",
  marginBottom: "24px",
};

const brandIconStyle = {
  width: "58px",
  height: "58px",
  borderRadius: "18px",
  display: "grid",
  placeItems: "center",
  fontSize: "24px",
  background: "rgba(255,255,255,0.12)",
};

const sidebarSubText = {
  margin: 0,
  color: "rgba(255,255,255,0.75)",
  fontSize: "14px",
};

const profileBoxStyle = {
  background: "rgba(255,255,255,0.10)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: "24px",
  padding: "16px",
  display: "flex",
  alignItems: "center",
  gap: "14px",
  marginBottom: "26px",
};

const avatarStyle = {
  width: "58px",
  height: "58px",
  borderRadius: "18px",
  display: "grid",
  placeItems: "center",
  fontSize: "28px",
  fontWeight: 700,
  background:
    "linear-gradient(135deg, #2563eb, #4f46e5)",
};

const navListStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "14px",
};

const sidebarButtonStyle = {
  border: "none",
  background: "rgba(255,255,255,0.10)",
  color: "#fff",
  padding: "16px 18px",
  borderRadius: "18px",
  textAlign: "left",
  fontWeight: 700,
  cursor: "pointer",
  fontSize: "18px",
};

const sidebarButtonActiveStyle = {
  ...sidebarButtonStyle,
  background: "#ffffff",
  color: "#071847",
};

const viewSiteBtnStyle = {
  width: "100%",
  border: "none",
  background: "rgba(255,255,255,0.12)",
  color: "#fff",
  padding: "14px 16px",
  borderRadius: "16px",
  fontWeight: 700,
  cursor: "pointer",
  marginBottom: "12px",
};

const logoutBtnStyle = {
  width: "100%",
  border: "none",
  background: "#fee2e2",
  color: "#b91c1c",
  padding: "14px 16px",
  borderRadius: "16px",
  fontWeight: 700,
  cursor: "pointer",
};

const mainStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const topCardStyle = {
  background: "#fff",
  borderRadius: "28px",
  padding: "30px",
  boxShadow: "0 10px 30px rgba(15,23,42,0.06)",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "16px",
  flexWrap: "wrap",
};

const chipStyle = {
  display: "inline-block",
  background: "#eef4ff",
  color: "#2563eb",
  padding: "8px 14px",
  borderRadius: "999px",
  fontWeight: 700,
  fontSize: "13px",
  marginBottom: "12px",
};

const mainTitleStyle = {
  margin: "0 0 10px",
  fontSize: "42px",
  color: "#0f172a",
};

const mainTextStyle = {
  margin: 0,
  maxWidth: "900px",
  color: "#64748b",
  lineHeight: 1.8,
  fontSize: "18px",
};

const statsGridStyle = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "18px",
};

const statCardStyle = {
  borderRadius: "24px",
  padding: "24px",
  boxShadow: "0 10px 30px rgba(15,23,42,0.06)",
};

const statNumberStyle = {
  margin: "12px 0",
  fontSize: "44px",
};

const statTextLight = {
  margin: 0,
  color: "rgba(255,255,255,0.88)",
  lineHeight: 1.7,
};

const cardStyle = {
  background: "#fff",
  borderRadius: "28px",
  padding: "28px",
  boxShadow: "0 10px 30px rgba(15,23,42,0.06)",
};

const cardHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "16px",
  flexWrap: "wrap",
  marginBottom: "20px",
};

const sectionTitleStyle = {
  margin: "0 0 8px",
  fontSize: "30px",
  color: "#0f172a",
};

const sectionTextStyle = {
  margin: 0,
  color: "#64748b",
  lineHeight: 1.7,
};

const errorBoxStyle = {
  background: "#fef2f2",
  color: "#b91c1c",
  border: "1px solid #fecaca",
  padding: "12px 14px",
  borderRadius: "14px",
  marginBottom: "16px",
  fontWeight: 600,
};

const formGridStyle = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "14px",
};

const inputStyle = {
  width: "100%",
  padding: "14px 16px",
  borderRadius: "14px",
  border: "1px solid #dbe3ef",
  outline: "none",
  fontSize: "14px",
  boxSizing: "border-box",
  background: "#fff",
};

const textareaStyle = {
  ...inputStyle,
  marginTop: "14px",
  minHeight: "120px",
  resize: "vertical",
};

const checkboxLabelStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginTop: "16px",
  fontWeight: 700,
};

const formActionStyle = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "12px",
  flexWrap: "wrap",
  marginTop: "20px",
};

const primaryBtn = {
  border: "none",
  background: "#2563eb",
  color: "#fff",
  padding: "14px 18px",
  borderRadius: "14px",
  fontWeight: 700,
  cursor: "pointer",
  fontSize: "15px",
};

const secondaryBtn = {
  border: "none",
  background: "#eef4ff",
  color: "#2563eb",
  padding: "14px 18px",
  borderRadius: "14px",
  fontWeight: 700,
  cursor: "pointer",
  fontSize: "15px",
};

const filterGridStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 220px",
  gap: "14px",
};

const cardsGridStyle = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit, minmax(380px, 1fr))",
  gap: "18px",
};

const emptyStateStyle = {
  background: "#fff",
  borderRadius: "28px",
  padding: "40px",
  textAlign: "center",
  boxShadow: "0 10px 30px rgba(15,23,42,0.06)",
};

const packageCardStyle = {
  background: "#fff",
  borderRadius: "28px",
  overflow: "hidden",
  boxShadow: "0 10px 30px rgba(15,23,42,0.06)",
};

const packageImageWrapStyle = {
  position: "relative",
  height: "240px",
  background: "#e5e7eb",
};

const packageImageStyle = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
  display: "block",
};

const packageNoImageStyle = {
  width: "100%",
  height: "100%",
  display: "grid",
  placeItems: "center",
  color: "#6b7280",
  fontWeight: 700,
};

const imageBadgeWrapStyle = {
  position: "absolute",
  top: "14px",
  left: "14px",
  display: "flex",
  gap: "10px",
  flexWrap: "wrap",
};

const darkBadgeStyle = {
  background: "rgba(17,24,39,0.82)",
  color: "#fff",
  padding: "8px 12px",
  borderRadius: "999px",
  fontSize: "12px",
  fontWeight: 700,
};

const goldBadgeStyle = {
  background: "#fef3c7",
  color: "#92400e",
  padding: "8px 12px",
  borderRadius: "999px",
  fontSize: "12px",
  fontWeight: 700,
};

const packageBodyStyle = {
  padding: "22px",
};

const packageTopStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "12px",
  marginBottom: "16px",
};

const packageTitleStyle = {
  margin: "0 0 6px",
  fontSize: "28px",
  color: "#0f172a",
};

const packageLocationStyle = {
  margin: 0,
  color: "#64748b",
  lineHeight: 1.6,
};

const statusBadgeStyle = {
  padding: "10px 14px",
  borderRadius: "999px",
  fontWeight: 700,
  fontSize: "13px",
};

const infoGridThreeStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "10px",
  marginBottom: "12px",
};

const infoGridTwoStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
  gap: "10px",
  marginBottom: "14px",
};

const infoBoxStyle = {
  background: "#f8fafc",
  border: "1px solid #e2e8f0",
  borderRadius: "16px",
  padding: "12px",
};

const infoBoxLabelStyle = {
  fontSize: "12px",
  color: "#64748b",
  marginBottom: "6px",
};

const infoBoxValueStyle = {
  fontWeight: 700,
  color: "#0f172a",
};

const descriptionStyle = {
  margin: "0 0 14px",
  color: "#475569",
  lineHeight: 1.8,
};

const featureListWrapStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: "8px",
  marginBottom: "14px",
};

const amenityChipStyle = {
  background: "#eff6ff",
  color: "#2563eb",
  padding: "8px 10px",
  borderRadius: "999px",
  fontSize: "12px",
  fontWeight: 700,
};

const recordActionsStyle = {
  display: "flex",
  gap: "10px",
  flexWrap: "wrap",
};

const deleteBtnStyle = {
  border: "none",
  background: "#fee2e2",
  color: "#b91c1c",
  padding: "14px 18px",
  borderRadius: "14px",
  fontWeight: 700,
  cursor: "pointer",
  fontSize: "15px",
};

const loadingCardStyle = {
  background: "#fff",
  padding: "24px 28px",
  borderRadius: "18px",
  boxShadow: "0 10px 30px rgba(15,23,42,0.08)",
  fontWeight: 700,
  color: "#0f172a",
};

export default AdminPackages;
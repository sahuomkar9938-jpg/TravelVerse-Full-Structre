import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { adminLogin } from "../services/authService";
import "../styles/adminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [rememberMe, setRememberMe] =
    useState(true);

  const [error, setError] = useState("");
  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    const isAdminLoggedIn =
      localStorage.getItem("adminLoggedIn") ===
      "true";

    if (isAdminLoggedIn) {
      navigate("/admin-dashboard");
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) setError("");
  };

  const fillDemoCredentials = () => {
    setFormData({
      email: "admin@travelverse.com",
      password: "admin123",
    });
    setError("");
  };

  
  const handleLogin = async (e) => {
  e.preventDefault();

  const email = formData.email.trim().toLowerCase();
  const password = formData.password.trim();

  if (!email || !password) {
    setError("Please enter admin email and password.");
    return;
  }

  try {
    setLoading(true);
    setError("");

const response = await adminLogin({
  email,
  password,
});
    if (response.role !== "ADMIN") {
      setLoading(false);
      setError("This account is not an Admin.");
      return;
    }

    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");

    localStorage.setItem(
      "travelverseToken",
      response.token
    );

    localStorage.setItem(
      "adminLoggedIn",
      "true"
    );

    localStorage.setItem(
      "adminUser",
      JSON.stringify({
        id: response.userId,
        name: response.fullName,
        email: response.email,
        role: response.role,
        rememberMe,
      })
    );

    setLoading(false);

    navigate("/admin-dashboard");

  } catch (err) {

    setLoading(false);

    console.error(err);

    setError(
      err?.response?.data?.message ||
      "Admin login failed."
    );
  }
};


  return (
    <div className="admin-login-page">
      <div className="admin-login-overlay"></div>

      <div className="admin-login-wrapper">
        {/* LEFT SIDE */}
        <div className="admin-login-left">
          <div className="admin-login-brand">
            <div className="brand-icon">✈</div>

            <div>
              <h2>TravelVerse</h2>
              <p>Admin Control Center</p>
            </div>
          </div>

          <div className="admin-login-left-content">
            <span className="admin-badge">
              Secure Admin Access
            </span>

            <h1>
              Manage TravelVerse
              <br />
              like a real travel platform
            </h1>

            <p>
              Control bookings, users,
              flights, hotels, packages,
              payments, analytics and all
              platform operations from one
              place.
            </p>

            <div className="admin-login-features">
              <div className="feature-box">
                <span>📊</span>
                <div>
                  <h4>Analytics Dashboard</h4>
                  <p>
                    View total users, revenue,
                    bookings and platform
                    insights.
                  </p>
                </div>
              </div>

              <div className="feature-box">
                <span>🧾</span>
                <div>
                  <h4>Booking Management</h4>
                  <p>
                    Confirm, cancel, update and
                    manage all bookings from a
                    single panel.
                  </p>
                </div>
              </div>

              <div className="feature-box">
                <span>⚙️</span>
                <div>
                  <h4>Full Admin Control</h4>
                  <p>
                    Add, edit and delete flights,
                    hotels, packages, users and
                    travel content.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="admin-login-right">
          <div className="admin-login-card">
            <div className="admin-login-card-top">
              <h1>Admin Login</h1>
              <p>
                Sign in to access the
                TravelVerse admin dashboard
              </p>
            </div>

            {error && (
              <div className="admin-error-box">
                {error}
              </div>
            )}

            <form
              className="admin-login-form"
              onSubmit={handleLogin}
            >
              <div className="admin-input-group">
                <label>Admin Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="admin@travelverse.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="username"
                />
              </div>

              <div className="admin-input-group">
                <label>Password</label>

                <div className="password-wrapper">
                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    name="password"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                  />

                  <button
                    type="button"
                    className="toggle-password-btn"
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                  >
                    {showPassword
                      ? "Hide"
                      : "Show"}
                  </button>
                </div>
              </div>

              <div className="admin-login-options">
                <label className="remember-me">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={() =>
                      setRememberMe(
                        !rememberMe
                      )
                    }
                  />
                  <span>Remember me</span>
                </label>

                <button
                  type="button"
                  className="demo-fill-btn"
                  onClick={
                    fillDemoCredentials
                  }
                >
                  Use Demo Login
                </button>
              </div>

              <button
                type="submit"
                className="admin-login-btn"
                disabled={loading}
              >
                {loading
                  ? "Logging in..."
                  : "Login to Dashboard"}
              </button>
            </form>

            <div className="demo-credentials-box">
              <h4>Demo Admin Credentials</h4>
              <p>
                <strong>Email:</strong>{" "}
                admin@travelverse.com
              </p>
              <p>
                <strong>Password:</strong>{" "}
                admin123
              </p>
            </div>

            <div className="admin-login-footer">
              <Link
                to="/"
                className="back-home-btn"
              >
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
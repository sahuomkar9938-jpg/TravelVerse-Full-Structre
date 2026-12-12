import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { loginUser } from "../services/authService";
import "../styles/login.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [rememberMe, setRememberMe] =
    useState(true);
  const [showPassword, setShowPassword] =
    useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    const isLoggedIn =
      localStorage.getItem("isLoggedIn") ===
      "true";

    if (isLoggedIn) {
      navigate("/user-dashboard");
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
      email: "user@travelverse.com",
      password: "user123",
    });
    setError("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    const email = formData.email.trim().toLowerCase();
    const password = formData.password.trim();

    if (!email || !password) {
      setError(
        "Please enter your email and password."
      );
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await loginUser({
  email,
  password,
});

      console.log("Login response:", response);

      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      localStorage.setItem(
        "travelverseToken",
        response.token || ""
      );

      localStorage.setItem(
        "travelverseUser",
        JSON.stringify({
          id: response.userId,
          name: response.fullName,
          email: response.email,
          role: response.role,
          tokenType: response.type,
          rememberMe,
        })
      );

      localStorage.setItem(
        "userName",
       response.fullName || "Traveler"
      );

      navigate("/user-dashboard");
    } catch (err) {
      console.error("Login error:", err);

      const backendMessage =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.response?.data ||
        "Invalid email or password.";

      setError(
        typeof backendMessage === "string"
          ? backendMessage
          : "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="login-page">
        <div className="login-shell">
          {/* ================= LEFT SIDE ================= */}
          <section className="login-left">
            <span className="login-chip">
              TravelVerse Login
            </span>

            <h1>
              Sign in to manage your flights,
              hotels and trips in one place
            </h1>

            <p>
              Access your TravelVerse dashboard
              to track bookings, upcoming trips,
              cancellations, travel savings and
              your complete journey history from
              one professional travel account.
            </p>

            <div className="login-feature-list">
              <div className="login-feature-item">
                <div className="login-feature-icon">
                  ✈️
                </div>
                <div>
                  <h4>Manage Bookings</h4>
                  <p>
                    View flight, hotel and
                    package bookings with live
                    status and payment details.
                  </p>
                </div>
              </div>

              <div className="login-feature-item">
                <div className="login-feature-icon">
                  🧳
                </div>
                <div>
                  <h4>Track Upcoming Trips</h4>
                  <p>
                    Keep all your upcoming travel
                    plans organized in one clean
                    dashboard.
                  </p>
                </div>
              </div>

              <div className="login-feature-item">
                <div className="login-feature-icon">
                  💳
                </div>
                <div>
                  <h4>Travel Wallet & Savings</h4>
                  <p>
                    Monitor your total spending,
                    savings, offers and booking
                    history across TravelVerse.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ================= RIGHT SIDE ================= */}
          <section className="login-right">
            <div className="login-card">
              <div className="login-card-top">
                <span className="form-chip">
                  Welcome Back
                </span>
                <h2>Login to your account</h2>
                <p>
                  Enter your details to access
                  your TravelVerse dashboard and
                  continue your travel journey.
                </p>
              </div>

              {error && (
                <div className="login-error">
                  {error}
                </div>
              )}

              <form
                className="login-form"
                onSubmit={handleLogin}
              >
                <div className="login-input-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="user@travelverse.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="login-input-group">
                  <label>Password</label>

                  <div className="password-field">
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

                <div className="login-options">
                  <label className="remember-box">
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
                    className="demo-login-btn"
                    onClick={fillDemoCredentials}
                  >
                    Use Demo Login
                  </button>
                </div>

                <button
                  type="submit"
                  className="login-submit-btn"
                  disabled={loading}
                >
                  {loading
                    ? "Logging in..."
                    : "Login to TravelVerse"}
                </button>
              </form>

              <div className="login-footer">
                <p>
                  Don’t have an account?{" "}
                  <Link to="/register">
                    Create one
                  </Link>
                </p>

                <Link
                  to="/"
                  className="back-home-link"
                >
                  ← Back to Home
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Login;
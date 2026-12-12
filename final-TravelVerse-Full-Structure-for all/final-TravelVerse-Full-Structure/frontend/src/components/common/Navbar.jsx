import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

import "../../styles/navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] =
    useState(false);

  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  const [isAdminLoggedIn, setIsAdminLoggedIn] =
    useState(false);

  const [userName, setUserName] =
    useState("Traveler");

  const [wishlistCount, setWishlistCount] =
    useState(0);

  useEffect(() => {
    loadNavbarData();

    window.addEventListener(
      "storage",
      loadNavbarData
    );

    return () => {
      window.removeEventListener(
        "storage",
        loadNavbarData
      );
    };
  }, []);

  const loadNavbarData = () => {
    const userLogin =
      localStorage.getItem("isLoggedIn") ===
      "true";

    const adminLogin =
      localStorage.getItem("adminLoggedIn") ===
      "true";

    const storedUserName =
      localStorage.getItem("userName") ||
      "Traveler";

    const wishlist =
      JSON.parse(
        localStorage.getItem(
          "travelverseWishlist"
        ) || "[]"
      );

    setWishlistCount(wishlist.length);

    setIsLoggedIn(userLogin);

    setIsAdminLoggedIn(adminLogin);

    setUserName(storedUserName);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleUserLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    localStorage.removeItem(
      "travelverseUser"
    );
    localStorage.removeItem(
      "travelverseToken"
    );

    setIsLoggedIn(false);

    closeMenu();

    navigate("/");

    window.location.reload();
  };

  const handleAdminLogout = () => {
    localStorage.removeItem(
      "adminLoggedIn"
    );

    localStorage.removeItem("adminUser");

    setIsAdminLoggedIn(false);

    closeMenu();

    navigate("/");

    window.location.reload();
  };
  return (
  <header className="tv-navbar">
    <div className="tv-navbar-container">

      {/* LOGO */}

      <Link
        to="/"
        className="tv-navbar-logo"
        onClick={closeMenu}
      >
        <span className="logo-icon">✈</span>

        <div className="logo-text">
          <h2>TravelVerse</h2>
          <p>Book. Explore. Repeat.</p>
        </div>
      </Link>

      {/* DESKTOP NAV */}

      <nav className="tv-navbar-links desktop-nav">

        {!isAdminLoggedIn && (
          <>
            <NavLink to="/">Home</NavLink>

            <NavLink to="/destinations">
              Destinations
            </NavLink>

            <NavLink to="/flights">
              Flights
            </NavLink>

            <NavLink to="/hotels">
              Hotels
            </NavLink>

            <NavLink to="/packages">
              Packages
            </NavLink>

            <NavLink to="/offers">
              Offers
            </NavLink>

            <NavLink to="/wishlist">

              ❤️ Wishlist

              {wishlistCount > 0 && (
                <span className="wishlist-count">
                  {wishlistCount}
                </span>
              )}

            </NavLink>

            <NavLink to="/help-center">
              Help Center
            </NavLink>
          </>
        )}

        {isLoggedIn && !isAdminLoggedIn && (
          <>
            <NavLink to="/my-trips">
              My Trips
            </NavLink>

            <NavLink to="/profile">
              Profile
            </NavLink>
          </>
        )}

        {isAdminLoggedIn && (
          <NavLink to="/admin-dashboard">
            Admin Dashboard
          </NavLink>
        )}

      </nav>

      {/* RIGHT ACTIONS */}

      <div className="tv-navbar-actions desktop-actions">

        {!isLoggedIn &&
          !isAdminLoggedIn && (
            <>
              <Link
                to="/login"
                className="nav-login-btn"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="nav-register-btn"
              >
                Register
              </Link>

              <Link
                to="/admin-login"
                className="nav-admin-btn"
              >
                Admin
              </Link>
            </>
          )}

        {isLoggedIn &&
          !isAdminLoggedIn && (
            <>
              <div className="nav-user-chip">

                👋 {userName}

              </div>

              <button
                className="nav-logout-btn"
                onClick={handleUserLogout}
              >
                Logout
              </button>
            </>
          )}

        {isAdminLoggedIn && (
          <>
            <div className="nav-user-chip admin-chip">
              Admin Panel
            </div>

            <button
              className="nav-logout-btn"
              onClick={handleAdminLogout}
            >
              Logout
            </button>
          </>
        )}

      </div>

      {/* MOBILE TOGGLE */}

      <button
        className="tv-mobile-toggle"
        onClick={() =>
          setMenuOpen(!menuOpen)
        }
      >
        {menuOpen ? "✕" : "☰"}
      </button>

    </div>
          {/* =========================
          MOBILE MENU
      ========================= */}

      <div
        className={`tv-mobile-menu ${
          menuOpen ? "open" : ""
        }`}
      >
        <div className="tv-mobile-menu-inner">

          {!isAdminLoggedIn && (
            <>
              <NavLink
                to="/"
                onClick={closeMenu}
              >
                Home
              </NavLink>

              <NavLink
                to="/destinations"
                onClick={closeMenu}
              >
                Destinations
              </NavLink>

              <NavLink
                to="/flights"
                onClick={closeMenu}
              >
                Flights
              </NavLink>

              <NavLink
                to="/hotels"
                onClick={closeMenu}
              >
                Hotels
              </NavLink>

              <NavLink
                to="/packages"
                onClick={closeMenu}
              >
                Packages
              </NavLink>

              <NavLink
                to="/offers"
                onClick={closeMenu}
              >
                Offers
              </NavLink>

              <NavLink
                to="/wishlist"
                onClick={closeMenu}
              >
                ❤️ Wishlist ({wishlistCount})
              </NavLink>

              <NavLink
                to="/help-center"
                onClick={closeMenu}
              >
                Help Center
              </NavLink>
            </>
          )}

          {isLoggedIn &&
            !isAdminLoggedIn && (
              <>
                <NavLink
                  to="/my-trips"
                  onClick={closeMenu}
                >
                  My Trips
                </NavLink>

                <NavLink
                  to="/profile"
                  onClick={closeMenu}
                >
                  Profile
                </NavLink>

                <button
                  className="mobile-action-btn logout"
                  onClick={handleUserLogout}
                >
                  Logout
                </button>
              </>
            )}

          {!isLoggedIn &&
            !isAdminLoggedIn && (
              <div className="mobile-auth-buttons">

                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="mobile-action-btn login"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="mobile-action-btn register"
                >
                  Register
                </Link>

                <Link
                  to="/admin-login"
                  onClick={closeMenu}
                  className="mobile-action-btn admin"
                >
                  Admin
                </Link>

              </div>
            )}

          {isAdminLoggedIn && (
            <>
              <NavLink
                to="/admin-dashboard"
                onClick={closeMenu}
              >
                Admin Dashboard
              </NavLink>

              <button
                className="mobile-action-btn logout"
                onClick={handleAdminLogout}
              >
                Logout
              </button>
            </>
          )}

        </div>
      </div>
    </header>
  );
}

export default Navbar;
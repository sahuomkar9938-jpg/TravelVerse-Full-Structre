import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

/* =========================
   PUBLIC PAGES
========================= */
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import HelpCenter from "../pages/HelpCenter";
import NotFound from "../pages/NotFound";

/* =========================
   DESTINATION PAGES
========================= */
import Destinations from "../pages/Destinations";
import DestinationDetails from "../pages/DestinationDetails";

/* =========================
   FLIGHT PAGES
========================= */
import Flights from "../pages/Flights";
import FlightSearch from "../pages/FlightSearch";
import FlightResults from "../pages/FlightResults";

/* =========================
   HOTEL PAGES
========================= */
import Hotels from "../pages/Hotels";
import HotelDetails from "../pages/HotelDetails";

/* =========================
   PACKAGE PAGES
========================= */
import Packages from "../pages/Packages";
import PackageDetails from "../pages/PackageDetails";
import Offers from "../pages/Offers";

/* =========================
   AUTH PAGES
========================= */
import Login from "../pages/Login";
import Register from "../pages/Register";

/* =========================
   USER PAGES
========================= */
import Profile from "../pages/Profile";
import Wishlist from "../pages/Wishlist";
import Bookings from "../pages/Bookings";
import BookingDetails from "../pages/BookingDetails";
import Notifications from "../pages/Notifications";
import TripDetails from "../pages/TripDetails";
import Checkout from "../pages/Checkout";
import Dashboard from "../pages/Dashboard";
import UserDashboard from "../pages/UserDashboard";

/* =========================
   ADMIN PAGES
========================= */
import AdminLogin from "../pages/AdminLogin";
import AdminDashboard from "../pages/AdminDashboard";
import AdminHotels from "../pages/AdminHotels";
import AdminFlights from "../pages/AdminFlights";
import AdminPackages from "../pages/AdminPackages";
import AdminBookings from "../pages/AdminBookings";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* =========================
            PUBLIC
        ========================= */}

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/help-center"
          element={<HelpCenter />}
        />

        {/* =========================
            DESTINATIONS
        ========================= */}

        <Route
          path="/destinations"
          element={<Destinations />}
        />

        <Route
          path="/destinations/:id"
          element={<DestinationDetails />}
        />

        {/* =========================
            FLIGHTS
        ========================= */}

        <Route
          path="/flights"
          element={<Flights />}
        />

        <Route
          path="/flight-search"
          element={<FlightSearch />}
        />

        <Route
          path="/flight-results"
          element={<FlightResults />}
        />

        {/* =========================
            HOTELS
        ========================= */}

        <Route
          path="/hotels"
          element={<Hotels />}
        />

        <Route
          path="/hotels/:id"
          element={<HotelDetails />}
        />

        {/* Compatibility Route */}
        <Route
          path="/hotel/:id"
          element={<HotelDetails />}
        />

        {/* =========================
            PACKAGES
        ========================= */}

        <Route
          path="/packages"
          element={<Packages />}
        />

        <Route
          path="/packages/:id"
          element={<PackageDetails />}
        />

        <Route
          path="/offers"
          element={<Offers />}
        />

        {/* =========================
            CHECKOUT
        ========================= */}

        <Route
          path="/checkout"
          element={<Checkout />}
        />

        {/* =========================
            AUTH
        ========================= */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* =========================
            USER
        ========================= */}

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/wishlist"
          element={<Wishlist />}
        />

        <Route
          path="/bookings"
          element={<Bookings />}
        />

        <Route
          path="/bookings/:id"
          element={<BookingDetails />}
        />

        <Route
          path="/my-trips"
          element={<Bookings />}
        />

        <Route
          path="/notifications"
          element={<Notifications />}
        />

        <Route
          path="/trip-details/:id"
          element={<TripDetails />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/user-dashboard"
          element={<UserDashboard />}
        />

        {/* =========================
            ADMIN
        ========================= */}

        <Route
          path="/admin-login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin-hotels"
          element={<AdminHotels />}
        />

        <Route
          path="/admin-flights"
          element={<AdminFlights />}
        />

        <Route
          path="/admin-packages"
          element={<AdminPackages />}
        />

        <Route
          path="/admin-bookings"
          element={<AdminBookings />}
        />

        {/* =========================
            404
        ========================= */}

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
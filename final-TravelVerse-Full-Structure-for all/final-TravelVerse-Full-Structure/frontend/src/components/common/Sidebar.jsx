import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2 className="sidebar-logo">
        TravelVerse
      </h2>

      <ul>

        <li>
          <Link to="/dashboard">
            Dashboard
          </Link>
        </li>

        <li>
          <Link to="/bookings">
            My Bookings
          </Link>
        </li>

        <li>
          <Link to="/wishlist">
            Wishlist
          </Link>
        </li>

        <li>
          <Link to="/profile">
            Profile
          </Link>
        </li>

        <li>
          <Link to="/contact">
            Contact
          </Link>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;
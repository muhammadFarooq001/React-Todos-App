import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar({ isAuthenticated, onLogout }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand-wrap">
          <div className="brand-badge">T</div>
          <h1 className="brand-title">Taskflow Studio</h1>
        </div>

        <nav className="topbar-nav" aria-label="Main navigation">
          <NavLink to="/" className={({ isActive }) => `topbar-link ${isActive ? "active" : ""}`}>
            Dashboard
          </NavLink>
          <NavLink to="/summary" className={({ isActive }) => `topbar-link ${isActive ? "active" : ""}`}>
            Summary
          </NavLink>
          {!isAuthenticated && (
            <>
              <NavLink to="/login" className={({ isActive }) => `topbar-link ${isActive ? "active" : ""}`}>
                Login
              </NavLink>
              <NavLink to="/register" className={({ isActive }) => `topbar-link ${isActive ? "active" : ""}`}>
                Register
              </NavLink>
            </>
          )}
          {isAuthenticated && (
            <button type="button" className="logout-btn" onClick={onLogout}>
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
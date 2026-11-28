import { NavLink } from "react-router-dom";
import { Car, Menu, X } from "lucide-react";
import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu after clicking a navigation link.
  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Website logo */}
        <NavLink to="/" className="navbar-logo" onClick={closeMenu}>
          <Car size={28} />
          <span>AutoMarket</span>
        </NavLink>

        {/* Mobile menu button */}
        <button
          className="navbar-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        {/* Navigation links */}
        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <NavLink to="/" onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/vehicles" onClick={closeMenu}>
            Vehicles
          </NavLink>

          <NavLink to="/vin-decoder" onClick={closeMenu}>
            VIN Decoder
          </NavLink>
        </nav>

        {/* Call to action */}
        <NavLink to="/vehicles" className="navbar-cta" onClick={closeMenu}>
          Browse Inventory
        </NavLink>
      </div>
    </header>
  );
}

export default Navbar;

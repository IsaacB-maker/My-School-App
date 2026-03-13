import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState({});
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 900);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 900);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleDropdown = (name) => {
    if (isMobile) {
      setMobileDropdown((prev) => ({ ...prev, [name]: !prev[name] }));
    }
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setMobileDropdown({});
  };

  return (
    <nav className="navbar">
      <h2 className="logo">Bright Future School</h2>

      {/* Hamburger */}
      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>☰</div>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li><NavLink to="/" onClick={closeMenu}>Home</NavLink></li>

        {/* About dropdown */}
        <li className="dropdown">
          <span onClick={() => toggleDropdown("about")}>About Us ▾</span>
          <ul className={`dropdown-menu ${isMobile && mobileDropdown.about ? "show" : ""}`}>
            <li><NavLink to="/about" onClick={closeMenu}>Our School</NavLink></li>
            <li><NavLink to="/about#staff" onClick={closeMenu}>Staff</NavLink></li>
          </ul>
        </li>

        {/* Academics dropdown */}
        <li className="dropdown">
          <span onClick={() => toggleDropdown("academics")}>Academics ▾</span>
          <ul className={`dropdown-menu ${isMobile && mobileDropdown.academics ? "show" : ""}`}>
            <li><NavLink to="/academics" onClick={closeMenu}>Overview</NavLink></li>
            <li><NavLink to="/academics#primary" onClick={closeMenu}>Primary</NavLink></li>
            <li><NavLink to="/academics#secondary" onClick={closeMenu}>Secondary</NavLink></li>
          </ul>
        </li>

        <li><NavLink to="/admission" onClick={closeMenu}>Admission</NavLink></li>

        {/* News dropdown */}
        <li className="dropdown">
          <span onClick={() => toggleDropdown("news")}>News & Events ▾</span>
          <ul className={`dropdown-menu ${isMobile && mobileDropdown.news ? "show" : ""}`}>
            <li><NavLink to="/news" onClick={closeMenu}>News</NavLink></li>
            <li><NavLink to="/news#events" onClick={closeMenu}>Events</NavLink></li>
          </ul>
        </li>

        <li><NavLink to="/gallery" onClick={closeMenu}>Gallery</NavLink></li>
        <li><NavLink to="/contact" onClick={closeMenu}>Contact</NavLink></li>
      </ul>
    </nav>
  );
}

export default Navbar;

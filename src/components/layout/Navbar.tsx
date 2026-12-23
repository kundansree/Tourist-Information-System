
import { useState } from "react";
import { Compass, ArrowUpRight, Menu, X } from "lucide-react";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="travel-navbar">
      <a href="#home" className="travel-logo">
        <Compass size={28} strokeWidth={1.5} />
        <span>TERRAVOYAGE<span className="logo-dot">.</span></span>
      </a>

      <nav className={`travel-nav-links ${menuOpen ? "nav-open" : ""}`}>
        <a href="#home" onClick={() => setMenuOpen(false)}>
          Home
        </a>
        <a href="#terrain" onClick={() => setMenuOpen(false)}>
          Discover
        </a>
      </nav>

      <a href="#terrain" className="nav-cta">
        Start exploring
        <ArrowUpRight size={17} />
      </a>

      <button
        className="mobile-menu"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}

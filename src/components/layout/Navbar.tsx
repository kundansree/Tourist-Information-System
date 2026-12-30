import { useState } from "react";
import { Compass, ArrowUpRight, Menu, X } from "lucide-react";
import "./Navbar.css";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="travel-navbar">
            <a
                href="#home"
                className="travel-logo"
                onClick={closeMenu}
            >
                <Compass size={28} strokeWidth={1.5} />

                <span>
                    TERRAVOYAGE
                    <span className="logo-dot">.</span>
                </span>
            </a>

            <nav
                id="travel-navigation"
                aria-label="Main navigation"
                className={`travel-nav-links ${
                    menuOpen ? "nav-open" : ""
                }`}
            >
                <a href="#home" onClick={closeMenu}>
                    Home
                </a>

                <a href="#destinations" onClick={closeMenu}>
                    Destinations
                </a>

                <a href="#discover" onClick={closeMenu}>
                    Discover
                </a>
            </nav>

            <a href="#discover" className="nav-cta">
                Start exploring
                <ArrowUpRight size={17} />
            </a>

            <button
                type="button"
                className="mobile-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="travel-navigation"
                onClick={() => setMenuOpen(!menuOpen)}
            >
                {menuOpen ? <X /> : <Menu />}
            </button>
        </header>
    );
}

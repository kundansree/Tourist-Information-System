import {
    Compass,
    ArrowUpRight,
    ArrowUp,
    Code2,
} from "lucide-react";

import "./Footer.css";

export default function Footer() {
    return (
        <footer className="travel-footer">
            <div className="footer-heading">
                <div>
                    <p className="footer-eyebrow">
                        THE JOURNEY NEVER ENDS.
                    </p>

                    <h2>
                        Stay <span>curious.</span>
                    </h2>
                </div>

                <p className="footer-message">
                    There is always another road, another story
                    and another place waiting to be discovered.
                </p>
            </div>

            <div className="footer-grid">
                <div className="footer-brand">
                    <a href="#home" className="footer-logo">
                        <Compass size={30} strokeWidth={1.5} />

                        <span>
                            TERRAVOYAGE<span>.</span>
                        </span>
                    </a>

                    <p>
                        A digital travel discovery experience
                        for the endlessly curious.
                    </p>

                    <span className="footer-version">
                        VERSION 2.0
                    </span>
                </div>

                <div className="footer-links">
                    <h3>EXPLORE</h3>

                    <a href="#home">Home</a>
                    <a href="#destinations">Destinations</a>
                    <a href="#discover">Discover</a>
                </div>

                <div className="footer-links">
                    <h3>THE PROJECT</h3>

                    <a
                        href="https://github.com/kundansree/Tourist-Information-System"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Code2 size={16} />
                        GitHub Repository
                        <ArrowUpRight size={14} />
                    </a>

                    <span>Travel Discovery Platform</span>
                    <span>Built with React & TypeScript</span>
                </div>
            </div>

            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} TERRAVOYAGE.
                    All rights reserved.
                </p>

                <span className="footer-credit">
                    Developed by Kundan Sree Dondapati
                </span>

                <a href="#home" className="footer-top">
                    BACK TO TOP
                    <ArrowUp size={16} />
                </a>
            </div>
        </footer>
    );
}

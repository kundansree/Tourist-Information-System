import { useState } from "react";
import { categories, destinations } from "../../data/destinations";
import DragTilt from "../animations/DragTilt";
import "./FeaturedDestinations.css";

export default function FeaturedDestinations() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredDestinations =
        activeCategory === "All"
            ? destinations
            : destinations.filter(
                  (destination) =>
                      destination.category === activeCategory
              );

    return (
        <section
            id="destinations"
            className="featured-destinations"
        >
            {/* Section heading */}

            <div className="destinations-header">
                <div>
                    <p className="destinations-eyebrow">
                        03 — PLACES WORTH GETTING LOST IN
                    </p>

                    <h2 className="destinations-title">
                        Find your next
                        <br />
                        <span>adventure.</span>
                    </h2>
                </div>

                <p className="destinations-intro">
                    From towering mountains to timeless cities,
                    discover extraordinary destinations and find
                    a little more of yourself along the way.
                </p>
            </div>

            {/* Category filters */}

            <div className="destination-controls">
                <div
                    className="destination-filters"
                    role="group"
                    aria-label="Filter destinations"
                >
                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            aria-pressed={activeCategory === category}
                            className={`filter-button ${
                                activeCategory === category
                                    ? "active"
                                    : ""
                            }`}
                            onClick={() =>
                                setActiveCategory(category)
                            }
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <span
                    className="destination-count"
                    aria-live="polite"
                >
                    {String(filteredDestinations.length).padStart(
                        2,
                        "0"
                    )}{" "}
                    DESTINATIONS
                </span>
            </div>

            {/* Interaction hint */}

            <p
                className="hidden md:block"
                style={{
                    color: "#a99560",
                    fontSize: "10px",
                    letterSpacing: "0.2em",
                    marginBottom: "20px",
                }}
            >
                ↔ CLICK AND DRAG A CARD TO EXPLORE
            </p>

            {/* Destination cards */}

            <div className="destinations-grid">
                {filteredDestinations.map((destination) => (
                    <DragTilt
                        key={destination.id}
                        maxTilt={15}
                    >
                        <article className="destination-card">
                            <div className="destination-image-wrapper">
                                <img
                                    src={`${import.meta.env.BASE_URL}destinations/${destination.image}`}
                                    alt={`${destination.name}, ${destination.category} destination`}
                                    className="destination-image"
                                    loading="lazy"
                                    draggable={false}
                                />

                                <div className="destination-overlay" />

                                <span className="destination-number">
                                    {String(destination.id).padStart(
                                        2,
                                        "0"
                                    )}
                                </span>

                                <span className="destination-category">
                                    {destination.category}
                                </span>

                                <div className="destination-image-text">
                                    <p>{destination.tagline}</p>

                                    <h3>{destination.name}</h3>
                                </div>
                            </div>

                            <div className="destination-details">
                                <p className="destination-location">
                                    {destination.location}
                                </p>

                                <p className="destination-description">
                                    {destination.description}
                                </p>

                                <div className="destination-meta">
                                    <div>
                                        <span className="best-time-label">
                                            BEST TIME TO VISIT
                                        </span>

                                        <p className="best-time-value">
                                            {destination.bestTime}
                                        </p>
                                    </div>

                                    <a
                                        className="destination-explore"
                                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                            destination.location
                                        )}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Explore ${destination.name} on Google Maps`}
                                    >
                                        ↗
                                    </a>
                                </div>
                            </div>
                        </article>
                    </DragTilt>
                ))}
            </div>

            {/* Section footer */}

            <div className="destinations-footer">
                <span>THE WORLD IS YOURS TO EXPLORE.</span>
                <span>03 / THE DESTINATIONS</span>
            </div>
        </section>
    );
}

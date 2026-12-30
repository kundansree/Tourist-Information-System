import { useState } from "react";
import {
    Compass,
    Shuffle,
    ArrowUpRight,
    MapPin,
    CalendarDays,
} from "lucide-react";

import { destinations } from "../../data/destinations";
import type { Destination } from "../../data/destinations";

import "./SurpriseDestination.css";

export default function SurpriseDestination() {
    const [selected, setSelected] =
        useState<Destination | null>(null);

    function discoverDestination() {
        const available = destinations.filter(
            (destination) => destination.id !== selected?.id
        );

        const randomIndex = Math.floor(
            Math.random() * available.length
        );

        setSelected(available[randomIndex]);
    }

    return (
        <div className="surprise-section">
            <div className="surprise-intro">
                <div className="surprise-compass">
                    <Compass size={30} strokeWidth={1.3} />
                </div>

                <p className="surprise-eyebrow">
                    THE DISCOVERY COMPASS
                </p>

                <h3>Let curiosity lead the way.</h3>

                <p className="surprise-description">
                    Not sure where to go next? Leave the
                    planning behind for a moment and discover
                    somewhere unexpected.
                </p>

                <button
                    type="button"
                    className="surprise-button"
                    onClick={discoverDestination}
                >
                    <Shuffle size={18} />

                    {selected
                        ? "Surprise me again"
                        : "Surprise me"}

                    <ArrowUpRight size={18} />
                </button>
            </div>

            <div aria-live="polite">
                {selected && (
                    <article className="surprise-result">
                        <div className="surprise-image-wrapper">
                            <img
                                src={`${import.meta.env.BASE_URL}destinations/${selected.image}`}
                                alt={selected.name}
                                className="surprise-image"
                                loading="lazy"
                                decoding="async"
                            />

                            <span className="surprise-category">
                                {selected.category}
                            </span>
                        </div>

                        <div className="surprise-details">
                            <p className="surprise-eyebrow">
                                YOUR NEXT ADVENTURE
                            </p>

                            <h4>{selected.name}</h4>

                            <p className="surprise-tagline">
                                {selected.tagline}
                            </p>

                            <p className="surprise-result-description">
                                {selected.description}
                            </p>

                            <div className="surprise-meta">
                                <span>
                                    <MapPin size={16} />
                                    {selected.location}
                                </span>

                                <span>
                                    <CalendarDays size={16} />
                                    {selected.bestTime}
                                </span>
                            </div>

                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                    `${selected.name}, ${selected.location}`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="surprise-explore"
                            >
                                Explore destination
                                <ArrowUpRight size={18} />
                            </a>
                        </div>
                    </article>
                )}
            </div>
        </div>
    );
}
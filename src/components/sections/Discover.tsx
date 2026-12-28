import { useState } from "react";
import type { FormEvent } from "react";
import "./Discover.css";

type SearchCategory =
    | "tourist attractions"
    | "hotels"
    | "restaurants";

interface Coordinates {
    latitude: number;
    longitude: number;
}

const searchCategories: {
    label: string;
    value: SearchCategory;
    icon: string;
    description: string;
}[] = [
    {
        label: "Attractions",
        value: "tourist attractions",
        icon: "mountain",
        description: "Discover remarkable places",
    },
    {
        label: "Hotels",
        value: "hotels",
        icon: "hotel",
        description: "Find somewhere to stay",
    },
    {
        label: "Restaurants",
        value: "restaurants",
        icon: "restaurant",
        description: "Explore local flavours",
    },
];

function CategoryIcon({ name }: { name: string }) {
    return (
        <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {name === "mountain" && (
                <>
                    <path d="M2 20 9 7l5 9 3-5 5 9H2Z" />
                    <path d="m6.5 12 2.5 2 2.5-2" />
                </>
            )}

            {name === "hotel" && (
                <>
                    <path d="M3 18V5M21 18v-6" />
                    <path d="M3 15h18M3 9h6v6" />
                    <path d="M9 10h9a3 3 0 0 1 3 3v2" />
                    <path d="M3 18v2M21 18v2" />
                </>
            )}

            {name === "restaurant" && (
                <>
                    <path d="M4 3v6a3 3 0 0 0 6 0V3" />
                    <path d="M7 3v18" />
                    <path d="M19 3c-3 2-4 5-4 9h4" />
                    <path d="M19 3v18" />
                </>
            )}
        </svg>
    );
}

export default function Discover() {
    const [destination, setDestination] = useState("");
    const [category, setCategory] =
        useState<SearchCategory>("tourist attractions");

    const [coordinates, setCoordinates] =
        useState<Coordinates | null>(null);

    const [locating, setLocating] = useState(false);
    const [error, setError] = useState("");

    const detectLocation = () => {
        setError("");

        if (!navigator.geolocation) {
            setError(
                "Your browser does not support location detection."
            );
            return;
        }

        setLocating(true);

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setCoordinates({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                });

                setDestination("");
                setLocating(false);
            },

            (locationError) => {
                setLocating(false);

                switch (locationError.code) {
                    case 1:
                        setError(
                            "Location permission was denied. Please enter a city manually."
                        );
                        break;

                    case 2:
                        setError(
                            "Your location is unavailable. Please try again or enter a city."
                        );
                        break;

                    case 3:
                        setError(
                            "Location detection timed out. Please try again."
                        );
                        break;

                    default:
                        setError(
                            "Unable to detect your location."
                        );
                }
            },

            {
                enableHighAccuracy: false,
                timeout: 15000,
                maximumAge: 60000,
            }
        );
    };

    const handleSearch = (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();
        setError("");

        let query: string;

        if (coordinates) {
            query = `${category} near ${coordinates.latitude},${coordinates.longitude}`;
        } else if (destination.trim()) {
            query = `${category} in ${destination.trim()}`;
        } else {
            setError(
                "Enter a destination or use your current location."
            );
            return;
        }

        const mapsUrl =
            `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

        window.open(
            mapsUrl,
            "_blank",
            "noopener,noreferrer"
        );
    };

    const selectPopularDestination = (city: string) => {
        setDestination(city);
        setCoordinates(null);
        setError("");
    };

    return (
        <section id="discover" className="discover-section">
            <div className="discover-layout">

                {/* Left side — Editorial heading */}

                <div className="discover-heading">
                    <p className="discover-eyebrow">
                        04 — YOUR JOURNEY STARTS HERE
                    </p>

                    <h2 className="discover-title">
                        Where to
                        <br />
                        <span>next?</span>
                    </h2>

                    <p className="discover-description">
                        A new city. A familiar road.
                        An unexpected discovery.
                        Find the places that make your
                        journey unforgettable.
                    </p>

                    <div className="discover-coordinates">
                        <span className="discover-dot" />
                        EVERYWHERE IS SOMEWHERE.
                    </div>
                </div>

                {/* Right side — Search form */}

                <form
                    className="discover-form"
                    onSubmit={handleSearch}
                >
                    <div className="discover-form-header">
                        <span>THE EXPLORER TOOLKIT</span>
                        <span>01 / SEARCH</span>
                    </div>

                    <div className="discover-field">
                        <label htmlFor="destination-input">
                            YOUR DESTINATION
                        </label>

                        <div className="discover-input-wrapper">
                            <svg
                                width="22"
                                height="22"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                aria-hidden="true"
                            >
                                <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
                                <circle cx="12" cy="10" r="3" />
                            </svg>

                            <input
                                id="destination-input"
                                type="text"
                                placeholder={
                                    coordinates
                                        ? "Current location detected"
                                        : "Enter a city or destination"
                                }
                                value={destination}
                                disabled={locating}
                                onChange={(event) => {
                                    setDestination(
                                        event.target.value
                                    );
                                    setCoordinates(null);
                                    setError("");
                                }}
                            />

                            {coordinates && (
                                <button
                                    type="button"
                                    className="clear-location"
                                    aria-label="Clear current location"
                                    onClick={() =>
                                        setCoordinates(null)
                                    }
                                >
                                    ×
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Location detection */}

                    <button
                        type="button"
                        className="location-button"
                        onClick={detectLocation}
                        disabled={locating}
                    >
                        <svg
                            width="17"
                            height="17"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            aria-hidden="true"
                        >
                            <circle cx="12" cy="12" r="7" />
                            <circle cx="12" cy="12" r="2" />
                            <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
                        </svg>

                        {locating
                            ? "Detecting your location..."
                            : coordinates
                              ? "Current location detected"
                              : "Use my current location"}
                    </button>

                    {/* Category selection */}

                    <div className="discover-field">
                        <p className="discover-label">
                            WHAT ARE YOU LOOKING FOR?
                        </p>

                        <div
                            className="discover-categories"
                            role="group"
                            aria-label="Search category"
                        >
                            {searchCategories.map((item) => (
                                <button
                                    type="button"
                                    key={item.value}
                                    aria-pressed={
                                        category === item.value
                                    }
                                    className={`discover-category ${
                                        category === item.value
                                            ? "selected"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        setCategory(item.value)
                                    }
                                >
                                    <CategoryIcon
                                        name={item.icon}
                                    />

                                    <strong>{item.label}</strong>

                                    <span>
                                        {item.description}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Validation message */}

                    {error && (
                        <p
                            className="discover-error"
                            role="alert"
                        >
                            {error}
                        </p>
                    )}

                    {/* Search button */}

                    <button
                        type="submit"
                        className="discover-submit"
                        disabled={locating}
                    >
                        <span>Start exploring</span>

                        <span className="discover-submit-arrow">
                            ↗
                        </span>
                    </button>

                    <p className="discover-note">
                        Explore real-world locations through
                        Google Maps.
                    </p>

                    {/* Popular searches */}

                    <div className="popular-destinations">
                        <p>POPULAR SEARCHES</p>

                        <div>
                            {[
                                "Hyderabad",
                                "Goa",
                                "Jaipur",
                                "Manali",
                            ].map((city) => (
                                <button
                                    type="button"
                                    key={city}
                                    disabled={locating}
                                    onClick={() =>
                                        selectPopularDestination(city)
                                    }
                                >
                                    {city}
                                </button>
                            ))}
                        </div>
                    </div>
                </form>
            </div>

            <div className="discover-footer">
                <span>THE NEXT CHAPTER IS YOURS.</span>
                <span>04 / THE EXPLORATION</span>
            </div>
        </section>
    );
}

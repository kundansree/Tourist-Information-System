import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import "./TornPaperIntro.css";

interface IntroProps {
    onComplete: () => void;
}

export default function TornPaperIntro({ onComplete }: IntroProps) {
    const container = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            onComplete();
            return;
        }

        const ctx = gsap.context(() => {
            gsap.set(".newspaper-strip", {
                opacity: 1,
                xPercent: 0,
                rotation: 0,
            });

            gsap.set(".intro-content", {
                opacity: 0,
                y: 20,
            });

            gsap.set(
                ".intro-brand, .intro-edition, .intro-footer, .halftone",
                { opacity: 0 }
            );

            const timeline = gsap.timeline({ onComplete });

            timeline
                .to(
                    ".newspaper-strip",
                    {
                        xPercent: (i) => (i % 2 === 0 ? -115 : 115),
                        rotation: (i) => (i % 2 === 0 ? -3 : 3),
                        duration: 1.1,
                        stagger: 0.08,
                        ease: "power3.inOut",
                    },
                    0.4
                )

                .to(".newspaper-layer", {
                    autoAlpha: 0,
                    duration: 0.1,
                })

                .to(".intro-content", {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    ease: "power2.out",
                })

                .to(
                    ".intro-brand, .intro-edition, .intro-footer",
                    {
                        opacity: 1,
                        duration: 0.5,
                    },
                    "<"
                )

                .to(
                    ".halftone",
                    {
                        opacity: 0.35,
                        duration: 0.5,
                    },
                    "<"
                )

                .to(container.current, {
                    autoAlpha: 0,
                    duration: 0.9,
                    delay: 1.2,
                    ease: "power2.inOut",
                });
        }, container);

        return () => ctx.revert();
    }, [onComplete]);

    return (
        <div ref={container} className="torn-intro">
            <div className="intro-poster">
                <div className="halftone halftone-top" />
                <div className="halftone halftone-bottom" />

                <div className="intro-brand">
                    TERRAVOYAGE
                </div>

                <div className="intro-edition">
                    THE EXPLORER EDITION — 001
                </div>

                <div className="intro-content">
                    <span className="intro-kicker">
                        THE WORLD IS YOURS TO
                    </span>

                    <h1 className="intro-title">
                        EXPLORE.
                    </h1>

                    <p className="intro-subtitle">
                        GO BEYOND THE ORDINARY.
                    </p>
                </div>

                <div className="intro-footer">
                    <span>27° 59′ N — 86° 55′ E</span>
                    <span>THE ART OF GETTING LOST ↗</span>
                </div>
            </div>

            <div className="newspaper-layer" aria-hidden="true">
                {Array.from({ length: 7 }, (_, i) => (
                    <div className="newspaper-strip" key={i}>
                        <div className="newspaper-content">
                            {Array.from({ length: 5 }, (_, j) => (
                                <article key={j}>
                                    <h2>
                                        {[
                                            "THE WORLD",
                                            "BEYOND BORDERS",
                                            "THE UNKNOWN",
                                            "NEW HORIZONS",
                                            "THE JOURNEY",
                                        ][j]}
                                    </h2>

                                    <p>
                                        The world belongs to those who wander.
                                        Beyond the familiar roads lie extraordinary
                                        landscapes, untold stories and remarkable
                                        discoveries. Every journey begins with
                                        curiosity and the courage to explore.
                                    </p>

                                    <p>
                                        Mountains rise above the clouds as distant
                                        horizons invite travellers to discover
                                        the beauty of the unknown.
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <button
                type="button"
                className="skip-intro"
                onClick={onComplete}
            >
                SKIP INTRO ↗
            </button>
        </div>
    );
}

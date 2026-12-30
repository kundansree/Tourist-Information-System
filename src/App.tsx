import { useCallback, useState } from "react";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import WireTerrain from "./components/originkit/ui/wire-terrain";
import TornPaperIntro from "./components/animations/TornPaperIntro";
import FeaturedDestinations from "./components/sections/FeaturedDestinations";
import Discover from "./components/sections/Discover";
import SurpriseDestination from "./components/sections/SurpriseDestination";
import Footer from "./components/layout/Footer";

export default function App() {
    const [showIntro, setShowIntro] = useState(true);

    const finishIntro = useCallback(() => {
        setShowIntro(false);
    }, []);

    return (
        <>
            {showIntro && (
                <TornPaperIntro onComplete={finishIntro} />
            )}

            <div inert={showIntro}>
                <Navbar />

                <main>
                    {/* Section 01 — Hero */}

                    <Hero ready={!showIntro} />

                    {/* Section 02 — Terrain */}

                    <section
                        id="terrain"
                        className="relative overflow-hidden bg-[#151b17] text-[#e5dfd2]"
                    >
                        <div className="relative z-10 px-[7%] pt-24 pb-10 md:pt-28 md:pb-12">
                            <p className="mb-6 text-xs font-medium tracking-[0.3em] text-[#d4b66a]">
                                02 — INTO THE UNKNOWN
                            </p>

                            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                                <h2
                                    className="text-5xl leading-[1.05] md:text-8xl"
                                    style={{
                                        fontFamily: "Anton, sans-serif",
                                    }}
                                >
                                    There is more
                                    <br />
                                    to discover.
                                </h2>

                                <p className="max-w-sm text-base leading-relaxed text-[#bdbdb3] md:pb-2">
                                    Beyond the familiar lies a world
                                    waiting to be explored. Every road
                                    leads somewhere extraordinary.
                                </p>
                            </div>
                        </div>

                        <div className="relative overflow-hidden bg-[#151b17]">
                            <WireTerrain
                                background="#151b17"
                                lineColor="#a99560"
                                accent="#d4b66a"
                                density={75}
                                speed={35}
                                relief={85}
                                sunSize={85}
                                cameraHeight={94}
                                hover={45}
                                style={{
                                    width: "100%",
                                    height: "clamp(340px, 65vh, 650px)",
                                    minWidth: 0,
                                    minHeight: 0,
                                }}
                            />

                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#151b17] to-transparent"
                            />

                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#151b17] to-transparent"
                            />
                        </div>

                        {/* Interactive Discovery Compass */}

                        <SurpriseDestination />

                        <div className="mx-[7%] flex flex-wrap items-center justify-between gap-4 border-t border-[#e5dfd2]/15 py-8">
                            <span className="text-[10px] tracking-[0.25em] text-[#d4b66a]">
                                THE ART OF GETTING LOST
                            </span>

                            <span className="text-[10px] tracking-[0.2em] text-[#bdbdb3]">
                                02 / THE DISCOVERY
                            </span>
                        </div>
                    </section>

                    {/* Section 03 — Featured Destinations */}

                    <FeaturedDestinations />

                    {/* Section 04 — Discovery System */}

                    <Discover />
                </main>

                <Footer />
            </div>
        </>
    );
}
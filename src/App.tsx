
import { useCallback, useState } from "react";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import WireTerrain from "./components/originkit/ui/wire-terrain";
import TornPaperIntro from "./components/animations/TornPaperIntro";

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
          <Hero ready={!showIntro} />

          <section
            id="terrain"
            className="relative bg-[#151b17] text-[#e5dfd2]"
          >
            <div className="px-[7%] py-24">
              <p className="mb-5 text-xs tracking-[0.3em] text-[#d4b66a]">
                02 — INTO THE UNKNOWN
              </p>

              <h2
                className="text-5xl md:text-8xl"
                style={{ fontFamily: "Anton, sans-serif" }}
              >
                There is more
                <br />
                to discover.
              </h2>

              <p className="mt-6 max-w-md leading-relaxed text-[#bdbdb3]">
                Beyond the familiar lies a world waiting
                to be explored.
              </p>
            </div>

            <div className="relative overflow-hidden bg-black">
              <WireTerrain />
            </div>
          </section>
        </main>
      </div>
    </>
  );
}

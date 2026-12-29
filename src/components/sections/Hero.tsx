
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Globe2 } from "lucide-react";
import "./Hero.css";

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  ready: boolean;
}

export default function Hero({ ready }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!ready) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-background",
        { scale: 1.12 },
        { scale: 1, duration: 2.5, ease: "power2.out" }
      );

      gsap.fromTo(
        ".hero-reveal",
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.16,
          ease: "power3.out",
        }
      );

      gsap.to(".hero-background", {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="home" ref={heroRef} className="cinematic-hero">
      <div
        className="hero-background"
        style={{
          backgroundImage: `url("${import.meta.env.BASE_URL}destinations/hero.jpg")`,
        }}
      />

      <div className="hero-overlay" />

      <div className="hero-content">
        <div className="hero-eyebrow hero-reveal">
          <span className="hero-indicator" />
          FOR THE ENDLESSLY CURIOUS
        </div>

        <h1 className="hero-heading">
          <span className="hero-reveal">Beyond</span>
          <span className="hero-reveal hero-accent">
            the ordinary.
          </span>
        </h1>

        <p className="hero-description hero-reveal">
          Discover extraordinary places, unfamiliar roads,
          and unforgettable experiences. Your next adventure
          begins here.
        </p>

        <a href="#destinations" className="hero-button hero-reveal">
          Discover the world
          <span><ArrowUpRight size={22} /></span>
        </a>
      </div>

      <div className="hero-bottom hero-reveal">
        <a href="#terrain" className="hero-scroll">
          <ArrowDown size={18} />
          SCROLL TO EXPLORE
        </a>

        <div className="hero-location">
          <Globe2 size={20} />
          <div>
            <span>THE WORLD AWAITS</span>
            <small>GO WHERE YOU FEEL ALIVE.</small>
          </div>
        </div>

        <span className="hero-index">01 / THE JOURNEY</span>
      </div>
    </section>
  );
}

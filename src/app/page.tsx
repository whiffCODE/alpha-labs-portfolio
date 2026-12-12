
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

// Intro and loading components
import RetroKeyboard from "@/components/RetroKeyboard";
import BootLoader from "@/components/BootLoader";

// Portfolio components
import Navbar from "@/components/Navbar";
import PortfolioHero from "@/components/PortfolioHero";
import AboutSection from "@/components/AboutSection";
import SelectedExperiments from "@/components/SelectedExperiments";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ResearchLab from "@/components/ResearchLab";
import ContactSection from "@/components/ContactSection";

// Transition styles
import "./BootSequence.css";

type Screen = "intro" | "loading" | "main";

const BOOT_DURATION = 2300;

export default function Home() {
  const [screen, setScreen] = useState<Screen>("intro");

  // Prevent duplicate transitions
  const transitionStarted = useRef(false);

  // Handle keyboard completion
  const handleIntroComplete = useCallback(() => {
    if (transitionStarted.current) return;

    transitionStarted.current = true;
    setScreen("loading");
  }, []);

  // Move from boot loader to main portfolio
  useEffect(() => {
    if (screen !== "loading") return;

    const timer = window.setTimeout(() => {
      setScreen("main");
    }, BOOT_DURATION);

    return () => window.clearTimeout(timer);
  }, [screen]);

  // Lock background scrolling during intro and boot
  useEffect(() => {
    const shouldLockScroll = screen !== "main";

    document.body.classList.toggle(
      "boot-scroll-lock",
      shouldLockScroll
    );

    return () => {
      document.body.classList.remove("boot-scroll-lock");
    };
  }, [screen]);

  return (
    <div className={`app-shell screen-${screen}`}>
      {/* =========================================
          SCREEN 1: RETRO KEYBOARD INTRO
      ========================================== */}
      {screen === "intro" && (
        <section
          className="intro-screen screen-transition"
          aria-label="Portfolio introduction"
        >
          <div className="intro-atmosphere" aria-hidden="true" />

          <div className="intro-content">
            <div className="intro-top-label">
              <span className="intro-status-dot" />
              ALPHA LABS / SYSTEM 001
            </div>

            <RetroKeyboard
              onComplete={handleIntroComplete}
            />

            <div className="intro-bottom-label">
              <span>PERSONAL PORTFOLIO</span>
              <span>EST. 2026</span>
            </div>
          </div>
        </section>
      )}

      {/* =========================================
          SCREEN 2: ALPHA LABS BOOT LOADER
      ========================================== */}
      {screen === "loading" && (
        <section
          className="loading-screen screen-transition"
          aria-label="Loading portfolio"
          aria-live="polite"
        >
          <BootLoader />
        </section>
      )}

      
{/* =========================================
    SCREEN 3: MAIN PORTFOLIO
========================================== */}
{screen === "main" && (
  <>
    {/* Fixed navbar, outside animated wrapper */}
    <Navbar />

    <div className="main-screen">
      <main id="main-content">
        <PortfolioHero />

        <AboutSection />

        <SelectedExperiments />

        <SkillsSection />

        <ExperienceSection />

        <ResearchLab />

        <ContactSection />
      </main>
    </div>
  </>
)}

    </div>
  );
}

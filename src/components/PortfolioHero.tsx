
"use client";

import { useEffect, useState, type PointerEvent } from "react";
import "./PortfolioHero.css";

const words = [
  "intelligence.",
  "experiences.",
  "possibilities.",
  "the future.",
];

const floatingLabels = [
  { className: "float-label-one", text: "AI / ML" },
  { className: "float-label-two", text: "CREATIVE CODE" },
  { className: "float-label-three", text: "BUILD / 001" },
];

export default function PortfolioHero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Type, pause, erase, and move to the next word.
  // Each complete word cycle is approximately 2.8 seconds.
  useEffect(() => {
    const currentWord = words[wordIndex];

    let delay = isDeleting ? 30 : 58;

    if (!isDeleting && displayedText.length === currentWord.length) {
      delay = Math.max(
        450,
        2800 -
          currentWord.length * 58 -
          currentWord.length * 30
      );
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentWord.length) {
          setDisplayedText(
            currentWord.slice(0, displayedText.length + 1)
          );
        } else {
          setIsDeleting(true);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(
            displayedText.slice(0, -1)
          );
        } else {
          setIsDeleting(false);
          setWordIndex((current) => (current + 1) % words.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [displayedText, isDeleting, wordIndex]);

  // Interactive spotlight follows the pointer on desktop.
  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    event.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    event.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <div className="portfolio-home" id="home">
      <div className="ambient-background" aria-hidden="true" />

      <section
        className="hero-section"
        onPointerMove={handlePointerMove}
      >
        <div className="hero-spotlight" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-noise" aria-hidden="true" />

        {/* TOP INFORMATION */}
        <div className="hero-topline">
          <span className="topline-left">
            INDEPENDENT DEVELOPER <span>✳</span> AI ENTHUSIAST
          </span>

          <span className="availability">
            <i />
            AVAILABLE FOR OPPORTUNITIES
          </span>
        </div>

        {/* MAIN HERO CONTENT */}
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="eyebrow-star">✳</span>
            <span>WELCOME TO MY PORTFOLIO</span>
            <span className="eyebrow-line" />
            <span className="eyebrow-number">EST. 2026</span>
          </div>

          <h1 className="hero-title">
            <span className="title-line title-line-one">
              Building <span className="outline-word">ideas.</span>
            </span>

            <span className="title-line title-line-two">
              Engineering
            </span>

            <span
              className="title-line title-accent"
              aria-label={words[wordIndex]}
            >
              <span className="typing-word" aria-hidden="true">
                {displayedText}
              </span>
              <span className="title-cursor" aria-hidden="true">
                |
              </span>
            </span>
          </h1>

          <div className="hero-bottom">
            <div className="hero-description">
              <span className="description-index">
                <span>01</span> / THE HUMAN BEHIND THE CODE
              </span>

              <p>
                I&apos;m <strong>Subhadip Samanta</strong>, an AI/ML
                enthusiast and software developer exploring the
                intersection of intelligent systems and creative
                technology.
              </p>
            </div>

            <a href="#projects" className="hero-button">
              <span className="button-text">EXPLORE MY WORK</span>
              <span className="button-icon">↗</span>
              <span className="button-shine" />
            </a>
          </div>
        </div>

        {/* ATOMIC / MOLECULAR VISUAL */}
        <div className="hero-art" aria-hidden="true">
          <div className="art-glow" />

          <div className="atom">
            <div className="atom-halo" />

            {/* Orbital paths */}
            <div className="orbit orbit-one">
              <span className="electron electron-one" />
            </div>

            <div className="orbit orbit-two">
              <span className="electron electron-two" />
            </div>

            <div className="orbit orbit-three">
              <span className="electron electron-three" />
            </div>

            <div className="orbit orbit-four">
              <span className="electron electron-four" />
            </div>

            {/* Central nucleus */}
            <div className="orbit-core">
              <span className="core-ring" />
              <span className="core-symbol">α</span>
              <span className="core-caption">ALPHA</span>
            </div>
          </div>

          <span className="art-label art-label-top">
            CREATIVE SYSTEMS
          </span>

          <span className="art-label art-label-bottom">
            HUMAN × MACHINE
          </span>

          <span className="art-coordinate">
            22°34&apos;N / 88°22&apos;E
          </span>

          <span className="art-cross art-cross-one">+</span>
          <span className="art-cross art-cross-two">+</span>
          <span className="art-cross art-cross-three">✳</span>
        </div>

        {/* FLOATING LABELS */}
        {floatingLabels.map((item) => (
          <div
            key={item.className}
            className={`floating-label ${item.className}`}
            aria-hidden="true"
          >
            <span className="floating-label-dot" />
            {item.text}
          </div>
        ))}

        {/* SIDE NOTE */}
        <div className="hero-side-note" aria-hidden="true">
          <span>THINK</span>
          <span className="side-note-line" />
          <span>BUILD</span>
          <span className="side-note-line" />
          <span>REPEAT</span>
        </div>

        {/* FOOTER */}
        <div className="hero-footer">
          <a href="#about" className="scroll-cue">
            <span className="scroll-icon">↓</span>
            SCROLL TO EXPLORE
          </a>

          <span className="footer-credit">
            DESIGNED & BUILT BY WHIFFCODE
          </span>

          <span className="footer-coordinate">
            © 2026 ALPHA LABS
          </span>
        </div>
      </section>

      {/* BOTTOM MARQUEE */}
      <div className="hero-marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index} className="marquee-group">
              THINK BEYOND LIMITS <b>✳</b>
              BUILD WHAT MATTERS <b>✳</b>
              EXPLORE THE UNKNOWN <b>✳</b>
              <span className="marquee-brand">ALPHA LABS</span>
              <b>✳</b>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

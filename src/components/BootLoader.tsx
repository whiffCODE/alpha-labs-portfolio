
"use client";

import { useEffect, useState } from "react";
import "./BootLoader.css";

const messages = [
  "INITIALIZING CORE SYSTEMS...",
  "VERIFYING DEVELOPER IDENTITY...",
  "CONNECTING TO ALPHA LABS...",
  "LOADING PORTFOLIO ENVIRONMENT...",
];

export default function BootLoader() {
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    const duration = 2200;
    const interval = 30;
    const steps = duration / interval;
    let currentStep = 0;

    const timer = window.setInterval(() => {
      currentStep++;

      const nextProgress = Math.min(
        100,
        Math.round((currentStep / steps) * 100)
      );

      setProgress(nextProgress);
      setMessageIndex(
        Math.min(
          messages.length - 1,
          Math.floor((nextProgress / 100) * messages.length)
        )
      );

      if (nextProgress >= 100) {
        window.clearInterval(timer);
        setShowWelcome(true);
      }
    }, interval);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="boot-loader">
      <div className="boot-grid" />
      <div className="boot-scanlines" />
      <div className="boot-noise" />

      <div className="loader-content">
        <div className="loader-top">
          <div className="loader-brand">
            <span className="loader-symbol">α</span>
            <span>ALPHA LABS</span>
          </div>

          <span className="loader-version">SYSTEM 01.26</span>
        </div>

        <div className="loader-main">
          <p className="loader-label">
            <span className="status-dot" />
            SYSTEM BOOT SEQUENCE
          </p>

          <h1 className={showWelcome ? "welcome-visible" : ""}>
            {showWelcome ? (
              <>
                Welcome,
                <br />
                <span>whiffCODE.</span>
              </>
            ) : (
              <>
                Building
                <br />
                <span>something.</span>
              </>
            )}
          </h1>

          <div className="loader-terminal">
            <div className="terminal-header">
              <span>ALPHA_TERMINAL</span>
              <span>BOOT PROCESS</span>
            </div>

            <div className="terminal-body">
              {messages.slice(0, messageIndex + 1).map((message, index) => (
                <p key={message} className="terminal-line">
                  <span className="terminal-arrow">&gt;</span>
                  {message}
                  {index === messageIndex && (
                    <span className="terminal-cursor">_</span>
                  )}
                  {index < messageIndex && (
                    <span className="terminal-ok">[OK]</span>
                  )}
                </p>
              ))}
            </div>
          </div>

          <div className="loader-progress">
            <div className="progress-info">
              <span>BOOTING PORTFOLIO</span>
              <span>{String(progress).padStart(3, "0")}%</span>
            </div>

            <div className="progress-track">
              <div
                className="loader-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="loader-footer">
            <span>ENGINEERED AT ALPHA LABS</span>
            <span>EST. 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}

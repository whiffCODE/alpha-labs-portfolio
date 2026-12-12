
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import "./AboutSection.css";

const resumeUrl = "/documents/Subhadip-Samanta-Resume.pdf";

const rotatingWords = [
  "Curiosity.",
  "Creativity.",
  "Exploration.",
  "Innovation.",
  "Imagination.",
];

const principles = [
  {
    number: "01",
    title: "Evidence before answers.",
    description:
      "I believe meaningful solutions begin with asking the right questions, examining available evidence and understanding the problem before jumping to conclusions. Whether I am working with data, machine learning models or intelligent systems, I value reliable information, logical reasoning, measurable results and transparency over assumptions. An answer is only as valuable as the reasoning and evidence behind it.",
  },
  {
    number: "02",
    title: "Build to understand.",
    description:
      "For me, learning technology goes beyond reading documentation or understanding theoretical concepts. I prefer experimenting, writing code, testing ideas, encountering failures and figuring out why something works or does not work. Every project is an opportunity to turn knowledge into practical experience, strengthen my fundamentals and discover better approaches to engineering challenges.",
  },
  {
    number: "03",
    title: "Make complexity useful.",
    description:
      "Technology becomes powerful when it solves real problems in ways people can understand and use. I enjoy exploring complex areas such as artificial intelligence, machine learning and software engineering, then breaking difficult problems into manageable parts. My goal is to build solutions that balance technical depth with simplicity, usability, reliability and meaningful real-world value.",
  },
];

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5.2 3.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9.5h3.8v11H3.3v-11Zm6.1 0H13v1.5h.1a4.1 4.1 0 0 1 3.7-2c4 0 4.7 2.6 4.7 6v5.5h-3.8v-4.9c0-1.2 0-2.9-1.8-2.9s-2.1 1.3-2.1 2.8v5h-3.8v-11Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.2.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.6-1.3-1.6-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.3.8 1 .8 2v3.3c0 .4.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v12m-5-5 5 5 5-5M4 17v3h16v-3" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 4h6v6M20 4l-9 9" />
      <path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" />
    </svg>
  );
}

export default function AboutSection() {
  const [time, setTime] = useState("--:--:--");
  const [activePrinciple, setActivePrinciple] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);

  // ROTATING HEADING WORDS
  useEffect(() => {
    const wordTimer = window.setInterval(() => {
      setWordIndex((previousIndex) => {
        return (previousIndex + 1) % rotatingWords.length;
      });
    }, 2400);

    return () => window.clearInterval(wordTimer);
  }, []);

  // KOLKATA LIVE CLOCK
  useEffect(() => {
    const updateTime = () => {
      const formattedTime = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());

      setTime(formattedTime);
    };

    updateTime();

    const clockTimer = window.setInterval(updateTime, 1000);

    return () => window.clearInterval(clockTimer);
  }, []);

  // SCROLL REVEAL ANIMATIONS
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const elements =
      section.querySelectorAll<HTMLElement>("[data-reveal]");

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      reducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      elements.forEach((element) => {
        element.classList.add("is-visible");
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="about-section"
      id="about"
      ref={sectionRef}
    >
      <div className="about-atmosphere" aria-hidden="true" />
      <div className="about-noise" aria-hidden="true" />

      <div className="about-container">

        {/* TOP INFORMATION STRIP */}
        <div className="about-topline" data-reveal="fade">
          <span className="about-topline-label">
            <span className="about-live-dot" />
            A LITTLE ABOUT THE DEVELOPER
          </span>

          <span className="about-clock">
            LOCAL TIME · KOLKATA {time} IST
          </span>
        </div>

        {/* MAIN HEADING */}
        <header className="about-heading" data-reveal="up">
          <p className="about-eyebrow">
            01 / THE PERSON BEHIND THE CODE
          </p>

          <h2 className="about-title">
            <span className="about-title-static">
              Not just
            </span>

            <br />

            <span className="about-title-second-line">
              <span className="about-title-code">
                code.
              </span>

              <span
                className="about-word-window"
                aria-live="off"
              >
                <span
                  className="about-rotating-word"
                  key={wordIndex}
                >
                  {rotatingWords[wordIndex]}
                </span>
              </span>
            </span>
          </h2>

          <div className="about-stamp" aria-label="Alpha Labs">
            <span className="about-stamp-symbol">α</span>
            <span>ALPHA</span>
            <span>LABS · 2026</span>
          </div>
        </header>

        {/* BIOGRAPHY AND PROFILE */}
        <div className="about-content">

          <div className="about-biography" data-reveal="left">
            <p className="about-lead">
              I&apos;m a computer science engineer exploring the
              space where{" "}
              <strong>artificial intelligence</strong>, software
              engineering and creative problem-solving meet.
            </p>

            <p>
              Currently pursuing an M.Tech in Computer Science
              and Engineering with a focus on AI and Machine
              Learning at IEM Kolkata. I enjoy understanding how
              things work, experimenting with new technologies
              and turning ideas into useful digital experiences.
            </p>

            <p>
              My interests span machine learning, generative AI,
              retrieval augmented generation, full-stack
              development and intelligent software systems.
              I&apos;m building these interests into practical
              projects under my personal umbrella, Alpha Labs.
            </p>

            <p>
              I believe good engineering is not only about
              making something work. It is about understanding
              the problem, making thoughtful decisions and
              building something people can actually use.
            </p>

            <a
              className="about-contact-link"
              href="mailto:samanta.subhadip131@gmail.com"
            >
              LET&apos;S BUILD SOMETHING
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          {/* PROFILE CARD */}
          <aside className="about-profile" data-reveal="right">
            <div className="profile-top">
              <span>ALPHA LABS / PROFILE</span>
              <span>NO. 001</span>
            </div>

            <div className="profile-status">
              <span />
              OPEN TO OPPORTUNITIES
            </div>

            <div className="profile-portrait">
              <Image
                className="profile-portrait-image"
                src="/images/subhadip-portrait.png"
                alt="Portrait of Subhadip Samanta"
                fill
                sizes="(max-width: 850px) 90vw, 40vw"
              />

              <div className="portrait-grain" />

              <div className="portrait-corner">
                <span>WHIFFCODE</span>
                <span>EST. 2026</span>
              </div>

              <span className="portrait-side-label">
                COMPUTER SCIENCE / AI / ML
              </span>

              <div className="portrait-orbit" aria-hidden="true">
                α
              </div>

              <div className="portrait-bottom">
                <a
                  className="portrait-social-link"
                  href="https://www.linkedin.com/in/subhadip-samanta-24a49623a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Subhadip's LinkedIn profile"
                >
                  <LinkedInIcon />
                  <span>Subhadip Samanta</span>
                </a>

                <a
                  className="portrait-social-link"
                  href="https://github.com/whiffCODE"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit the whiffCODE GitHub profile"
                >
                  <GitHubIcon />
                  <span>whiffCODE</span>
                  <span className="social-external" aria-hidden="true">
                    ↗
                  </span>
                </a>

                <a
                  className="portrait-social-link portrait-email-link"
                  href="mailto:samanta.subhadip131@gmail.com"
                  aria-label="Send Subhadip an email"
                >
                  <MailIcon />
                  <span>EMAIL</span>
                </a>
              </div>
            </div>

            <div className="profile-name">
              <span>THE HUMAN INTERFACE</span>

              <h3>
                Subhadip
                <br />
                Samanta.
              </h3>

              <p>AI / ML ENTHUSIAST · SOFTWARE DEVELOPER</p>
            </div>

            <div className="profile-facts">
              <div className="profile-fact">
                <span>EDUCATION</span>
                <strong>M.Tech · CSE (AI/ML)</strong>
              </div>

              <div className="profile-fact">
                <span>INSTITUTE</span>
                <strong>IEM Kolkata</strong>
              </div>

              <div className="profile-fact">
                <span>BACKGROUND</span>
                <strong>B.Tech · Computer Science</strong>
              </div>

              <div className="profile-fact">
                <span>BUILDING</span>
                <strong>Alpha Labs</strong>
              </div>
            </div>

            <div className="profile-bottom">
              <span>BASED IN INDIA</span>
              <span>WHIFFCODE © 2026</span>
            </div>
          </aside>
        </div>

        {/* RESUME SHOWCASE */}
        <section
          className="about-resume"
          aria-labelledby="about-resume-title"
          data-reveal="up"
        >
          <div className="about-resume-heading">
            <div>
              <p className="about-resume-kicker">
                02 / CAREER DOCUMENT
              </p>

              <h3 id="about-resume-title">
                The Resume<span>.</span>
              </h3>

              <p className="about-resume-description">
                A closer look at my education, technical skills,
                professional experience, projects and certifications.
              </p>
            </div>

            <div className="about-resume-index">
              <span>DOCUMENT</span>
              <strong>CV / 001</strong>
              <span>PDF FORMAT</span>
            </div>
          </div>

          <div className="about-resume-panel">
            <div className="resume-panel-top">
              <div className="resume-file-identity">
                <span className="resume-file-icon">PDF</span>

                <div>
                  <strong>Subhadip-Samanta-Resume.pdf</strong>
                  <span>ALPHA LABS / PERSONAL PROFILE</span>
                </div>
              </div>

              <span className="resume-file-status">
                <i />
                AVAILABLE
              </span>
            </div>

            <div className="resume-preview">
              <iframe
                src={`${resumeUrl}#toolbar=0&navpanes=0&view=FitH`}
                title="Subhadip Samanta resume PDF preview"
                loading="lazy"
              />
            </div>

            <div className="resume-panel-bottom">
              <p>
                Explore my professional profile or keep a copy
                for future reference.
              </p>

              <div className="resume-actions">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resume-action resume-action-view"
                >
                  <span>OPEN FULL RESUME</span>
                  <ExternalLinkIcon />
                </a>

                <a
                  href={resumeUrl}
                  download="Subhadip-Samanta-Resume.pdf"
                  className="resume-action resume-action-download"
                >
                  <span>DOWNLOAD RESUME</span>
                  <DownloadIcon />
                </a>
              </div>
            </div>
          </div>

          <div className="resume-footer-note">
            <span>SUBHADIP SAMANTA / WHIFFCODE</span>
            <span>ALPHA LABS · CAREER ARCHIVE</span>
          </div>
        </section>

        {/* WORKING PRINCIPLES */}
        <div className="about-principles" data-reveal="up">
          <div className="principles-heading">
            <span>HOW I THINK / HOW I BUILD</span>
            <span>THREE PRINCIPLES</span>
          </div>

          <div className="principles-list">
            {principles.map((principle, index) => {
              const isActive = activePrinciple === index;

              return (
                <button
                  className={`principle-item ${
                    isActive ? "principle-active" : ""
                  }`}
                  key={principle.number}
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => {
                    setActivePrinciple(isActive ? -1 : index);
                  }}
                >
                  <span className="principle-number">
                    {principle.number}
                  </span>

                  <span className="principle-copy">
                    <strong>{principle.title}</strong>

                    <span
                      className="principle-description"
                      aria-hidden={!isActive}
                    >
                      {principle.description}
                    </span>
                  </span>

                  <span
                    className="principle-arrow"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}


"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./ExperienceSection.css";

const experience = [
  {
    number: "01",
    type: "PROFESSIONAL EXPERIENCE",
    role: "Web Development Intern",
    company: "Globsyn Technologies",
    logo: "/images/Globsyn.png",
    period: "JUN 2024 — OCT 2024",
    location: "INDIA",
    description:
      "Worked on Alpha Medical Care, a hospital management system, as part of a small development team. Contributed to both frontend and backend implementation using the MEAN stack.",
    contributions: [
      "Contributed to frontend development.",
      "Worked on backend implementation.",
      "Collaborated with a team of 2–3 members.",
    ],
    technologies: ["MongoDB", "Express.js", "Angular", "Node.js"],
  },
];

const education = [
  {
    number: "01",
    qualification: "M.TECH",
    specialization: "Computer Science & Engineering",
    institution: "Institute of Engineering & Management",
    logo: "/images/IEM.png",
    logoAlt: "Institute of Engineering and Management logo",
    location: "KOLKATA, INDIA",
    period: "2026 — 2028",
    status: "CURRENTLY PURSUING",
    description:
      "Postgraduate study focused on Artificial Intelligence and Machine Learning.",
  },
  {
    number: "02",
    qualification: "B.TECH",
    specialization: "Computer Science & Engineering",
    institution: "Hooghly Engineering & Technology College",
    logo: "/images/hetc.png",
    logoAlt: "Hooghly Engineering and Technology College logo",
    location: "HOOGHLY, INDIA",
    period: "2021 — 2026",
    status: "COMPLETED",
    description:
      "Undergraduate foundation in computer science and software engineering.",
  },
];

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`experience-section ${isVisible ? "is-visible" : ""}`}
      id="experience"
    >
      <div className="experience-container">

        {/* SECTION HEADER */}
        <div className="experience-heading reveal-item">
          <div className="experience-kicker">
            <span className="experience-kicker-dot" />
            THE JOURNEY SO FAR / 004
          </div>

          <div className="experience-heading-row">
            <h2>
              Experience<span className="heading-period">.</span>
              <br />
              <span className="experience-heading-outline">
                Education<span className="heading-period">.</span>
              </span>
            </h2>

            <p className="experience-intro">
              Every project, collaboration and learning experience
              adds another layer to the engineer I am becoming.
            </p>
          </div>
        </div>

        {/* PROFESSIONAL EXPERIENCE */}
        <div className="experience-block">
          <div className="experience-block-header reveal-item">
            <span>01 / WORK EXPERIENCE</span>
            <span className="experience-block-line" />
            <span>CAREER LOG</span>
          </div>

          <div className="experience-timeline">
            <span className="experience-timeline-track" />

            {experience.map((item, index) => (
              <article
                className="experience-card reveal-item"
                key={item.number}
                style={
                  { "--reveal-delay": `${index * 160}ms` } as CSSProperties
                }
              >
                <div className="experience-marker">
                  <span>{item.number}</span>
                  <i />
                </div>

                <div className="experience-card-content">
                  <div className="experience-meta">
                    <span>{item.type}</span>
                    <span className="experience-period">
                      {item.period}
                    </span>
                  </div>

                  <div className="experience-role-row">
                    <div className="experience-company-info">
                      <h3>{item.role}</h3>
                      <p className="experience-company">{item.company}</p>
                    </div>

                    <div className="experience-logo experience-logo-work">
                      <Image
                        src={item.logo}
                        alt={`${item.company} logo`}
                        width={100}
                        height={100}
                        sizes="100px"
                      />
                    </div>
                  </div>

                  <div className="experience-location-row">
                    <span className="experience-location">
                      {item.location}
                    </span>
                  </div>

                  <p className="experience-description">
                    {item.description}
                  </p>

                  <div className="experience-contributions">
                    {item.contributions.map((contribution, contributionIndex) => (
                      <div
                        className="experience-contribution"
                        key={contribution}
                        style={
                          {
                            "--reveal-delay": `${contributionIndex * 100}ms`,
                          } as CSSProperties
                        }
                      >
                        <span>↗</span>
                        {contribution}
                      </div>
                    ))}
                  </div>

                  <div className="experience-tech">
                    {item.technologies.map((technology, techIndex) => (
                      <span
                        key={technology}
                        style={
                          { "--reveal-delay": `${techIndex * 70}ms` } as CSSProperties
                        }
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="experience-card-index">
                  EXP / {item.number}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* EDUCATION */}
        <div className="education-block" id="education">
          <div className="experience-block-header reveal-item">
            <span>02 / EDUCATION</span>
            <span className="experience-block-line" />
            <span>ACADEMIC LOG</span>
          </div>

          <div className="education-grid">
            {education.map((item, index) => (
              <article
                className="education-card reveal-item"
                key={item.number}
                style={
                  { "--reveal-delay": `${index * 180}ms` } as CSSProperties
                }
              >
                <div className="education-card-top">
                  <span className="education-number">{item.number}</span>
                  <span className="education-period">{item.period}</span>
                </div>

                <div className="education-logo-wrap">
                  <div className="education-logo">
                    <Image
                      src={item.logo}
                      alt={item.logoAlt}
                      width={120}
                      height={100}
                      sizes="120px"
                    />
                  </div>
                  <span className="education-logo-label">
                    INSTITUTION / {item.number}
                  </span>
                </div>

                <div className="education-card-main">
                  <span className="education-qualification">
                    {item.qualification}
                  </span>

                  <h3>{item.specialization}</h3>

                  <p className="education-institution">
                    {item.institution}
                  </p>

                  <p className="education-description">
                    {item.description}
                  </p>
                </div>

                <div className="education-card-footer">
                  <span>{item.location}</span>

                  <span className="education-status">
                    <i />
                    {item.status}
                  </span>
                </div>

                <span className="education-card-watermark">
                  {item.qualification}
                </span>

                <span className="education-card-corner">↗</span>
              </article>
            ))}
          </div>
        </div>

        {/* CLOSING STATEMENT */}
        <div className="experience-statement reveal-item">
          <span className="statement-symbol">α</span>

          <p>
            Still learning. Still building.
            <strong> Always moving forward.</strong>
          </p>

          <span className="statement-code">
            ALPHA LABS / 2026
          </span>
        </div>

      </div>
    </section>
  );
}

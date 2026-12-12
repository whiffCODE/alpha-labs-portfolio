
"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";

import "./SelectedExperiments.css";

const projects = [
  {
    number: "01",
    name: "AlphaCore AI",
    category: "FLAGSHIP / GENERATIVE AI",
    description:
      "An intelligent knowledge platform that transforms complex documents into structured, evidence-backed answers.",
    details:
      "Multimodal RAG, document understanding, retrieval pipelines and multi-agent workflows.",
    tags: ["RAG", "LangGraph", "LLMs", "Vector DB", "MCP"],
    accent: "orange",
    status: "IN DEVELOPMENT",
    symbol: "α",
    icon: "core",
  },
  {
    number: "02",
    name: "AlphaShield",
    category: "MACHINE LEARNING / SECURITY",
    description:
      "A fraud detection and anomaly intelligence system designed to identify suspicious patterns and explain its predictions.",
    details:
      "Exploring anomaly detection, classification models and explainable machine learning.",
    tags: ["Python", "Scikit-learn", "XAI", "Anomaly Detection"],
    accent: "sage",
    status: "CONCEPT",
    symbol: "⌁",
    icon: "shield",
  },
  {
    number: "03",
    name: "AlphaVision",
    category: "COMPUTER VISION / DEEP LEARNING",
    description:
      "A computer vision playground focused on teaching machines to interpret and understand visual information.",
    details:
      "Deep learning experiments across image classification, detection and visual intelligence.",
    tags: ["PyTorch", "CNN", "OpenCV", "Deep Learning"],
    accent: "cream",
    status: "CONCEPT",
    symbol: "◉",
    icon: "eye",
  },
  {
    number: "04",
    name: "AlphaFlow",
    category: "DATA ENGINEERING / MLOPS",
    description:
      "A forecasting and data engineering project exploring how raw data becomes useful operational intelligence.",
    details:
      "Demand forecasting, data pipelines, model monitoring and MLOps workflows.",
    tags: ["Python", "Pandas", "Forecasting", "MLOps"],
    accent: "blue",
    status: "CONCEPT",
    symbol: "↗",
    icon: "flow",
  },
] as const;

type ProjectIconName = (typeof projects)[number]["icon"];

type Project = (typeof projects)[number];

function ProjectIcon({ type }: { type: ProjectIconName }) {
  switch (type) {
    case "core":
      return (
        <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <circle className="icon-core-center" cx="50" cy="50" r="13" />
          <circle className="icon-core-ring" cx="50" cy="50" r="30" />

          <ellipse
            className="icon-core-orbit"
            cx="50"
            cy="50"
            rx="42"
            ry="17"
            transform="rotate(-45 50 50)"
          />

          <path
            className="icon-core-lines"
            d="M50 8V20 M50 80V92 M8 50H20 M80 50H92 M20 20L29 29 M71 71L80 80 M80 20L71 29 M29 71L20 80"
          />

          <circle className="icon-core-node" cx="50" cy="8" r="3" />
          <circle className="icon-core-node" cx="92" cy="50" r="3" />
          <circle className="icon-core-node" cx="50" cy="92" r="3" />
          <circle className="icon-core-node" cx="8" cy="50" r="3" />
        </svg>
      );

    case "shield":
      return (
        <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <path
            className="icon-shield-outline"
            d="M50 8L83 21V46C83 67 69 83 50 93C31 83 17 67 17 46V21L50 8Z"
          />

          <path
            className="icon-shield-inner"
            d="M50 20L72 29V46C72 62 63 73 50 81C37 73 28 62 28 46V29L50 20Z"
          />

          <path
            className="icon-shield-check"
            d="M37 50L46 59L64 40"
          />

          <circle
            className="icon-shield-scan"
            cx="50"
            cy="50"
            r="42"
          />
        </svg>
      );

    case "eye":
      return (
        <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <path
            className="icon-eye-outline"
            d="M8 50C19 31 34 21 50 21C66 21 81 31 92 50C81 69 66 79 50 79C34 79 19 69 8 50Z"
          />

          <circle className="icon-eye-iris" cx="50" cy="50" r="19" />
          <circle className="icon-eye-pupil" cx="50" cy="50" r="9" />
          <circle className="icon-eye-highlight" cx="56" cy="43" r="3" />

          <path className="icon-eye-scan" d="M12 50H88" />
        </svg>
      );

    case "flow":
      return (
        <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <path
            className="icon-flow-path"
            d="M17 25H38C45 25 45 50 52 50H67C75 50 75 25 84 25 M17 75H38C45 75 45 50 52 50"
          />

          <rect
            className="icon-flow-node"
            x="8"
            y="16"
            width="18"
            height="18"
            rx="5"
          />

          <rect
            className="icon-flow-node"
            x="8"
            y="66"
            width="18"
            height="18"
            rx="5"
          />

          <rect
            className="icon-flow-node"
            x="41"
            y="39"
            width="18"
            height="22"
            rx="5"
          />

          <rect
            className="icon-flow-end"
            x="76"
            y="16"
            width="18"
            height="18"
            rx="5"
          />

          <path
            className="icon-flow-arrow"
            d="M68 50H91M84 43L91 50L84 57"
          />
        </svg>
      );
  }
}

function ProjectCard({
  project,
  index,
  isActive,
  onActivate,
  onDeactivate,
  onToggle,
}: {
  project: Project;
  index: number;
  isActive: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
  onToggle: () => void;
}) {
  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onToggle();
    }

    if (event.key === "Escape") {
      onDeactivate();
    }
  };

  return (
    <article
      className={`project-card project-${project.accent} ${
        isActive ? "project-active" : ""
      }`}
      style={
        {
          "--card-index": index,
        } as CSSProperties
      }
      tabIndex={0}
      role="button"
      aria-expanded={isActive}
      aria-label={`${project.name}, ${project.status}. Activate to explore project details.`}
      onMouseEnter={onActivate}
      onMouseLeave={onDeactivate}
      onFocus={onActivate}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          onDeactivate();
        }
      }}
      onClick={onToggle}
      onKeyDown={handleKeyDown}
    >
      <div className="project-card-glow" aria-hidden="true" />
      <div className="project-card-border" aria-hidden="true" />

      {/* Project number */}
      <div className="project-number">{project.number}</div>

      {/* Main content */}
      <div className="project-main">
        <div className="project-category">
          <span className="project-category-dot" />
          {project.category}
        </div>

        <h3>{project.name}</h3>

        <p className="project-description">
          {project.description}
        </p>

        <div className="project-tags">
          {project.tags.map((tag, tagIndex) => (
            <span
              key={tag}
              style={
                {
                  "--tag-index": tagIndex,
                } as CSSProperties
              }
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Animated icon and status */}
      <div className="project-side">
        <div className={`project-icon project-icon-${project.icon}`}>
          <div className="project-icon-backdrop" />
          <div className="project-icon-halo" />
          <ProjectIcon type={project.icon} />
        </div>

        <div className="project-symbol" aria-hidden="true">
          {project.symbol}
        </div>

        <div className="project-status">
          <span className="project-status-dot" />
          {project.status}
        </div>

        <div className="project-more">
          <span>{isActive ? "EXPLORING" : "VIEW DETAILS"}</span>
          <span className="project-arrow" aria-hidden="true">
            ↗
          </span>
        </div>
      </div>

      {/* Expanded information */}
      <div
        className={`project-reveal ${
          isActive ? "project-reveal-active" : ""
        }`}
        aria-hidden={!isActive}
      >
        <span>THE EXPERIMENT</span>
        <p>{project.details}</p>
      </div>

      {/* Card index */}
      <div className="project-card-index">
        ALPHA LABS / {project.number}
      </div>

      <div className="project-card-decoration" aria-hidden="true">
        ✳
      </div>
    </article>
  );
}

export default function SelectedExperiments() {
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll reveal.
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
      elements.forEach((element) =>
        element.classList.add("is-visible")
      );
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
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const toggleProject = (index: number) => {
    setActiveProject((current) =>
      current === index ? null : index
    );
  };

  return (
    <section
      className="experiments-section"
      id="projects"
      ref={sectionRef}
    >
      <div className="experiments-noise" aria-hidden="true" />
      <div className="experiments-orb experiments-orb-one" aria-hidden="true" />
      <div className="experiments-orb experiments-orb-two" aria-hidden="true" />

      <div className="experiments-container">
        {/* Section heading */}
        <header className="experiments-heading">
          <div className="experiments-kicker" data-reveal="fade">
            <span className="experiments-kicker-line" />
            <span>02 / SELECTED WORK</span>
          </div>

          <div className="experiments-title-row">
            <h2 data-reveal="up">
              Selected
              <br />
              <span>experiments.</span>
            </h2>

            <p className="experiments-intro" data-reveal="right">
              Ideas are cheap. Experiments are where things get
              interesting. A collection of systems, models and
              things currently taking shape.
            </p>
          </div>

          <div className="experiments-meta" data-reveal="fade">
            <span>ALPHA LABS / PROJECT ARCHIVE</span>
            <span>2026 — PRESENT</span>
          </div>
        </header>

        {/* Project cards */}
        <div className="project-list">
          {projects.map((project, index) => (
            <div
              className="project-list-item"
              key={project.number}
              data-reveal="up"
              style={
                {
                  "--reveal-delay": `${index * 120}ms`,
                } as CSSProperties
              }
            >
              <ProjectCard
                project={project}
                index={index}
                isActive={activeProject === index}
                onActivate={() => setActiveProject(index)}
                onDeactivate={() => setActiveProject(null)}
                onToggle={() => toggleProject(index)}
              />
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="experiments-footer" data-reveal="up">
          <span>MORE EXPERIMENTS ARE BREWING.</span>
          <span className="experiments-footer-symbol" aria-hidden="true">
            ✳
          </span>
          <span>STAY CURIOUS.</span>
        </div>
      </div>
    </section>
  );
}

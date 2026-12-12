
"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

import "./SkillsSection.css";

type Skill = {
  name: string;
  featured?: boolean;
  type?: "concept";
};

type SkillGroup = {
  id: string;
  title: string;
  subtitle: string;
  code: string;
  icon: string;
  accent: string;
  description: string;
  focus: string;
  skills: Skill[];
};

const skillGroups: SkillGroup[] = [
  {
    id: "01",
    title: "PROGRAMMING LANGUAGES",
    subtitle: "THE FOUNDATION",
    code: "LANG_01",
    icon: "code",
    accent: "orange",
    description:
      "The foundation of my software engineering journey. I use programming languages to solve computational problems, develop application logic, manipulate data and translate ideas into functional solutions.",
    focus: "Problem solving / Programming / Database queries",
    skills: [
      { name: "Python", featured: true },
      { name: "Java", featured: true },
      { name: "JavaScript", featured: true },
      { name: "SQL", featured: true },
    ],
  },
  {
    id: "02",
    title: "FRONTEND DEVELOPMENT",
    subtitle: "DESIGN MEETS ENGINEERING",
    code: "FRONT_02",
    icon: "web",
    accent: "blue",
    description:
      "Creating responsive and interactive digital experiences through component-based development. My focus is on clean interfaces, accessibility, visual hierarchy and smooth user interactions.",
    focus: "UI development / Responsive design / User experience",
    skills: [
      { name: "React.js", featured: true },
      { name: "Next.js", featured: true },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    id: "03",
    title: "BACKEND DEVELOPMENT",
    subtitle: "THE LOGIC BEHIND THE INTERFACE",
    code: "BACK_03",
    icon: "server",
    accent: "sage",
    description:
      "Building the logic that powers applications. I work with server-side technologies, APIs and databases to connect interfaces with reliable application functionality.",
    focus: "Server-side logic / API integration / Application architecture",
    skills: [
      { name: "Node.js", featured: true },
      { name: "Express.js" },
      { name: "REST APIs" },
      { name: "MongoDB" },
      { name: "Full-stack development", type: "concept" },
    ],
  },
  {
    id: "04",
    title: "AI & MACHINE LEARNING",
    subtitle: "THE INTELLIGENCE LAYER",
    code: "AIML_04",
    icon: "brain",
    accent: "purple",
    description:
      "Exploring intelligent systems through data, algorithms and neural networks. My interests include predictive modelling, classification, deep learning, anomaly detection and evaluating machine learning models.",
    focus: "Model development / Data preprocessing / Model evaluation",
    skills: [
      { name: "Scikit-learn", featured: true },
      { name: "TensorFlow", featured: true },
      { name: "PyTorch", featured: true },
      { name: "NumPy" },
      { name: "Pandas" },
      { name: "CNN", type: "concept" },
      { name: "RNN", type: "concept" },
      { name: "Decision Trees", type: "concept" },
      { name: "K-Means", type: "concept" },
      { name: "Anomaly Detection", type: "concept" },
      { name: "Model Evaluation", type: "concept" },
    ],
  },
  {
    id: "05",
    title: "GENERATIVE AI & RAG",
    subtitle: "BUILDING INTELLIGENT SYSTEMS",
    code: "GEN_05",
    icon: "network",
    accent: "orange",
    description:
      "Exploring large language models and retrieval-based applications to build context-aware intelligent systems. This domain connects directly with my AlphaCore AI vision, including document intelligence, retrieval pipelines and multi-agent workflows.",
    focus: "LLM applications / Retrieval / Agentic workflows",
    skills: [
      { name: "LLMs", featured: true },
      { name: "RAG", featured: true },
      { name: "LangGraph", featured: true },
      { name: "Vector Databases" },
      { name: "Embeddings" },
      { name: "Prompt Engineering" },
      { name: "MCP" },
      { name: "Multimodal AI", type: "concept" },
      { name: "Multi-agent Systems", type: "concept" },
    ],
  },
  {
    id: "06",
    title: "DATA ENGINEERING & MLOPS",
    subtitle: "FROM DATA TO DEPLOYMENT",
    code: "DATA_06",
    icon: "database",
    accent: "blue",
    description:
      "Understanding the engineering lifecycle behind data-driven applications, from preparing and transforming datasets to building pipelines, exploring forecasting and managing machine learning workflows.",
    focus: "Data processing / Forecasting / ML lifecycle",
    skills: [
      { name: "Pandas", featured: true },
      { name: "NumPy" },
      { name: "Data Preprocessing", type: "concept" },
      { name: "Feature Engineering", type: "concept" },
      { name: "Data Pipelines", type: "concept" },
      { name: "Time Series Forecasting", type: "concept" },
      { name: "MLOps", type: "concept" },
      { name: "Model Monitoring", type: "concept" },
    ],
  },
  {
    id: "07",
    title: "TOOLS & ENGINEERING WORKFLOW",
    subtitle: "THE DEVELOPER ENVIRONMENT",
    code: "OPS_07",
    icon: "terminal",
    accent: "dark",
    description:
      "Using development tools to organise projects, manage source code, collaborate on software and experiment with new technologies. I value structured workflows and maintainable engineering practices.",
    focus: "Version control / Development workflow / Collaboration",
    skills: [
      { name: "Git", featured: true },
      { name: "GitHub", featured: true },
      { name: "Docker", featured: true },
      { name: "VS Code" },
      { name: "Jupyter Notebook" },
      { name: "Google Colab" },
      { name: "Linux fundamentals" },
    ],
  },
];

function CategoryIcon({ type }: { type: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (type) {
    case "code":
      return (
        <svg viewBox="0 0 48 48" {...common}>
          <path d="M17 13L6 24L17 35M31 13L42 24L31 35M27 8L21 40" />
        </svg>
      );

    case "web":
      return (
        <svg viewBox="0 0 48 48" {...common}>
          <rect x="5" y="7" width="38" height="34" rx="4" />
          <path d="M5 16H43M12 12H12.1M18 12H18.1M24 12H24.1M14 25H34M14 32H28" />
        </svg>
      );

    case "server":
      return (
        <svg viewBox="0 0 48 48" {...common}>
          <rect x="7" y="6" width="34" height="14" rx="3" />
          <rect x="7" y="28" width="34" height="14" rx="3" />
          <path d="M13 13H13.1M19 13H19.1M13 35H13.1M19 35H19.1M29 13H35M29 35H35" />
        </svg>
      );

    case "brain":
      return (
        <svg viewBox="0 0 48 48" {...common}>
          <path d="M24 8C20 3 12 7 13 14C5 14 5 25 11 28C7 36 16 43 23 38V11M24 8C28 3 36 7 35 14C43 14 43 25 37 28C41 36 32 43 25 38V11M13 19C17 18 20 21 20 25M35 19C31 18 28 21 28 25" />
        </svg>
      );

    case "network":
      return (
        <svg viewBox="0 0 48 48" {...common}>
          <circle cx="24" cy="24" r="6" />
          <circle cx="9" cy="10" r="4" />
          <circle cx="39" cy="10" r="4" />
          <circle cx="9" cy="38" r="4" />
          <circle cx="39" cy="38" r="4" />
          <path d="M20 20L12 13M28 20L36 13M20 28L12 35M28 28L36 35" />
        </svg>
      );

    case "database":
      return (
        <svg viewBox="0 0 48 48" {...common}>
          <ellipse cx="24" cy="11" rx="16" ry="6" />
          <path d="M8 11V36C8 39 15 42 24 42S40 39 40 36V11M8 23C8 26 15 29 24 29S40 26 40 23M8 34C8 37 15 40 24 40S40 37 40 34" />
        </svg>
      );

    case "terminal":
      return (
        <svg viewBox="0 0 48 48" {...common}>
          <rect x="5" y="8" width="38" height="32" rx="4" />
          <path d="M5 17H43M13 24L19 29L13 34M24 34H34" />
        </svg>
      );

    default:
      return null;
  }
}

export default function SkillsSection() {
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const totalSkills = skillGroups.reduce(
    (total, group) => total + group.skills.length,
    0
  );

  const featuredSkills = skillGroups.reduce(
    (total, group) =>
      total + group.skills.filter((skill) => skill.featured).length,
    0
  );

  // Reveal section elements as they enter the viewport.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const elements =
      section.querySelectorAll<HTMLElement>("[data-skill-reveal]");

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      reducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      elements.forEach((element) =>
        element.classList.add("skill-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("skill-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="skills-section"
      id="skills"
      ref={sectionRef}
    >
      <div className="skills-background-grid" aria-hidden="true" />
      <div className="skills-noise" aria-hidden="true" />
      <div className="skills-glow skills-glow-one" aria-hidden="true" />
      <div className="skills-glow skills-glow-two" aria-hidden="true" />

      <div className="skills-container">
        {/* Section heading */}
        <header
          className="skills-header"
          data-skill-reveal="up"
        >
          <div className="skills-kicker">
            <span className="skills-kicker-line" />
            <span>03 / TECHNICAL ARSENAL</span>
          </div>

          <div className="skills-heading-row">
            <h2>
              Tools of
              <br />
              <span>the trade.</span>
            </h2>

            <div className="skills-heading-note">
              <span className="skills-note-symbol">✳</span>
              <p>
                A growing collection of technologies and engineering
                concepts I use to explore ideas, solve problems and
                create practical solutions.
              </p>
            </div>
          </div>
        </header>

        {/* Main technical console */}
        <div
          className="skills-console"
          data-skill-reveal="up"
        >
          <div className="console-topbar">
            <div className="console-brand">
              <span className="console-brand-symbol">α</span>
              <span>ALPHA LABS / TECHNICAL CONSOLE</span>
            </div>

            <div className="console-indicator">
              <span />
              SYSTEM ONLINE
            </div>
          </div>

          <div className="console-body">
            {/* Console sidebar */}
            <aside className="console-sidebar">
              <span className="console-sidebar-label">
                SYSTEM INDEX
              </span>

              <div className="console-big-number">07</div>

              <span className="console-sidebar-description">
                TECHNICAL
                <br />
                DOMAINS
              </span>

              <div className="console-sidebar-divider" />

              <div className="console-decoration" aria-hidden="true">
                <span className="console-orbit console-orbit-one" />
                <span className="console-orbit console-orbit-two" />
                <span className="console-orbit console-orbit-three" />
                <span className="console-orbit-center">α</span>
              </div>

              <div className="console-sidebar-stats">
                <strong>{totalSkills}</strong>
                <span>SKILL ENTRIES</span>
              </div>

              <div className="console-sidebar-stats console-featured-stats">
                <strong>{String(featuredSkills).padStart(2, "0")}</strong>
                <span>CORE TOOLKIT</span>
              </div>

              <span className="console-sidebar-footer">
                KNOWLEDGE / IN PROGRESS
              </span>
            </aside>

            {/* Skill category modules */}
            <div className="skills-groups">
              {skillGroups.map((group, groupIndex) => {
                const isActive = activeGroup === group.id;

                return (
                  <article
                    className={`skill-group skill-${group.accent} ${
                      isActive ? "skill-group-active" : ""
                    }`}
                    key={group.id}
                    style={
                      {
                        "--group-index": groupIndex,
                      } as CSSProperties
                    }
                  >
                    <button
                      type="button"
                      className="skill-group-trigger"
                      onClick={() =>
                        setActiveGroup(isActive ? null : group.id)
                      }
                      aria-expanded={isActive}
                      aria-controls={`skill-content-${group.id}`}
                    >
                      <span className="skill-group-number">
                        {group.id}
                      </span>

                      <span className="skill-group-icon">
                        <CategoryIcon type={group.icon} />
                      </span>

                      <span className="skill-group-heading">
                        <strong>{group.title}</strong>
                        <small>{group.subtitle}</small>
                      </span>

                      <span className="skill-group-code">
                        {group.code}
                      </span>

                      <span
                        className={`skill-group-toggle ${
                          isActive ? "toggle-active" : ""
                        }`}
                        aria-hidden="true"
                      >
                        <span />
                        <span />
                      </span>
                    </button>

                    <div
                      id={`skill-content-${group.id}`}
                      className={`skill-group-content ${
                        isActive ? "skill-content-open" : ""
                      }`}
                      aria-hidden={!isActive}
                      inert={!isActive}
                    >
                      <div className="skill-group-inner">
                        <p className="skill-group-description">
                          {group.description}
                        </p>

                        <div className="skill-focus-line">
                          <span>FOCUS AREA</span>
                          <strong>{group.focus}</strong>
                        </div>

                        <div className="skill-chip-heading">
                          <span>TECHNOLOGIES & CONCEPTS</span>
                          <span>
                            {String(group.skills.length).padStart(2, "0")} ITEMS
                          </span>
                        </div>

                        <div className="skill-chip-list">
                          {group.skills.map((skill, index) => (
                            <span
                              className={`skill-chip ${
                                skill.featured
                                  ? "skill-chip-featured"
                                  : ""
                              } ${
                                skill.type === "concept"
                                  ? "skill-chip-concept"
                                  : ""
                              }`}
                              key={`${group.id}-${skill.name}`}
                              style={
                                {
                                  "--skill-index": index,
                                } as CSSProperties
                              }
                            >
                              <span className="skill-chip-dot" />
                              {skill.name}

                              {skill.featured && (
                                <span
                                  className="skill-featured-mark"
                                  aria-label="Core toolkit"
                                  title="Core toolkit"
                                >
                                  ★
                                </span>
                              )}
                            </span>
                          ))}
                        </div>

                        <div className="skill-group-bottom">
                          <span>ALPHA LABS / KNOWLEDGE MODULE</span>
                          <span>MODULE {group.id} / 07</span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="console-bottombar">
            <span>ALPHA LABS / ENGINEERING DIVISION</span>
            <span>LEARN. BUILD. ITERATE.</span>
            <span>EST. 2026</span>
          </div>
        </div>

        {/* Legend */}
        <div
          className="skills-legend"
          data-skill-reveal="fade"
        >
          <span>
            <i className="legend-featured" />
            CORE TOOLKIT
          </span>

          <span>
            <i className="legend-standard" />
            TECHNOLOGY
          </span>

          <span>
            <i className="legend-concept" />
            ENGINEERING CONCEPT
          </span>
        </div>

        {/* Closing line */}
        <div
          className="skills-footer"
          data-skill-reveal="up"
        >
          <div className="skills-footer-left">
            <span className="skills-footer-cross">✳</span>
            <p>
              THE STACK EVOLVES.
              <br />
              <strong>SO DOES THE ENGINEER.</strong>
            </p>
          </div>

          <span className="skills-footer-right">
            ALWAYS EXPLORING / ALWAYS BUILDING
          </span>
        </div>
      </div>
    </section>
  );
}

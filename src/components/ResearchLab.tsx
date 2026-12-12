
"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./ResearchLab.css";

const researchAreas = [
  {
    id: "01",
    code: "LAB / GEN-001",
    category: "GENERATIVE AI",
    title: "Multimodal RAG",
    subtitle: "Beyond text-based retrieval",
    description:
      "Exploring how retrieval-augmented generation can understand documents containing text, tables, diagrams and images. The goal is to investigate better document understanding and evidence-grounded answers.",
    questions: [
      "How can visual information be retrieved alongside text?",
      "When should OCR, visual embeddings or text embeddings be used?",
      "How can retrieval quality and answer faithfulness be evaluated?",
    ],
    technologies: ["RAG", "Embeddings", "Vector DB", "OCR", "ColPali"],
    status: "ACTIVE EXPLORATION",
    symbol: "◈",
  },
  {
    id: "02",
    code: "LAB / AGT-002",
    category: "AI AGENTS",
    title: "Multi-Agent Systems",
    subtitle: "Coordinating intelligent workflows",
    description:
      "Investigating how specialized agents can collaborate on complex tasks through structured workflows, tool calling, shared context and controlled decision-making.",
    questions: [
      "How should tasks be divided between specialized agents?",
      "How can agent communication and tool usage be controlled?",
      "How can multi-step workflows be evaluated reliably?",
    ],
    technologies: ["LangGraph", "LLMs", "MCP", "Tool Calling", "Memory"],
    status: "ONGOING LEARNING",
    symbol: "⌘",
  },
  {
    id: "03",
    code: "LAB / ML-003",
    category: "MACHINE LEARNING",
    title: "Anomaly Intelligence",
    subtitle: "Finding patterns that do not belong",
    description:
      "Exploring anomaly detection and classification approaches for identifying unusual patterns in data, with an interest in explainability and practical fraud-detection applications.",
    questions: [
      "Which anomaly detection methods suit different data distributions?",
      "How can false positives be reduced?",
      "How can model predictions become more interpretable?",
    ],
    technologies: ["Scikit-learn", "Python", "XAI", "Classification"],
    status: "CONCEPT EXPLORATION",
    symbol: "⌁",
  },
  {
    id: "04",
    code: "LAB / SYS-004",
    category: "DATA & MLOPS",
    title: "Intelligent Data Pipelines",
    subtitle: "From raw data to reliable models",
    description:
      "Exploring data preparation, forecasting workflows, model evaluation and monitoring as connected parts of a dependable machine learning system.",
    questions: [
      "How should data quality be checked before training?",
      "How can model performance be monitored over time?",
      "How can forecasting workflows become reproducible?",
    ],
    technologies: ["Python", "Pandas", "Forecasting", "MLOps"],
    status: "CONCEPT EXPLORATION",
    symbol: "⌬",
  },
];

const labPrinciples = [
  {
    number: "01",
    title: "Question first",
    description: "Start with a problem worth investigating.",
  },
  {
    number: "02",
    title: "Experiment openly",
    description: "Test assumptions, inspect failures and learn.",
  },
  {
    number: "03",
    title: "Measure honestly",
    description: "Use evidence instead of impressive-sounding claims.",
  },
];

export default function ResearchLab() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeResearch, setActiveResearch] = useState("01");

  const selectedResearch =
    researchAreas.find((item) => item.id === activeResearch) ??
    researchAreas[0];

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
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`research-lab ${isVisible ? "is-visible" : ""}`}
      id="lab"
    >
      <div className="research-lab-container">

        {/* HEADER */}
        <header className="lab-header lab-reveal">
          <div className="lab-eyebrow">
            <span className="lab-live-indicator" />
            ALPHA LABS / EXPERIMENTAL DIVISION
          </div>

          <div className="lab-heading-row">
            <div className="lab-heading-main">
              <span className="lab-section-index">
                RESEARCH & DEVELOPMENT / 005
              </span>

              <h2>
                The Research
                <br />
                <span>Lab.</span>
              </h2>
            </div>

            <p className="lab-intro">
              A space for questions, experiments and ideas that
              might become something bigger. Exploring the
              boundaries of AI, machine learning and intelligent
              software systems.
            </p>
          </div>
        </header>

        {/* LAB STATUS */}
        <div className="lab-status-bar lab-reveal">
          <div className="lab-status-left">
            <span className="lab-status-pulse" />
            <span>LAB STATUS: OPERATIONAL</span>
          </div>

          <span>INDEPENDENT EXPLORATION</span>
          <span>LOCATION: KOLKATA, INDIA</span>
        </div>

        {/* MAIN RESEARCH INTERFACE */}
        <div className="lab-interface">

          <aside className="lab-sidebar lab-reveal">
            <div className="lab-sidebar-heading">
              <span>RESEARCH INDEX</span>
              <span>04 FILES</span>
            </div>

            <div className="lab-file-list">
              {researchAreas.map((item, index) => (
                <button
                  type="button"
                  key={item.id}
                  className={`lab-file ${
                    activeResearch === item.id ? "lab-file-active" : ""
                  }`}
                  onClick={() => setActiveResearch(item.id)}
                  aria-pressed={activeResearch === item.id}
                  aria-label={`View research area ${item.id}: ${item.title}`}
                  style={
                    { "--file-delay": `${index * 90}ms` } as CSSProperties
                  }
                >
                  <span className="lab-file-number">{item.id}</span>

                  <span className="lab-file-info">
                    <strong>{item.title}</strong>
                    <small>{item.category}</small>
                  </span>

                  <span className="lab-file-arrow">↗</span>
                </button>
              ))}
            </div>

            <div className="lab-sidebar-footer">
              <span>ALPHA_LAB_INDEX.DAT</span>
              <span>REV. 2026.12</span>
            </div>
          </aside>

          <article className="lab-detail" key={selectedResearch.id}>
            <div className="lab-detail-top">
              <span>{selectedResearch.code}</span>
              <span className="lab-detail-symbol">
                {selectedResearch.symbol}
              </span>
            </div>

            <div className="lab-detail-title">
              <span className="lab-category">
                {selectedResearch.category}
              </span>

              <h3>{selectedResearch.title}</h3>
              <p>{selectedResearch.subtitle}</p>
            </div>

            <p className="lab-detail-description">
              {selectedResearch.description}
            </p>

            <div className="lab-questions">
              <div className="lab-subheading">
                <span>QUESTIONS UNDER INVESTIGATION</span>
                <span>03 / Q</span>
              </div>

              {selectedResearch.questions.map((question, index) => (
                <div className="lab-question" key={question}>
                  <span>0{index + 1}</span>
                  <p>{question}</p>
                </div>
              ))}
            </div>

            <div className="lab-technologies">
              <span className="lab-subheading-label">
                EXPERIMENTAL TOOLKIT
              </span>

              <div className="lab-tech-list">
                {selectedResearch.technologies.map((technology, index) => (
                  <span
                    key={technology}
                    style={
                      { "--tech-delay": `${index * 65}ms` } as CSSProperties
                    }
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            <div className="lab-detail-footer">
              <span className="lab-research-status">
                <i />
                {selectedResearch.status}
              </span>

              <span>FILE / {selectedResearch.id}</span>
            </div>
          </article>
        </div>

        {/* EXPERIMENTAL VISUAL */}
        <div className="lab-visual-panel lab-reveal">
          <div className="lab-visual-copy">
            <span className="lab-section-index">
              THE EXPERIMENTAL MINDSET
            </span>

            <h3>
              Curiosity is the
              <br />
              <span>starting point.</span>
            </h3>

            <p>
              Not every experiment becomes a product. Every
              experiment should teach something useful.
            </p>

            <span className="lab-visual-caption">
              FIG 01. / THE CYCLE OF DISCOVERY
            </span>
          </div>

          <div className="lab-orbit-visual" aria-hidden="true">
            <div className="lab-orbit-ring ring-outer" />
            <div className="lab-orbit-ring ring-middle" />
            <div className="lab-orbit-ring ring-inner" />

            <div className="lab-orbit-axis orbit-axis-one" />
            <div className="lab-orbit-axis orbit-axis-two" />

            <span className="lab-orbit-point point-one" />
            <span className="lab-orbit-point point-two" />
            <span className="lab-orbit-point point-three" />

            <div className="lab-orbit-core">
              <span>α</span>
              <small>EXPLORE</small>
            </div>

            <span className="lab-orbit-label orbit-label-one">
              IDEAS
            </span>
            <span className="lab-orbit-label orbit-label-two">
              SYSTEMS
            </span>
          </div>
        </div>

        {/* PRINCIPLES */}
        <div className="lab-principles">
          <div className="lab-principles-heading lab-reveal">
            <span>HOW I APPROACH RESEARCH</span>
            <span>ALPHA LABS / 003</span>
          </div>

          <div className="lab-principles-grid">
            {labPrinciples.map((principle, index) => (
              <article
                className="lab-principle lab-reveal"
                key={principle.number}
                style={
                  { "--principle-delay": `${index * 130}ms` } as CSSProperties
                }
              >
                <span className="lab-principle-number">
                  {principle.number}
                </span>

                <h4>{principle.title}</h4>
                <p>{principle.description}</p>
                <span className="lab-principle-arrow">↗</span>
              </article>
            ))}
          </div>
        </div>

        {/* FOOTER */}
        <footer className="lab-footer lab-reveal">
          <span>END OF RESEARCH INDEX</span>
          <span>STAY CURIOUS. KEEP BUILDING. ↗</span>
        </footer>
      </div>
    </section>
  );
}

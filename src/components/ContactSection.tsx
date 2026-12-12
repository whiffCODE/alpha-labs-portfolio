"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import "./ContactSection.css";

const email = "samanta.subhadip131@gmail.com";
const resumeUrl = "/documents/Subhadip-Samanta-Resume.pdf";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5.2 8.5H2V22h3.2V8.5ZM3.6 2a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM22 13.8c0-4.1-2.2-6-5.1-6a4.4 4.4 0 0 0-4 2.2V8.5H9.7V22h3.2v-6.7c0-1.8.3-3.6 2.6-3.6s2.4 2.1 2.4 3.7V22H22v-8.2Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.2-1.7-1.2-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.7 2.1 3.3 1.5.1-.8.4-1.3.7-1.6-2.5-.3-5.1-1.3-5.1-5.5 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.5.1-3.1 0 0 .9-.3 3.1 1.1a10.7 10.7 0 0 1 5.6 0c2.1-1.4 3.1-1.1 3.1-1.1.6 1.6.2 2.8.1 3.1.7.8 1.1 1.8 1.1 3 0 4.2-2.6 5.2-5.1 5.5.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="m3.5 6 8.5 7 8.5-7" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="8" y="8" width="12" height="13" rx="2" />
      <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v12m-5-5 5 5 5-5M4 19v2h16v-2" />
    </svg>
  );
}

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");
  const [submitStatusType, setSubmitStatusType] = useState<"success" | "error" | "">("");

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
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.prompt("Copy this email address:", email);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) return;

    setIsSending(true);
    setSubmitStatus("");
    setSubmitStatusType("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ senderName, senderEmail, message }),
      });

      const result: { success?: boolean; message?: string; error?: string } =
        await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to send your message. Please try again.");
      }

      setSubmitStatus(
        result.message || "Your message has been sent successfully. I'll be in touch shortly."
      );
      setSubmitStatusType("success");
      setSenderName("");
      setSenderEmail("");
      setMessage("");
    } catch (error) {
      setSubmitStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
      setSubmitStatusType("error");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section
      ref={sectionRef}
      className={`contact-section ${isVisible ? "is-visible" : ""}`}
      id="contact"
    >
      <div className="contact-container">
        <div className="contact-topline contact-reveal">
          <span className="contact-status"><i />OPEN CHANNEL / CONTACT</span>
          <span className="contact-top-code">ALPHA LABS / 006</span>
        </div>

        <div className="contact-heading contact-reveal">
          <span className="contact-kicker">HAVE AN IDEA? LET&apos;S MAKE IT REAL.</span>
          <h2>
            Let&apos;s create<br />
            <span>something</span><br />
            <span className="contact-outline">meaningful.</span>
          </h2>
          <div className="contact-heading-note">
            <span>THE NEXT GOOD THING</span>
            <span>STARTS WITH A CONVERSATION ↗</span>
          </div>
          <div className="contact-orbit" aria-hidden="true">
            <span className="contact-orbit-ring contact-orbit-ring-one" />
            <span className="contact-orbit-ring contact-orbit-ring-two" />
            <span className="contact-orbit-core">α</span>
            <span className="contact-orbit-dot" />
          </div>
        </div>

        <div className="contact-content">
          <div className="contact-information">
            <div className="contact-info-intro contact-reveal">
              <span className="contact-index">01 / GET IN TOUCH</span>
              <p>
                Interested in AI, machine learning, software development or creative technology? I&apos;m open to meaningful conversations, collaborations and opportunities to build interesting things.
              </p>
            </div>

            <div className="contact-email-block contact-reveal">
              <span className="contact-small-label"><MailIcon />WRITE ME AN EMAIL</span>
              <a href="#contact-form" className="contact-email-link" aria-label="Go to the contact form">
                <span>{email}</span><ArrowIcon />
              </a>
              <button
                type="button"
                className={`copy-email-button ${copied ? "is-copied" : ""}`}
                onClick={copyEmail}
              >
                <CopyIcon />{copied ? "EMAIL COPIED ✓" : "COPY EMAIL"}
              </button>
            </div>

            <div className="contact-socials contact-reveal">
              <span className="contact-small-label">FIND ME ELSEWHERE</span>
              <div className="contact-social-links">
                <a href="https://www.linkedin.com/in/subhadip-samanta-24a49623a/" target="_blank" rel="noopener noreferrer" aria-label="Visit LinkedIn profile">
                  <span className="contact-social-icon"><LinkedInIcon /></span>
                  <span className="contact-social-copy"><strong>LINKEDIN</strong><small>Professional network</small></span>
                  <ArrowIcon />
                </a>
                <a href="https://github.com/whiffCODE" target="_blank" rel="noopener noreferrer" aria-label="Visit GitHub profile">
                  <span className="contact-social-icon"><GitHubIcon /></span>
                  <span className="contact-social-copy"><strong>GITHUB</strong><small>Code &amp; experiments</small></span>
                  <ArrowIcon />
                </a>
                <a href="#contact-form" aria-label="Go to the contact form">
                  <span className="contact-social-icon"><MailIcon /></span>
                  <span className="contact-social-copy"><strong>EMAIL</strong><small>Start a conversation</small></span>
                  <ArrowIcon />
                </a>
              </div>
            </div>

            <div className="contact-resume contact-reveal">
              <div>
                <span className="contact-small-label">THE PROFESSIONAL PROFILE</span>
                <p>Want to know more about my work?</p>
              </div>
              <div className="contact-resume-actions">
                <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="contact-resume-link">VIEW CV <ArrowIcon /></a>
                <a href={resumeUrl} download="Subhadip-Samanta-Resume.pdf" className="contact-resume-link">DOWNLOAD <DownloadIcon /></a>
              </div>
            </div>
          </div>

          <div className="contact-form-panel contact-reveal">
            <div className="contact-form-header">
              <span>02 / SEND A MESSAGE</span>
              <span className="contact-transmission-status"><i />{isSending ? "TRANSMITTING" : "NEW TRANSMISSION"}</span>
            </div>

            <form id="contact-form" onSubmit={handleSubmit} className="contact-form">
              <div className="contact-field">
                <label htmlFor="contact-name">YOUR NAME</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="What should I call you?"
                  value={senderName}
                  onChange={(event) => setSenderName(event.target.value)}
                  autoComplete="name"
                  maxLength={100}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">YOUR EMAIL</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={senderEmail}
                  onChange={(event) => setSenderEmail(event.target.value)}
                  autoComplete="email"
                  maxLength={254}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">YOUR MESSAGE</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me what you're thinking..."
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  maxLength={5000}
                  required
                />
              </div>

              <button type="submit" className="contact-submit" disabled={isSending}>
                <span>{isSending ? "TRANSMITTING..." : "SEND MESSAGE"}</span>
                <span className="contact-submit-arrow"><ArrowIcon /></span>
              </button>

              {submitStatus && (
                <p
                  className={`contact-form-note ${submitStatusType === "success" ? "is-success" : "is-error"}`}
                  role="status"
                  aria-live="polite"
                >
                  {submitStatus}
                </p>
              )}
            </form>

            <div className="contact-form-bottom">
              <span>SECURE CHANNEL / EMAIL</span>
              <span>ALPHA LABS © 2026</span>
            </div>
          </div>
        </div>

        <div className="contact-signature contact-reveal">
          <div className="contact-signature-symbol">α</div>
          <div className="contact-signature-copy">
            <span>ENGINEERED WITH CURIOSITY</span>
            <strong>WHIFFCODE</strong>
          </div>
          <span className="contact-signature-year">© 2026 ALPHA LABS</span>
        </div>

        <footer className="contact-footer">
          <a href="#home" className="contact-back-top">BACK TO TOP <span>↑</span></a>
          <span>DESIGNED &amp; BUILT BY SUBHADIP SAMANTA</span>
          <span>KOLKATA, INDIA</span>
        </footer>
      </div>
    </section>
  );
}


import "./ResumeActions.css";

const resumeUrl = "/documents/Subhadip-Samanta-Resume.pdf";

export default function ResumeActions() {
  return (
    <div className="resume-actions">
      <a
        href={resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="resume-button resume-button-primary"
      >
        <span>VIEW RESUME</span>
        <span className="resume-button-icon">↗</span>
      </a>

      <a
        href={resumeUrl}
        download="Subhadip-Samanta-Resume.pdf"
        className="resume-button resume-button-secondary"
      >
        <span>DOWNLOAD CV</span>
        <span className="resume-button-icon">↓</span>
      </a>
    </div>
  );
}

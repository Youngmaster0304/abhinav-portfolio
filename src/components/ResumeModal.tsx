import React, { useEffect, useRef } from 'react';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="resume-viewer"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="resume-modal-header">
        <h3>Abhinav Jha — Curriculum Vitae</h3>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="button"
            className="resume-close-btn"
            onClick={() => window.print()}
          >
            Print / Save PDF
          </button>
          <button type="button" className="resume-close-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
      <div className="resume-modal-body">
        <p>
          <strong>Abhinav Jha</strong> · Imphal, Manipur ·{' '}
          <a href="mailto:contact.abhinavjha@gmail.com" style={{ color: 'var(--blue)' }}>
            contact.abhinavjha@gmail.com
          </a>{' '}
          · +91 7359509434
        </p>

        <div className="resume-section">
          <h4>Objective</h4>
          <p>
            AI Engineer, Research Consultant at WorldQuant BRAIN, and full-stack developer passionate about building
            autonomous AI systems and solving real-world problems. Experienced in Agentic AI, Large Language Models
            (LLMs), Multi-Agent Systems, Machine Learning, Quantitative Research, and Full-Stack Development.
          </p>
        </div>

        <div className="resume-section">
          <h4>Education</h4>
          <p>
            <strong>B.S in Data Science and Application</strong> — Indian Institute of Technology Madras (2025 – Present)
          </p>
          <p>
            <strong>B.Tech in Electronics and Communication</strong> — Indian Institute of Information Technology Manipur
            (2025 – Present)
          </p>
        </div>

        <div className="resume-section">
          <h4>Experience</h4>
          <p>
            <strong>Research Consultant | WorldQuant BRAIN</strong> (July 2026 – Present) — Conduct quantitative research
            and develop alpha signals using statistical and ML techniques; design, evaluate, and optimize predictive
            models through systematic backtesting and factor analysis.
          </p>
          <p style={{ marginTop: '8px' }}>
            <strong>Frontend AI Engineering Intern | FlyRank AI</strong> (July 2026 – Present) — Developed AI-powered
            frontend features using React and modern JavaScript frameworks; integrated AI-driven workflows.
          </p>
          <p style={{ marginTop: '8px' }}>
            <strong>Artificial Intelligence Intern | DecodeLabs</strong> (Jun 2026 – July 2026) — Built AI-based
            applications using LLMs and ML frameworks; assisted in designing backend APIs, prompt engineering, and
            end-to-end AI solution development.
          </p>
        </div>

        <div className="resume-section">
          <h4>Key Projects</h4>
          <p>
            <strong>Genesis AI — Autonomous Multi-Agent Research Organization</strong> (Python, FastAPI, Next.js, Gemini,
            Docker) — Autonomous multi-agent platform converting startup ideas into R&amp;D reports and investor pitch
            decks with parallel execution and real-time streaming.
          </p>
          <p style={{ marginTop: '8px' }}>
            <strong>SaralVani</strong> (Whisper, BERT, WebRTC) — Accessibility platform providing real-time
            speech-to-text captions for hearing-impaired users, optimized for Indian languages.
          </p>
        </div>

        <div className="resume-section">
          <h4>Skills &amp; Tools</h4>
          <p>
            <strong>Technical:</strong> Python, C++, JavaScript, TypeScript, SQL, Machine Learning, Deep Learning,
            Agentic AI, Multi-Agent Systems, LLMs, Prompt Engineering, RAG, REST APIs
          </p>
          <p style={{ marginTop: '6px' }}>
            <strong>Tools &amp; Frameworks:</strong> FastAPI, Next.js, React.js, Node.js, LangChain, Hugging Face,
            PyTorch, TensorFlow, PostgreSQL, Docker, Git, GitHub, Linux, Google Cloud Platform, Vercel
          </p>
        </div>
      </div>
    </dialog>
  );
};


import { useEffect, useState } from "react";
import "../styles/hero.css";

const titles = [
  "Frontend Developer",
  "React JS Developer",
  "Python Fullstack Developer",
  "Problem Solver"
];

export default function Hero() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      setText(titles[0]);
      return;
    }

    const word = titles[i];

    const timer = setTimeout(() => {
      if (!del) {
        setText(word.slice(0, text.length + 1));

        if (text.length + 1 === word.length) {
          setTimeout(() => setDel(true), 1200);
        }
      } else {
        setText(word.slice(0, text.length - 1));

        if (text.length - 1 === 0) {
          setDel(false);
          setI((prev) => (prev + 1) % titles.length);
        }
      }
    }, del ? 40 : 80);

    return () => clearTimeout(timer);

  }, [text, del, i]);

  return (
    <section id="home" className="hero container">

      {/* LEFT CONTENT */}

      <div className="hero__copy">

        <p className="hero__hello">
          <span className="status-dot"></span>
          Salem, Tamil Nadu, India
        </p>

        <h1 className="hero__title">
          Hi, I'm <span>Naveen.</span>
        </h1>

        <p
          className="hero__role"
          aria-label="Developer"
        >
          {text}
          <i className="caret" aria-hidden="true" />
        </p>

        <p className="hero__text">
          I build modern, responsive and user-friendly
          web applications with React. I enjoy solving
          problems, exploring new technologies and
          creating meaningful digital experiences.
        </p>

        <div className="hero__cta">

          <a className="btn" href="#projects">
            View My Projects
          </a>

          <a
            className="btn btn--ghost"
            href="/resume/Naveen-S-Resume.pdf"
            download
          >
            Download Resume
          </a>

          <a
            className="btn btn--ghost"
            href="#contact"
          >
            Contact Me
          </a>

        </div>

        <div className="hero__social">
          <span>Connect with me</span>

          <a
            href="YOUR_GITHUB_URL"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="YOUR_LINKEDIN_URL"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>

      </div>


      {/* RIGHT PROFILE PHOTO */}

      <div className="hero__visual">

        <div className="profile-glow">

          <div className="profile-ring">

            <img
              src="/images/naveen.png"
              alt="Naveen - React JS Developer"
              className="profile-photo"
            />

          </div>

        </div>

        <div className="profile-badge badge-top">
          <span className="badge-icon">✦</span>
          React Developer
        </div>

        <div className="profile-badge badge-bottom">
          <span className="status-dot"></span>
          Open to Opportunities
        </div>

        <span className="floating-tech tech-react">
          React JS
        </span>

        <span className="floating-tech tech-python">
          Python
        </span>

        <span className="floating-tech tech-css">
          CSS3
        </span>

      </div>

    </section>
  );
}

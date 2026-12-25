
import React from "react";
import { createRoot } from "react-dom/client";

function App() {
  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #0f172a;
          color: white;
        }
        nav {
          padding: 22px 8%;
          display: flex;
          justify-content: space-between;
          background: #111827;
        }
        nav h2 { color: #38bdf8; }
        nav a {
          color: white;
          text-decoration: none;
          margin-left: 15px;
        }
        section { padding: 65px 8%; }
        .hero {
          min-height: 75vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .hero h1 {
          font-size: clamp(38px, 8vw, 65px);
          margin-bottom: 10px;
        }
        .hero span { color: #38bdf8; }
        .hero p {
          font-size: 20px;
          color: #cbd5e1;
        }
        .btn {
          display: inline-block;
          background: #0284c7;
          color: white;
          padding: 13px 25px;
          border-radius: 8px;
          text-decoration: none;
          margin-top: 15px;
        }
        .card {
          background: #1e293b;
          padding: 25px;
          border-radius: 14px;
          margin-top: 20px;
        }
        h2 { color: #38bdf8; }
        .skills {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }
        .skills span {
          background: #1e293b;
          padding: 13px 18px;
          border-radius: 8px;
        }
        footer {
          text-align: center;
          padding: 25px;
          color: #94a3b8;
          background: #111827;
        }
      `}</style>

      <nav>
        <h2>Deepalakshmi.</h2>
        <div>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <p>Hello, Welcome to my Portfolio</p>
        <h1>I'm <span>Deepalakshmi E</span></h1>
        <h2>BCA Student | Future Developer</h2>
        <p>
          I am interested in technology, web design
          and learning new skills.
        </p>
        <div>
          <a className="btn" href="#about">Explore My Portfolio</a>
        </div>
      </section>

      <section id="about">
        <h2>About Me</h2>
        <div className="card">
          <h3>Who Am I?</h3>
          <p>
            Hello! I am Deepalakshmi E, a BCA student.
            I enjoy learning computer applications,
            technology and creative designing.
            My goal is to grow my knowledge and
            build useful digital projects.
          </p>
        </div>
      </section>

      <section id="skills">
        <h2>My Skills</h2>
        <div className="skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>MS Word</span>
          <span>MS Excel</span>
          <span>Canva</span>
          <span>Python Basics</span>
          <span>UI/UX Design</span>
        </div>
      </section>

      <section id="contact">
        <h2>Contact Me</h2>
        <div className="card">
          <p>Thank you for visiting my portfolio!</p>
          <p>Let's connect and learn together.</p>
        </div>
      </section>

      <footer>
        © 2026 Deepalakshmi E | My Portfolio
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);

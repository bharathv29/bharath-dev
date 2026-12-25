import { motion } from "motion/react";
import {
  BriefcaseBusiness,
  CalendarDays,
  Code2,
} from "lucide-react";

import "./App.css";
import { useState } from "react";
import {
  projects,
  coreSkills,
  additionalSkills,
  developmentTools,
  workExperience,
} from "./data";
function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
   
<main>
  <header className="site-header">
    <a className="brand" href="#home" aria-label="Bharath home">
      <span className="brand-mark">&lt;/&gt;</span>
      <span>Bharath <b>V</b></span>
    </a>

    <button
      className={`menu-toggle ${menuOpen ? "open" : ""}`}
      onClick={() => setMenuOpen(!menuOpen)}
      aria-label={menuOpen ? "Close menu" : "Open menu"}
      aria-expanded={menuOpen}
      aria-controls="main-navigation"
    >
      <span />
      <span />
      <span />
    </button>

    <nav
      id="main-navigation"
      className={`nav-links ${menuOpen ? "menu-open" : ""}`}
      aria-label="Main navigation"
    >
      <a href="#home" className="active" onClick={() => setMenuOpen(false)}>Home</a>
      <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
      <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
      <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
      <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
      <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
    </nav>

    <a className="nav-cta" href="#contact">
      Let's talk <span>↗</span>
    </a>
  </header>

  {/* Remaining portfolio sections */}


<section className="hero section-wrap" id="home">
  <div className="hero-copy">
    <div className="eyebrow">
      <span className="status-dot" /> HELLO, I'M BHARATH V
    </div>

    <h1>
      I build things<br />
      for the <span>web.</span>
    </h1>

    <h2>
      MERN Stack Developer
      <span className="role-divider"> · </span>
      <em>Full-Stack Developer</em>
    </h2>

    <p className="hero-description">
      Turning ideas into functional, responsive and scalable web
      applications. I work across the frontend and backend to build
      meaningful digital experiences with modern web technologies.
    </p>

    <div className="hero-actions">
      <a className="button button-primary" href="#projects">
        View My Work <span>↗</span>
      </a>
      <a className="button button-ghost" href="#contact">
        Get In Touch
      </a>
    </div>

    <div className="hero-note">
      <span className="note-line" />
      Designing · Developing · Continuously Improving
    </div>
  </div>

  {/* Keep your existing hero-art and code-window JSX here */}
</section>
```

      <section className="focus-strip section-wrap">
        <div className="focus-label"><span className="mini-symbol">✳</span><div><b>Current focus</b><small>MERN Stack Development</small></div></div>
        <div className="mern-flow">
          <span>MongoDB</span><b>+</b><span>Express.js</span><b>+</b><span>React</span><b>+</b><span>Node.js</span>
        </div>
        <span className="focus-caption">Learning · Building · Improving</span>
      </section>

    
{/* TECHNICAL SKILLS */}
<section className="section-wrap skills-section" id="skills">

  <div className="section-heading">
    <div>
      <span className="section-kicker">TECHNICAL EXPERTISE</span>
      <h2>My Tech Stack<span>.</span></h2>
      <p>Technologies I work with to build full-stack web applications.</p>
    </div>
    <span className="section-index">01 / SKILLS</span>
  </div>

  {/* PRIMARY ROLE */}
  <div className="skills-role">
    <div className="role-indicator">
      <span className="status-dot" />
      PRIMARY SPECIALIZATION
    </div>

    <h3>MERN Stack Developer</h3>
    <p>Full-stack web application development</p>
  </div>

  {/* CORE TECHNOLOGIES */}
  <div className="skills-block">
    <div className="skills-block-heading">
      <h3>Core Technologies</h3>
      <span>01 — 06</span>
    </div>

    <div className="core-skills-grid">
      {coreSkills.map((skill) => (
        <div className="core-skill" key={skill.name}>
          <span className="skill-mark">{skill.mark}</span>
          <span>{skill.name}</span>
        </div>
      ))}
    </div>
  </div>

  {/* SUPPORTING TECHNOLOGIES */}
  <div className="skills-block">
    <div className="skills-block-heading">
      <h3>Additional Technologies</h3>
      <span>SUPPORTING SKILLS</span>
    </div>

    <div className="supporting-skills">
      {additionalSkills.map((skill) => (
        <span className="support-skill" key={skill.name}>
          {skill.name}
        </span>
      ))}
    </div>
  </div>

  {/* DEVELOPMENT TOOLS */}
  <div className="skills-block tools-block">
    <div className="skills-block-heading">
      <h3>Development Tools</h3>
    </div>

    <div className="supporting-skills">
      {developmentTools.map((skill) => (
        <span className="support-skill" key={skill.name}>
          {skill.name}
        </span>
      ))}
    </div>
  </div>

</section>

      <section className="about-section section-wrap" id="about">
        <div className="about-visual">
          <div className="portrait-placeholder">
            <div className="portrait-halo" />
            <div className="portrait-symbol">&lt;/&gt;</div>
            <span className="portrait-caption">DEVELOPER / PROBLEM SOLVER</span>
          </div>
          <div className="visual-tag">BASED IN <b>RANIPET, INDIA</b></div>
        </div>
        <div className="about-copy">
          <span className="section-kicker">A LITTLE ABOUT ME</span>
          <h2>Curious by nature.<br /><span>Builder by choice.</span></h2>
          <p>I'm Bharath V, a Computer Science and Engineering student interested in full-stack development and building useful digital experiences. I enjoy learning how products work end-to-end, from a clean interface to backend logic and data.</p>
          <p>My current priority is strengthening my MERN stack skills through hands-on projects while continuing to improve my problem-solving and software development fundamentals.</p>
          <div className="about-facts">
            <div><small>EDUCATION</small><b>B.E. Computer Science</b><span>Jeppiaar Institute of Technology</span></div>
            <div><small>CGPA</small><b>8.4 / 10</b><span>Current academic record</span></div>
          </div>
          <a className="text-link" href="https://github.com/bharathv29" target="_blank" rel="noreferrer">Explore my GitHub <span>↗</span></a>
        </div>
      </section>

      <section className="projects-section section-wrap" id="projects">
        <div className="section-heading">
          <div><span className="section-kicker">SELECTED WORK</span><h2>Projects<span>.</span></h2><p>A few things I've worked on and learned from.</p></div>
          <a className="button button-ghost small-button" href="https://github.com/bharathv29" target="_blank" rel="noreferrer">All repositories ↗</a>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className={`project-preview ${project.visual}`}>
                <div className="preview-top"><span>● ● ●</span><small>{project.type}</small><b>{project.number}</b></div>
                {project.visual === "zevro" && <div className="preview-content"><span className="preview-brand">ZEVRO<span>.</span></span><b>Shop smart.<br />Live better.</b><div className="product-shape">Z</div></div>}
                {project.visual === "portfolio" && <div className="preview-content"><span className="preview-brand">BHARATH / DEV</span><b>Design.<br />Develop.<br /><i>Deliver.</i></b><div className="preview-orb" /></div>}
                {project.visual === "coffee" && <div className="preview-content coffee-content"><div className="coffee-cup">☕</div><b>Coffee<br />Rating App</b></div>}
              </div>
              <div className="project-body">
                <div className="project-title-row"><span className="project-number">{project.number}</span><h3>{project.name}</h3></div>
                <p>{project.description}</p>
                <div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <div className="project-links">
                  {project.live ? <a href={project.live} target="_blank" rel="noreferrer">Live preview ↗</a> : <span className="link-pending">Demo link to be added</span>}
                  {project.github ? <a className="github-link" href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a> : <span className="github-pending">Repository link to be added</span>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>


{/* WORK EXPERIENCE */}
<section className="work-section section-wrap" id="work">

  <motion.div
    className="section-heading"
    initial={{ opacity: 0, y: 25 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.5 }}
  >
    <div>
      <span className="section-kicker">
        PROFESSIONAL JOURNEY
      </span>

      <h2>
        Work Experience<span>.</span>
      </h2>

      <p>
        Practical experience and opportunities to grow as a developer.
      </p>
    </div>

    <span className="section-index">04 / EXPERIENCE</span>
  </motion.div>

  <div className="work-timeline">

    {workExperience.map((work, index) => (
      <motion.article
        className="work-card"
        key={work.id}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.5,
          delay: index * 0.12,
        }}
      >
        <div className="work-timeline-marker">
          <span />
        </div>

        <div className="work-card-inner">

          <div className="work-top">
            <div className="work-company">
              <div className="work-company-icon">
                <BriefcaseBusiness size={23} strokeWidth={1.7} />
              </div>

              <div>
                <span className="section-kicker">
                  {work.category}
                </span>

                <h3>{work.company}</h3>
              </div>
            </div>

            <span className={`work-status ${
              work.status === "Current" ? "is-current" : ""
            }`}>
              {work.status === "Current" && (
                <span className="status-dot" />
              )}
              {work.status === "Current"
                ? "Currently Working"
                : "Completed"}
            </span>
          </div>

          <div className="work-details">
            <h4>{work.role}</h4>

            <div className="work-period">
              <CalendarDays size={14} />
              <span>{work.period}</span>
            </div>
          </div>

          <p className="work-description">
            {work.description}
          </p>

          <div className="work-tech-heading">
            <Code2 size={15} />
            <span>AREA OF WORK</span>
          </div>

          <div className="work-technologies">
            {work.technologies.map((technology) => (
              <span key={technology}>
                {technology}
              </span>
            ))}
          </div>

        </div>
      </motion.article>
    ))}

  </div>
</section>


      <section className="contact-section section-wrap" id="contact">
        <div><span className="section-kicker">HAVE A PROJECT IN MIND?</span><h2>Let's build something<br /><span>meaningful.</span></h2><p>I'm open to learning opportunities, collaborations and conversations about software development.</p></div>
        <div className="contact-actions">
          <a className="button button-primary" href="mailto:YOUR_EMAIL@example.com">Email me <span>↗</span></a>
          <a className="button button-ghost" href="https://www.linkedin.com/in/bharath-v-71a492383" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a className="button button-ghost" href="https://github.com/bharathv29" target="_blank" rel="noreferrer">GitHub ↗</a>
          <small>Replace the email placeholder in <code>src/App.tsx</code> with your email address.</small>
        </div>
      </section>

      <footer className="site-footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">&lt;/&gt;</span><span>Bharath <b>V</b></span></a>
        <span>Build with curiosity. Improve with every commit.</span>
        <span>© {new Date().getFullYear()} Bharath V</span>
      </footer>
    </main>
  );
}

export default App;

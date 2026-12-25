import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Code2, Database, Server, ExternalLink, Menu, X } from 'lucide-react';
import { useState } from 'react';

const skills = [
  { icon: Code2, title: 'Backend Development', items: ['Core Java', 'OOP', 'Collections', 'Spring Boot', 'Hibernate', 'REST APIs'] },
  { icon: Database, title: 'Database', items: ['MySQL', 'SQL', 'JDBC', 'MongoDB (Basic)'] },
  { icon: Server, title: 'Tools & Frontend', items: ['Git & GitHub', 'Maven', 'Postman', 'JavaScript', 'React (Basic)', 'HTML & CSS'] }
];

const projects = [
  { name: 'CS-CRM', type: 'Full Stack · Java', description: 'A customer relationship management system with REST APIs, customer records, interaction history and role-based access.', stack: 'Java · Spring Boot · Hibernate · MySQL', link: 'https://github.com/Rathodsmita' },
  { name: 'Hospital Administration System', type: 'Backend · Java', description: 'A hospital management application for patient records, appointments, billing, staff management and reports.', stack: 'Java · Spring Boot · JSP · Hibernate · MySQL', link: 'https://github.com/Rathodsmita/MedCore-HospitalProject' },
  { name: 'ShopKart E-commerce Website', type: 'Web Development', description: 'An e-commerce website showcasing product browsing and a shopping experience with a responsive interface.', stack: 'HTML · CSS · JavaScript', link: 'https://rathodsmita.github.io/ShopKart-EcommerceWebsite/' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home">SR<span>.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map(item => <a key={item} href={'#' + item.toLowerCase()} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
            <p className="hello">Hello, I'm</p>
            <h1>Smita Rathod<span className="accent">.</span></h1>
            <h2>Java Backend Developer <span>·</span> Software Engineer</h2>
            <p className="hero-text">I build reliable backend applications and practical web experiences. I enjoy turning ideas into clean, useful software with Java, Spring Boot and modern web technologies.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="#contact">Get in touch</a>
            </div>
            <div className="hero-meta"><span><MapPin size={15} /> Pune, Maharashtra, India</span><span className="meta-divider" /><span>Open to Java Developer roles</span></div>
          </div>
          <div className="hero-art">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="code-card">
              <div className="code-top"><i /><i /><i /><span>developer.java</span></div>
              <div className="code-lines">
                <p><b>01</b> <em>public class</em> <strong>Developer</strong> {'{'}</p>
                <p><b>02</b> &nbsp; String name = <mark>"Smita"</mark>;</p>
                <p><b>03</b> &nbsp; String role = <mark>"Java Developer"</mark>;</p>
                <p><b>04</b> &nbsp; String[] skills = {'{'}</p>
                <p><b>05</b> &nbsp;&nbsp; <mark>"Spring Boot"</mark>,</p>
                <p><b>06</b> &nbsp;&nbsp; <mark>"MySQL"</mark>, <mark>"React"</mark></p>
                <p><b>07</b> &nbsp; {'}'};</p>
                <p><b>08</b> &nbsp; <em>boolean</em> learning = <strong>true</strong>;</p>
                <p><b>09</b> {'}'}</p>
              </div>
              <div className="code-foot"><span className="status-dot" /> Building something meaningful</div>
            </div>
            <div className="float-chip chip-java">Java <span>☕</span></div>
            <div className="float-chip chip-spring">Spring Boot <span>✳</span></div>
            <div className="hero-index">01 / 05</div>
          </div>
          <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
        </section>

        <section className="content-section section-wrap" id="about">
          <div className="section-label">01 — ABOUT ME</div>
          <div className="about-grid">
            <h2>Curious mind.<br /><span className="muted">Practical builder.</span></h2>
            <div className="about-copy"><p>I'm a Computer Science and Engineering graduate with hands-on experience in full-stack development. My strongest interest is backend engineering — designing APIs, working with databases and building maintainable applications.</p><p>I completed a six-month Software Developer Internship at Mokszen Technology, where I strengthened my development workflow and practical problem-solving skills.</p><div className="quick-facts"><div><strong>2025</strong><span>B.E. Computer Science</span></div><div><strong>6 months</strong><span>Internship experience</span></div><div><strong>7.75</strong><span>CGPA</span></div></div></div>
          </div>
        </section>

        <section className="content-section section-wrap" id="skills">
          <div className="section-label">02 — WHAT I WORK WITH</div>
          <div className="section-heading"><h2>Skills & <span className="muted">toolkit</span></h2><p>Technologies I use to turn requirements into working software.</p></div>
          <div className="skills-grid">{skills.map(({icon: Icon, title, items}) => <article className="skill-card" key={title}><div className="skill-icon"><Icon size={22} /></div><h3>{title}</h3><div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
        </section>

        <section className="content-section section-wrap" id="projects">
          <div className="section-label">03 — SELECTED WORK</div>
          <div className="section-heading"><h2>Things I've <span className="muted">built</span></h2><p>A few projects that reflect my learning and hands-on development.</p></div>
          <div className="projects-list">{projects.map((project, index) => <article className="project-card" key={project.name}><div className="project-number">0{index + 1}</div><div className="project-info"><span className="project-type">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p><div className="project-stack">{project.stack}</div></div><a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={'Open ' + project.name}><ArrowUpRight /></a></article>)}</div>
        </section>

        <section className="content-section section-wrap" id="experience">
          <div className="section-label">04 — EXPERIENCE & EDUCATION</div>
          <div className="timeline">
            <article className="timeline-item"><div className="timeline-date">6 MONTHS</div><div><h3>Software Developer Intern</h3><p className="timeline-place">Mokszen Technology · Pune</p><p>Completed a six-month internship focused on practical software development, application workflows and hands-on project work.</p></div></article>
            <article className="timeline-item"><div className="timeline-date">2025</div><div><h3>Bachelor of Engineering — Computer Science</h3><p className="timeline-place">Sant Gadge Baba Amravati University</p><p>Graduated with a CGPA of 7.75, building a foundation in software engineering, programming and database systems.</p></div></article>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="section-label">05 — CONTACT</div>
          <div className="contact-panel"><div><p className="eyebrow">HAVE A ROLE OR PROJECT IN MIND?</p><h2>Let's build something<br /><span className="muted">great together.</span></h2><p className="contact-copy">I'm open to Java Backend Developer and Software Engineer opportunities.</p><a className="button button-primary" href="mailto:YOUR_EMAIL@example.com">Say hello <ArrowUpRight size={17} /></a></div><div className="contact-links"><a href="https://github.com/Rathodsmita" target="_blank" rel="noreferrer"><Github /> GitHub <ExternalLink size={14} /></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin /> LinkedIn <ExternalLink size={14} /></a><a href="mailto:YOUR_EMAIL@example.com"><Mail /> YOUR_EMAIL@example.com <ExternalLink size={14} /></a></div></div>
        </section>
      </main>
      <footer className="footer section-wrap"><a className="brand" href="#home">SR<span>.</span></a><p>Designed & built with care by Smita Rathod · 2026</p><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  );
}
export default App;

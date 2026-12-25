import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiArrowDown, FiMenu, FiX, FiMapPin, FiMail, FiExternalLink, FiDownload } from 'react-icons/fi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { SiJava, SiSpringboot, SiHibernate, SiMysql, SiJavascript, SiReact, SiHtml5, SiCss3, SiGit, SiMaven, SiPostman } from 'react-icons/si';

const skills = [
  { title: 'Backend', items: [['Java', SiJava], ['Spring Boot', SiSpringboot], ['Hibernate', SiHibernate], ['JDBC', null], ['REST APIs', null], ['OOP & Collections', null]] },
  { title: 'Database', items: [['MySQL', SiMysql], ['SQL', null]] },
  { title: 'Frontend', items: [['JavaScript', SiJavascript], ['React.js', SiReact], ['HTML5', SiHtml5], ['CSS3', SiCss3]] },
  { title: 'Tools', items: [['Git', SiGit], ['GitHub', FaGithub], ['Maven', SiMaven], ['Postman', SiPostman]] }
];

const projects = [
  { no: '01', name: 'CS-CRM', kind: 'FULL STACK APPLICATION', desc: 'A customer relationship management application for managing customer records and interaction history, with authentication and role-based access.', stack: 'Java · Spring Boot · Hibernate · MySQL · React', tone: 'crm', repo: null, demo: null, label: 'Repository link to be added' },
  { no: '02', name: 'Hospital Administration System', kind: 'HOSPITAL MANAGEMENT', desc: 'A hospital management application covering patient records, appointments, billing, staff management and reports.', stack: 'Java · Spring Boot · JSP · Servlets · Hibernate · MySQL', tone: 'hospital', repo: 'https://github.com/Rathodsmita/MedCore-HospitalProject', demo: null },
  { no: '03', name: 'ShopKart', kind: 'E-COMMERCE WEBSITE', desc: 'A responsive e-commerce website with product browsing and shopping functionality.', stack: 'HTML · CSS · JavaScript', tone: 'shop', repo: 'https://github.com/Rathodsmita/ShopKart-EcommerceWebsite', demo: 'https://rathodsmita.github.io/ShopKart-EcommerceWebsite/' },
  { no: '04', name: 'Food Menu & Cart', kind: 'FOOD ORDERING APPLICATION', desc: 'A food ordering application featuring menu display, category browsing and cart management.', stack: 'Java · Spring Boot · React · MySQL', tone: 'food', repo: 'https://github.com/Rathodsmita/Food-Menu-Cart-Management', demo: null }
];

const reveal = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .55, ease: 'easeOut' } } };

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact'];
  return (
    <div className="portfolio">
      <header className="header">
        <a className="wordmark" href="#home" aria-label="Smita Rathod home">smita<span>.</span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <FiX /> : <FiMenu />}</button>
        <nav className={menuOpen ? 'navigation is-open' : 'navigation'}>
          {nav.map(item => <a key={item} href={'#' + item.toLowerCase()} onClick={closeMenu}>{item}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <FiArrowUpRight /></a>
        </nav>
      </header>

      <main>
        <section className="hero wrap" id="home">
          <div className="hero-main">
            <motion.div initial="hidden" animate="show" variants={reveal}>
              <p className="kicker"><span className="availability-dot" /> OPEN TO JAVA DEVELOPER OPPORTUNITIES</p>
              <p className="hero-intro">Hello, I'm</p>
              <h1>Smita<br /><span>Rathod.</span></h1>
              <div className="hero-role">Java Full Stack Developer <i>—</i> Pune, India</div>
              <p className="hero-description">I enjoy building practical software with Java, Spring Boot and modern web technologies. I’m interested in creating reliable backend systems and thoughtful user experiences.</p>
              <div className="hero-buttons">
                <a className="btn btn-dark" href="#projects">Explore projects <FiArrowUpRight /></a>
                <a className="btn btn-light" href="#contact">Get in touch</a>
              </div>
              <div className="hero-socials">
                <a href="https://github.com/Rathodsmita" target="_blank" rel="noreferrer"><FaGithub /> GitHub <FiArrowUpRight /></a>
                <span className="social-separator" />
                <span className="location"><FiMapPin /> Pune, Maharashtra</span>
              </div>
            </motion.div>
          </div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
            <div className="visual-topline"><span>DEVELOPER / PORTFOLIO</span><span>2026</span></div>
            <div className="monogram">S<span>R</span></div>
            <div className="visual-caption"><span>JAVA · SPRING · REACT</span><b>Curious by nature.<br />Built with purpose.</b></div>
            <div className="visual-index">PUNE, IN <span>●</span></div>
          </motion.div>
          <a className="scroll-link" href="#about">SCROLL TO DISCOVER <FiArrowDown /></a>
        </section>

        <section className="section wrap" id="about">
          <div className="section-head"><span>01 / ABOUT</span><span className="head-rule" /></div>
          <div className="about-layout">
            <h2>Building a strong<br /><em>foundation in code.</em></h2>
            <div className="about-body">
              <p>I’m a Computer Science and Engineering graduate with a strong interest in Java development and full-stack application building. I enjoy understanding how systems work, solving practical problems and turning requirements into useful applications.</p>
              <p>I have completed a six-month Software Developer Internship at Mokszen Technology. My project work has given me hands-on exposure to Java, Spring Boot, databases, REST APIs and frontend technologies.</p>
              <div className="about-facts"><div><b>6 months</b><span>Internship completed</span></div><div><b>7.75</b><span>B.E. CGPA</span></div><div><b>2025</b><span>Graduation year</span></div></div>
            </div>
          </div>
        </section>

        <section className="section section-tint" id="skills">
          <div className="wrap">
            <div className="section-head"><span>02 / TOOLKIT</span><span className="head-rule" /></div>
            <div className="section-title-row"><h2>Skills & <em>technologies</em></h2><p>A growing toolkit for developing and delivering web applications.</p></div>
            <div className="skills-grid">{skills.map(group => <article className="skill-group" key={group.title}><h3>{group.title}</h3><div className="skill-list">{group.items.map(([name, Icon]) => <span className="skill-pill" key={name}>{Icon && <Icon />} {name}</span>)}</div></article>)}</div>
          </div>
        </section>

        <section className="section wrap" id="projects">
          <div className="section-head"><span>03 / SELECTED WORK</span><span className="head-rule" /></div>
          <div className="section-title-row"><h2>Projects with <em>purpose.</em></h2><p>A selection of applications and websites I have worked on.</p></div>
          <div className="project-grid">{projects.map(project => <motion.article className="project-card" key={project.no} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: .15 }}>
            <div className={'project-art ' + project.tone}><span className="project-art-label">{project.kind}</span><div className="project-art-mark">{project.tone === 'crm' ? 'CRM' : project.tone === 'hospital' ? '+' : project.tone === 'shop' ? 'SHOP' : 'MENU'}<small>{project.no}</small></div><span className="art-bottom">SMITA RATHOD <i>↗</i></span></div>
            <div className="project-content"><div className="project-meta"><span>{project.no} / PROJECT</span><span>CASE STUDY</span></div><h3>{project.name}</h3><p>{project.desc}</p><div className="project-stack">{project.stack}</div><div className="project-actions">{project.repo ? <a href={project.repo} target="_blank" rel="noreferrer"><FaGithub /> Source code <FiArrowUpRight /></a> : <span className="pending-link">{project.label}</span>}{project.demo ? <a href={project.demo} target="_blank" rel="noreferrer">Live demo <FiExternalLink /></a> : <span className="pending-link">Live demo not available</span>}</div></div>
          </motion.article>)}</div>
        </section>

        <section className="section section-tint" id="experience">
          <div className="wrap">
            <div className="section-head"><span>04 / EXPERIENCE</span><span className="head-rule" /></div>
            <div className="experience-row"><div className="experience-date">6 MONTHS<br /><span>COMPLETED</span></div><div className="experience-main"><p className="eyebrow">PROFESSIONAL EXPERIENCE</p><h2>Software Developer Intern</h2><h3>Mokszen Technology <span>· Pune</span></h3><p>Completed a six-month internship in software development, gaining practical exposure to development workflows and application-based project work.</p></div><div className="experience-mark">01</div></div>
          </div>
        </section>

        <section className="section wrap" id="education">
          <div className="section-head"><span>05 / EDUCATION</span><span className="head-rule" /></div>
          <div className="education-card"><div><p className="eyebrow">BACHELOR'S DEGREE</p><h2>Bachelor of Engineering</h2><h3>Computer Science and Engineering</h3><p>Sant Gadge Baba Amravati University</p></div><div className="education-score"><b>7.75</b><span>CGPA</span></div></div>
        </section>

        <section className="resume-band">
          <div className="wrap resume-inner"><div><p className="eyebrow">TAKE THE NEXT STEP</p><h2>Want the details?<br /><em>Here's my resume.</em></h2><p className="resume-note">Add your latest PDF as <code>public/resume.pdf</code> to activate the download.</p></div><a className="btn btn-cream disabled-btn" href="#contact" aria-label="Resume PDF not uploaded yet"><FiDownload /> Resume PDF <span>PDF</span></a></div>
        </section>

        <section className="section wrap" id="contact">
          <div className="section-head"><span>06 / CONTACT</span><span className="head-rule" /></div>
          <div className="contact-layout"><div><p className="eyebrow">HAVE AN OPPORTUNITY?</p><h2>Let's start a<br /><em>conversation.</em></h2><p className="contact-intro">I'm interested in Java Developer and Software Engineer opportunities. Feel free to connect through GitHub or share your professional contact details with me.</p><a className="contact-github" href="https://github.com/Rathodsmita" target="_blank" rel="noreferrer"><FaGithub /> Visit my GitHub <FiArrowUpRight /></a></div><div className="contact-details"><div><span>LOCATION</span><b><FiMapPin /> Pune, Maharashtra, India</b></div><div><span>GITHUB</span><a href="https://github.com/Rathodsmita" target="_blank" rel="noreferrer"><FaGithub /> github.com/Rathodsmita <FiArrowUpRight /></a></div><div><span>EMAIL</span><b className="muted-value">Email address to be added</b></div><div><span>LINKEDIN</span><b className="muted-value">Profile link to be added</b></div></div></div>
        </section>
      </main>
      <footer className="footer"><div className="wrap footer-inner"><a className="wordmark" href="#home">smita<span>.</span></a><p>Designed & developed by Smita Rathod</p><a href="#home">BACK TO TOP ↑</a></div></footer>
    </div>
  );
}
export default App;

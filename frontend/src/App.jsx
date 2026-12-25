import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, MapPin,
  Menu, X, Code2, Database, Layers3, BriefcaseBusiness, GraduationCap,
  Download, ExternalLink, Sparkles
} from 'lucide-react';

const skills = [
  { title: 'Backend & Architecture', icon: Code2, items: ['Java', 'OOP', 'Multithreading', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Spring Batch', 'Hibernate', 'Microservices', 'REST APIs'] },
  { title: 'Cloud & DevOps', icon: Layers3, items: ['AWS · EC2 · S3 · RDS · Lambda · IAM', 'Docker', 'Kubernetes · Basics', 'CI/CD', 'Git', 'Flyway'] },
  { title: 'Data, Messaging & Testing', icon: Database, items: ['MySQL', 'PostgreSQL', 'Apache Kafka', 'Redis', 'JUnit 5', 'Mockito', 'Postman', 'Swagger UI', 'SQL'] }
];

const projects = [
  { name: 'FinTrust Banking System', category: 'PROFESSIONAL PROJECT · BANKING', number: '01', description: 'Scalable banking microservices for customer onboarding and KYC, accounts, payments, fund transfers, transactions, statements, notifications and reporting. Includes event-driven services, JWT security and batch processing.', stack: ['Java', 'Spring Boot', 'Microservices', 'Kafka', 'Redis', 'PostgreSQL', 'AWS', 'Docker'], repo: '', demo: '', visual: 'crm' },
  { name: 'Health Insurance Policy & Claims', category: 'PROFESSIONAL PROJECT · INSURANCE', number: '02', description: 'An insurance platform with customer registration and profiles, dependent management, policy coverage and configurable premium calculation, plus secure claims processing and document handling.', stack: ['Java 17', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'Hibernate', 'AWS S3', 'React.js'], repo: '', demo: '', visual: 'hospital' },
  { name: 'CS-CRM', category: 'FULL-STACK APPLICATION', number: '03', description: 'A customer relationship management application for managing customer records, interaction history, authentication and role-based access.', stack: ['Java', 'Spring Boot', 'Hibernate', 'MySQL', 'React.js'], repo: '', demo: '', visual: 'crm' },
  { name: 'Hospital Administration System', category: 'MANAGEMENT SYSTEM', number: '04', description: 'A hospital management application covering patient records, appointments, billing, staff management and reports.', stack: ['Java', 'Spring Boot', 'JSP', 'Servlets', 'Hibernate', 'MySQL'], repo: '', demo: '', visual: 'hospital' },
  { name: 'ShopKart E-commerce', category: 'WEB APPLICATION', number: '05', description: 'A responsive e-commerce website with product browsing and a streamlined shopping experience.', stack: ['HTML', 'CSS', 'JavaScript'], repo: 'https://github.com/Rathodsmita/ShopKart-EcommerceWebsite', demo: 'https://rathodsmita.github.io/ShopKart-EcommerceWebsite/', visual: 'shop' },
  { name: 'Food Menu & Cart Management', category: 'FULL-STACK APPLICATION', number: '06', description: 'A food ordering application with menu display, category browsing and cart management.', stack: ['Java', 'Spring Boot', 'React.js', 'MySQL'], repo: 'https://github.com/Rathodsmita/Food-Menu-Cart-Management', demo: '', visual: 'food' }
];

const navItems = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact'];

function ProjectVisual({ type }) {
  return <div className={'project-visual visual-' + type} aria-hidden="true">
    <div className="visual-window"><div className="visual-bar"><i/><i/><i/><span>PROJECT PREVIEW</span></div>
      {type === 'crm' && <div className="crm-preview"><aside/><div><b/><b/><div className="mini-grid"><i/><i/><i/></div><div className="mini-table"><i/><i/><i/><i/></div></div></div>}
      {type === 'hospital' && <div className="hospital-preview"><div className="hospital-side"/><div className="hospital-main"><b/><div className="hospital-stats"><i/><i/><i/></div><div className="hospital-line"/><div className="hospital-line short"/></div></div>}
      {type === 'shop' && <div className="shop-preview"><div className="shop-head"/><div className="shop-products"><i/><i/><i/></div><div className="shop-caption"/></div>}
      {type === 'food' && <div className="food-preview"><div className="food-head"/><div className="food-cards"><i/><i/><i/></div><div className="food-cart"/></div>}
    </div>
    <span className="visual-index">{type.toUpperCase()} / UI CONCEPT</span>
  </div>;
}

function App() {
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    if (reduceMotion) {
      nodes.forEach(node => node.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -35px 0px' });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [reduceMotion]);

  const [menuOpen, setMenuOpen] = useState(false);
  const [formMessage, setFormMessage] = useState('');
  const closeMenu = () => setMenuOpen(false);

  function handleContact(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = import.meta.env.VITE_CONTACT_EMAIL;
    if (!email) {
      setFormMessage('To activate this form, add your email as VITE_CONTACT_EMAIL in the frontend environment settings.');
      return;
    }
    const subject = encodeURIComponent(data.get('subject'));
    const body = encodeURIComponent('Name: ' + data.get('name') + '\nEmail: ' + data.get('email') + '\n\n' + data.get('message'));
    window.location.href = 'mailto:' + email + '?subject=' + subject + '&body=' + body;
    setFormMessage('Your email app is opening with your message.');
  }

  return <div className="portfolio">
    <header className="site-header">
      <a className="wordmark" href="#home" onClick={closeMenu}>smita<span>.</span></a>
      <button className="mobile-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {navItems.map(item => <a key={item} href={'#' + item.toLowerCase()} onClick={closeMenu}>{item}</a>)}
        <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      <section className="hero page-grid" id="home">
        <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}>
          <div className="availability"><span/> OPEN TO JAVA DEVELOPER OPPORTUNITIES</div>
          <p className="hero-kicker">JAVA BACKEND DEVELOPER <span>·</span> PUNE, INDIA</p>
          <h1>Building useful<br/><em>digital</em> experiences.</h1>
          <p className="hero-description">I'm Smita Rathod — a Java Backend Developer with 2 years of experience building scalable services and microservices using Java, Spring Boot and REST APIs.</p>
          <div className="hero-buttons">
            <a className="button button-dark" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="text-link" href="#contact">Get in touch <ArrowRight size={16}/></a>
          </div>
          <div className="hero-bottomline"><span><MapPin size={14}/> Pune, Maharashtra</span><span className="line-grow"/><span>BE · Computer Science</span></div>
        </motion.div>
        <motion.div className="hero-art" initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}>
          <div className="hero-art-top"><span>SELECTED DISCIPLINES</span><span>2026 — PRESENT</span></div>
          <div className="monogram-wrap"><div className="monogram">S<span>R</span></div><div className="monogram-ring ring-a"/><div className="monogram-ring ring-b"/><div className="orbit-label label-java">JAVA / SPRING</div><div className="orbit-label label-data">DATA / APIs</div><div className="orbit-label label-web">WEB / UI</div></div>
          <div className="hero-art-bottom"><span>CURIOUS BY NATURE.</span><span>BUILT WITH INTENTION.</span></div>
          <div className="art-note"><Sparkles size={14}/> Always learning. Always building.</div>
        </motion.div>
        <a className="scroll-note" href="#about"><ArrowDown size={14}/> SCROLL TO DISCOVER</a>
      </section>

      <section className="intro-section page-grid" id="about">
        <div className="section-rail"><span>01</span><span>ABOUT</span></div>
        <div className="intro-content reveal"><p className="eyebrow">A LITTLE ABOUT ME</p><h2>Good software starts with <em>clear thinking.</em></h2></div>
        <div className="intro-copy reveal"><p>I’m a Computer Science and Engineering graduate with a strong interest in backend development. I enjoy understanding how applications work behind the scenes — from designing REST APIs to connecting data and building features that solve practical problems.</p><p>I have 2 years of experience as a Java Backend Developer at Altimetrik, working on banking and insurance platforms with microservices, messaging, caching, cloud deployment and CI/CD.</p><div className="fact-row"><div><strong>2 years</strong><span>Backend development</span></div><div><strong>7.75</strong><span>B.E. CGPA</span></div><div><strong>AWS</strong><span>Cloud platform</span></div></div></div>
      </section>

      <section className="skills-section" id="skills"><div className="page-grid section-inner">
        <div className="section-rail"><span>02</span><span>TOOLKIT</span></div>
        <div className="section-main"><div className="section-heading"><div><p className="eyebrow">TECHNICAL SKILLS</p><h2>Tools of the <em>trade.</em></h2></div><p className="section-aside">The technologies I work with across backend development, databases, APIs and frontend integration.</p></div>
          <div className="skill-grid">{skills.map(({title,icon:Icon,items})=><motion.article className="skill-card reveal" key={title} whileHover={reduceMotion ? undefined : { y: -7, scale: 1.015 }} transition={{ type: "spring", stiffness: 280, damping: 22 }}><div className="skill-card-head"><Icon size={19}/><span>0{skills.findIndex(s=>s.title===title)+1}</span></div><h3>{title}</h3><div className="skill-list">{items.map(item=><span key={item}>{item}</span>)}</div></motion.article>)}</div>
        </div>
      </div></section>

      <section className="projects-section page-grid" id="projects">
        <div className="section-rail"><span>03</span><span>SELECTED WORK</span></div>
        <div className="section-main"><div className="section-heading"><div><p className="eyebrow">PROJECTS</p><h2>Learning by <em>building.</em></h2></div><p className="section-aside">A selection of applications that reflect my hands-on development experience.</p></div>
          <div className="project-grid">{projects.map(project=><motion.article className="project-card reveal" key={project.number} whileHover={reduceMotion ? undefined : { y: -5 }} transition={{ type: "spring", stiffness: 260, damping: 24 }}>
            <ProjectVisual type={project.visual}/>
            <div className="project-meta"><span>{project.category}</span><span>{project.number}</span></div>
            <h3>{project.name}</h3><p className="project-description">{project.description}</p>
            <div className="project-stack">{project.stack.map(tech=><span key={tech}>{tech}</span>)}</div>
            <div className="project-actions">{project.repo ? <a href={project.repo} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a> : <span className="link-pending">Repository link pending</span>}{project.demo ? <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={13}/></a> : <span className="link-pending">Demo link pending</span>}</div>
          </motion.article>)}</div>
        </div>
      </section>

      <section className="experience-section" id="experience"><div className="page-grid section-inner">
        <div className="section-rail"><span>04</span><span>EXPERIENCE</span></div>
        <div className="section-main"><p className="eyebrow">PROFESSIONAL EXPERIENCE</p><div className="experience-row reveal"><div className="experience-icon"><BriefcaseBusiness size={22}/></div><div className="experience-details"><h3>Java Backend Developer</h3><p className="experience-company">Altimetrik <span>·</span> Pune, India</p><p>Design and build scalable Java and Spring Boot microservices for the FinTrust Banking System, supporting customer onboarding/KYC, accounts, payments, fund transfers, transactions, statements, notifications and reporting.</p><ul><li>Use Apache Kafka for event-driven communication and Redis caching to reduce database load.</li><li>Implement JWT authentication and authorization with Spring Security; manage schema changes using Flyway.</li><li>Optimize SQL and backend logic, improving average API response time by 20% and report generation from 12s to 5s.</li><li>Containerize services with Docker and deploy to AWS through CI/CD; collaborate in Agile teams and resolve production issues.</li></ul><p><strong>Additional project:</strong> Health Insurance Policy and Claims Management System — customer management, policy administration, configurable premium calculation and secure claims processing.</p></div><span className="experience-duration">JUN 2025 — PRESENT<br/>2 YEARS’ EXPERIENCE</span></div></div>
      </div></section>

      <section className="education-section page-grid" id="education">
        <div className="section-rail"><span>05</span><span>EDUCATION</span></div>
        <div className="section-main"><p className="eyebrow">ACADEMIC BACKGROUND</p><div className="education-list">
            <div className="education-card reveal"><div className="education-icon"><GraduationCap size={25}/></div><div><h3>Bachelor of Engineering</h3><p>Computer Science and Engineering</p><span>Prof. Ram Meghe Institute of Technology and Research · SGBAU · 2022–2025</span></div><div className="education-score"><strong>7.75</strong><span>CGPA</span></div></div>
            <div className="education-card reveal"><div className="education-icon"><GraduationCap size={25}/></div><div><h3>Diploma in Information Technology</h3><p>Government Polytechnic, Amravati · 2019–2022</p><span>Percentage: 82.16%</span></div><div className="education-score"><strong>82.16</strong><span>PERCENT</span></div></div>
          </div>
          <div className="certifications reveal"><p className="eyebrow">CERTIFICATIONS</p><div><span>Programming Using Java <small>· Infosys Springboard</small></span><span>Java Development Training <small>· VibrantMinds Technologies</small></span></div></div>
        </div>
      </section>

      <section className="contact-section" id="contact"><div className="contact-inner page-grid">
        <div className="section-rail"><span>06</span><span>CONTACT</span></div>
        <div className="contact-main reveal"><p className="eyebrow">HAVE AN OPPORTUNITY?</p><h2>Let's make<br/><em>good things happen.</em></h2><p className="contact-intro">I'm a Java Backend Developer with 2 years of experience, open to opportunities in Pune and beyond. If you think I could be a fit for your team, I'd be happy to connect.</p>
          <div className="contact-layout"><form className="contact-form" onSubmit={handleContact}><div className="form-row"><label>Your name<input name="name" required placeholder="Name"/></label><label>Your email<input name="email" type="email" required placeholder="you@example.com"/></label></div><label>Subject<input name="subject" required placeholder="What would you like to discuss?"/></label><label>Message<textarea name="message" rows="4" required placeholder="Write your message..."/></label><button className="button button-dark" type="submit">Prepare message <ArrowUpRight size={16}/></button>{formMessage && <p className="form-message" role="status">{formMessage}</p>}</form>
          <aside className="contact-aside"><a href="https://github.com/Rathodsmita" target="_blank" rel="noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={14}/></a><a href="https://www.linkedin.com/in/smita-rathod/" target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={14}/></a><a href="mailto:rathodsmita330@gmail.com"><Mail size={18}/> rathodsmita330@gmail.com <ArrowUpRight size={14}/></a><a href="tel:+918265081423"><span className="phone-mark">↗</span> +91 82650 81423</a><p><MapPin size={15}/> Pune, Maharashtra, India</p></aside></div>
        </div>
      </div></section>
    </main>
    <footer className="site-footer"><a className="wordmark" href="#home">smita<span>.</span></a><span>Designed & developed with care.</span><a href="#home">BACK TO TOP ↑</a></footer>
  </div>;
}
export default App;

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
  { name: 'FinTrust Banking System', category: 'PROFESSIONAL PROJECT · BANKING', number: '01', description: 'Scalable banking microservices for customer onboarding and KYC, accounts, payments, fund transfers, transactions, statements, notifications and reporting. Includes event-driven services, JWT security and batch processing.', stack: ['Java', 'Spring Boot', 'Microservices', 'Kafka', 'Redis', 'PostgreSQL', 'AWS', 'Docker'], repo: '', demo: '', visual: 'crm', image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Financial planning and banking workspace' },
  { name: 'Health Insurance Policy & Claims', category: 'PROFESSIONAL PROJECT · INSURANCE', number: '02', description: 'An insurance platform with customer registration and profiles, dependent management, policy coverage and configurable premium calculation, plus secure claims processing and document handling.', stack: ['Java 17', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'Hibernate', 'AWS S3', 'React.js'], repo: '', demo: '', visual: 'hospital', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Healthcare professional using digital medical technology' },
  { name: 'CS-CRM', category: 'FULL-STACK APPLICATION', number: '03', description: 'A customer relationship management application for managing customer records, interaction history, authentication and role-based access.', stack: ['Java', 'Spring Boot', 'Hibernate', 'MySQL', 'React.js'], repo: '', demo: '', visual: 'crm', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Team collaborating around a business workspace' },
  { name: 'Hospital Administration System', category: 'MANAGEMENT SYSTEM', number: '04', description: 'A hospital management application covering patient records, appointments, billing, staff management and reports.', stack: ['Java', 'Spring Boot', 'JSP', 'Servlets', 'Hibernate', 'MySQL'], repo: '', demo: '', visual: 'hospital', image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Modern hospital interior' },
  { name: 'ShopKart E-commerce', category: 'WEB APPLICATION', number: '05', description: 'A responsive e-commerce website with product browsing and a streamlined shopping experience.', stack: ['HTML', 'CSS', 'JavaScript'], repo: 'https://github.com/Rathodsmita/ShopKart-EcommerceWebsite', demo: 'https://rathodsmita.github.io/ShopKart-EcommerceWebsite/', visual: 'shop', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Online shopping and digital payment experience' },
  { name: 'Food Menu & Cart Management', category: 'FULL-STACK APPLICATION', number: '06', description: 'A food ordering application with menu display, category browsing and cart management.', stack: ['Java', 'Spring Boot', 'React.js', 'MySQL'], repo: 'https://github.com/Rathodsmita/Food-Menu-Cart-Management', demo: '', visual: 'food', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Fresh meal bowl for food ordering application' }
];

const navItems = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact'];

function ProjectVisual({ project }) {
  return <div className={'project-visual visual-' + project.visual}>
    <img src={project.image} alt={project.imageAlt} loading="lazy"/>
    <div className="project-image-shade"/>
    <span className="project-image-label">{project.category.replace('PROFESSIONAL PROJECT · ', '')} / PROJECT VISUAL</span>
    <span className="project-image-corner"><ArrowUpRight size={18}/></span>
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
    const email = import.meta.env.VITE_CONTACT_EMAIL || 'rathodsmita330@gmail.com';
    const subject = encodeURIComponent(data.get('subject'));
    const body = encodeURIComponent('Name: ' + data.get('name') + '\nEmail: ' + data.get('email') + '\n\n' + data.get('message'));
    window.location.href = 'mailto:' + email + '?subject=' + subject + '&body=' + body;
    setFormMessage('Your email app is opening with your message.');
  }

  return <div className="portfolio">
    <header className="site-header">
      <a className="wordmark" href="#home" onClick={closeMenu}>Smita Rathod<span>.</span></a>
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
          <p className="hero-description">I'm Smita Rathod — a Java Full Stack Developer focused on building reliable applications with Java, Spring Boot, REST APIs and modern web technologies.</p>
          <div className="hero-buttons">
            <a className="button button-dark" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="text-link" href="#contact">Get in touch <ArrowRight size={16}/></a>
          </div>
          <div className="hero-bottomline"><span><MapPin size={14}/> Pune, Maharashtra</span><span className="line-grow"/><span>BE · Computer Science</span></div>
        </motion.div>
        <motion.div className="hero-art" initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}>
          <div className="hero-art-top"><span>DEVELOPER PROFILE</span><span>JAVA · FULL STACK</span></div>
          <div className="profile-stage">
            <div className="profile-orbit orbit-one"/><div className="profile-orbit orbit-two"/>
            <div className="profile-card">
              <div className="profile-card-top"><span className="profile-dot"/><span>smita.rathod@developer:~</span><span className="profile-live">AVAILABLE</span></div>
              <div className="profile-code"><p><i>01</i> <b>const</b> developer = {'{'}</p><p><i>02</i> &nbsp; name: <em>'Smita Rathod'</em>,</p><p><i>03</i> &nbsp; role: <em>'Java Developer'</em>,</p><p><i>04</i> &nbsp; stack: [</p><p><i>05</i> &nbsp;&nbsp; <em>'Java'</em>, <em>'Spring Boot'</em>,</p><p><i>06</i> &nbsp;&nbsp; <em>'MySQL'</em>, <em>'React'</em></p><p><i>07</i> &nbsp; ],</p><p><i>08</i> &nbsp; mindset: <em>'Always learning'</em></p><p><i>09</i> {'}'};</p></div>
              <div className="profile-card-foot"><span><b/> Building with purpose</span><span>INDIA / IN</span></div>
            </div>
            <div className="floating-chip chip-java"><Code2 size={15}/> JAVA / SPRING</div><div className="floating-chip chip-api"><Database size={15}/> REST APIs</div>
          </div>
          <div className="hero-art-bottom"><span>CURIOUS BY NATURE.</span><span>BUILT WITH INTENTION.</span></div>
          <div className="art-note"><Sparkles size={14}/> Always learning. Always building.</div>
        </motion.div>
        <a className="scroll-note" href="#about"><ArrowDown size={14}/> SCROLL TO DISCOVER</a>
      </section>

      <section className="intro-section page-grid" id="about">
        <div className="section-rail"><span>ABOUT</span></div>
        <div className="intro-content reveal"><p className="eyebrow">A LITTLE ABOUT ME</p><h2>Good software starts with <em>clear thinking.</em></h2></div>
        <div className="intro-copy reveal"><p>I’m a Computer Science and Engineering graduate with a strong interest in backend development. I enjoy understanding how applications work behind the scenes — from designing REST APIs to connecting data and building features that solve practical problems.</p><p>I have been working as a Java Backend Developer at Altimetrik since June 2025. Before that, I completed a six-month Software Developer internship at Mokszen Technology from January to June 2025.</p><div className="fact-row"><div><strong>Jun 2025</strong><span>Altimetrik · Present</span></div><div><strong>6 months</strong><span>Mokszen internship</span></div><div><strong>7.75</strong><span>B.E. CGPA</span></div></div></div>
      </section>

      <section className="skills-section" id="skills"><div className="page-grid section-inner">
        <div className="section-rail"><span>TOOLKIT</span></div>
        <div className="section-main"><div className="section-heading"><div><p className="eyebrow">TECHNICAL SKILLS</p><h2>Tools of the <em>trade.</em></h2></div><p className="section-aside">The technologies I work with across backend development, databases, APIs and frontend integration.</p></div>
          <div className="skill-grid">{skills.map(({title,icon:Icon,items})=><motion.article className="skill-card reveal" key={title} whileHover={reduceMotion ? undefined : { y: -7, scale: 1.015 }} transition={{ type: "spring", stiffness: 280, damping: 22 }}><div className="skill-card-head"><Icon size={19}/><span>0{skills.findIndex(s=>s.title===title)+1}</span></div><h3>{title}</h3><div className="skill-list">{items.map(item=><span key={item}>{item}</span>)}</div></motion.article>)}</div>
        </div>
      </div></section>

      <section className="projects-section page-grid" id="projects">
        <div className="section-rail"><span>SELECTED WORK</span></div>
        <div className="section-main"><div className="section-heading"><div><p className="eyebrow">PROJECTS</p><h2>Learning by <em>building.</em></h2></div><p className="section-aside">A selection of applications that reflect my hands-on development experience.</p></div>
          <div className="project-marquee" aria-label="Project specialties"><div className="project-marquee-track"><span>JAVA BACKEND</span><i>✳</i><span>SPRING BOOT</span><i>✳</i><span>REAL-WORLD PROJECTS</span><i>✳</i><span>REST API DESIGN</span><i>✳</i><span>FULL STACK DEVELOPMENT</span><i>✳</i><span>JAVA BACKEND</span><i>✳</i><span>SPRING BOOT</span><i>✳</i><span>REAL-WORLD PROJECTS</span><i>✳</i><span>REST API DESIGN</span><i>✳</i><span>FULL STACK DEVELOPMENT</span><i>✳</i></div></div>
          <div className="project-grid">{projects.map(project=><motion.article className="project-card reveal" key={project.number} whileHover={reduceMotion ? undefined : { y: -5 }} transition={{ type: "spring", stiffness: 260, damping: 24 }}>
            <ProjectVisual project={project}/>
            <div className="project-meta"><span>{project.category}</span></div>
            <h3>{project.name}</h3><p className="project-description">{project.description}</p>
            <div className="project-stack">{project.stack.map(tech=><span key={tech}>{tech}</span>)}</div>
            <div className="project-actions">{project.repo ? <a href={project.repo} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a> : <span className="link-pending">Repository link pending</span>}{project.demo ? <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={13}/></a> : <span className="link-pending">Demo link pending</span>}</div>
          </motion.article>)}</div>
        </div>
      </section>

      <section className="experience-section" id="experience"><div className="page-grid section-inner">
        <div className="section-rail"><span>EXPERIENCE</span></div>
        <div className="section-main"><p className="eyebrow">PROFESSIONAL EXPERIENCE</p><div className="experience-row reveal"><div className="experience-icon"><BriefcaseBusiness size={22}/></div><div className="experience-details"><h3>Java Backend Developer</h3><p className="experience-company">Altimetrik <span>·</span> Pune, India</p><p>Working on backend application development using Java and Spring Boot, with a focus on building and integrating REST APIs and data-driven features.</p><ul><li>Develop and maintain backend services using Java and Spring Boot.</li><li>Work with REST APIs, relational databases and application integration.</li><li>Collaborate on testing, debugging and improving application functionality.</li></ul></div><span className="experience-duration">JUN 2025 — PRESENT<br/>CURRENT ROLE</span></div>
          <div className="experience-row reveal"><div className="experience-icon"><BriefcaseBusiness size={22}/></div><div className="experience-details"><h3>Software Developer Intern</h3><p className="experience-company">Mokszen Technology <span>·</span> Pune, India</p><p>Completed a six-month software development internship, gaining practical experience in application development and working with Java-based technologies.</p><ul><li>Worked with Java, Spring Boot and SQL while developing and understanding application features.</li><li>Practised building and integrating REST APIs and connecting application layers.</li><li>Used development tools to test, debug and improve application functionality.</li></ul></div><span className="experience-duration">JAN 2025 — JUN 2025<br/>6 MONTHS · INTERNSHIP</span></div></div>
      </div></section>

      <section className="education-section page-grid" id="education">
        <div className="section-rail"><span>EDUCATION</span></div>
        <div className="section-main"><p className="eyebrow">ACADEMIC BACKGROUND</p><div className="education-list">
            <div className="education-card reveal"><div className="education-icon"><GraduationCap size={25}/></div><div><h3>Bachelor of Engineering</h3><p>Computer Science and Engineering</p><span>Prof. Ram Meghe Institute of Technology and Research · SGBAU · 2022–2025</span></div><div className="education-score"><strong>7.75</strong><span>CGPA</span></div></div>
            <div className="education-card reveal"><div className="education-icon"><GraduationCap size={25}/></div><div><h3>Diploma in Information Technology</h3><p>Government Polytechnic, Amravati · 2019–2022</p><span>Percentage: 82.16%</span></div><div className="education-score"><strong>82.16</strong><span>PERCENT</span></div></div>
          </div>
          <div className="certifications reveal"><p className="eyebrow">CERTIFICATIONS &amp; VIRTUAL INTERNSHIP</p><div><span>Oracle Java Foundations <small>· Oracle</small></span><span>Cloud Virtual Internship · 10 Weeks <small>· AICTE &amp; EduSkills · AWS Academy curriculum · Jul–Sep 2024</small></span></div></div>
        </div>
      </section>

      <section className="contact-section" id="contact"><div className="contact-inner page-grid">
        <div className="section-rail"><span>CONTACT</span></div>
        <div className="contact-main reveal"><p className="eyebrow">HAVE AN OPPORTUNITY?</p><h2>Let's make<br/><em>good things happen.</em></h2><p className="contact-intro">I'm a Java Full Stack Developer open to software development opportunities in Pune and beyond. If you think I could be a fit for your team, I'd be happy to connect.</p>
          <div className="contact-layout"><form className="contact-form" onSubmit={handleContact}><div className="form-row"><label>Your name<input name="name" required placeholder="Name"/></label><label>Your email<input name="email" type="email" required placeholder="you@example.com"/></label></div><label>Subject<input name="subject" required placeholder="What would you like to discuss?"/></label><label>Message<textarea name="message" rows="4" required placeholder="Write your message..."/></label><button className="button button-dark" type="submit">Prepare message <ArrowUpRight size={16}/></button>{formMessage && <p className="form-message" role="status">{formMessage}</p>}</form>
          <aside className="contact-aside"><a href="https://github.com/Rathodsmita" target="_blank" rel="noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={14}/></a><a href="https://www.linkedin.com/in/smita-rathod/" target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={14}/></a><a href="mailto:rathodsmita330@gmail.com"><Mail size={18}/> rathodsmita330@gmail.com <ArrowUpRight size={14}/></a><a href="tel:+918265081423"><span className="phone-mark">↗</span> +91 82650 81423</a><p><MapPin size={15}/> Pune, Maharashtra, India</p></aside></div>
        </div>
      </div></section>
    </main>
    <footer className="site-footer"><a className="wordmark" href="#home">Smita Rathod<span>.</span></a><span>Designed & developed with care.</span><a href="#home">BACK TO TOP ↑</a></footer>
  </div>;
}
export default App;

import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Phone, Menu, X, Download, Code2, BrainCircuit, Database, Server, Terminal, GraduationCap, BriefcaseBusiness, ExternalLink, Sparkles, ChevronRight } from 'lucide-react'

const links = {
  github: 'https://github.com/Mahesh-149',
  linkedin: 'https://www.linkedin.com/in/mahesh-vankudothu-149662246/',
  email: 'mailto:maheshvankudothu786@gmail.com',
  phone: 'tel:+919346242812',
}

const skills = [
  { icon: Code2, title: 'Languages', items: ['Java', 'Python', 'C', 'C++', 'JavaScript', 'HTML', 'CSS'] },
  { icon: Server, title: 'Backend & APIs', items: ['Spring Boot', 'Spring MVC', 'Spring Data JPA', 'Spring Security', 'JWT', 'Microservices', 'REST APIs'] },
  { icon: BrainCircuit, title: 'AI / Machine Learning', items: ['RAG', 'OpenAI API', 'LangChain', 'NLP', 'TensorFlow', 'PyTorch', 'Scikit-learn'] },
  { icon: Database, title: 'Data & Tools', items: ['MySQL', 'MongoDB', 'Pinecone', 'Docker', 'Docker Compose', 'Git', 'Postman', 'Pandas', 'NumPy'] },
  { icon: Terminal, title: 'Frontend', items: ['React', 'Node.js', 'Express.js'] },
]

const projects = [
  {
    number: '01', type: 'GENERATIVE AI · FULL STACK', title: 'BookVault', subtitle: 'RAG-powered knowledge assistant',
    description: 'A Retrieval-Augmented Generation application that answers questions using book content indexed in a vector database. Built a Spring Boot API for retrieval and LLM requests, with a React interface.',
    stack: ['Java', 'Spring Boot', 'React', 'OpenAI API', 'Pinecone', 'RAG'],
    icon: '⌘', tone: 'purple', link: links.github,
  },
  {
    number: '02', type: 'MACHINE LEARNING · NLP', title: 'Multimodal Stock Prediction', subtitle: 'Time-series forecasting with explainable AI',
    description: 'An end-to-end ML pipeline combining historical time-series data and financial news. Uses LSTM for temporal patterns, FinBERT for news sentiment, and SHAP to help explain model predictions.',
    stack: ['Python', 'LSTM', 'FinBERT', 'TensorFlow', 'PyTorch', 'SHAP'],
    icon: '↗', tone: 'cyan', link: links.github,
  },
  {
    number: '03', type: 'BACKEND · MICROSERVICES', title: 'Online Banking System', subtitle: 'Secure account and fund transfer platform',
    description: 'A microservices-based banking application covering accounts, beneficiaries, fund transfers and transaction history. Designed protected REST endpoints using JWT authentication and authorization.',
    stack: ['Java', 'Spring Boot', 'Spring Data JPA', 'JWT', 'Docker', 'MySQL'],
    icon: '▤', tone: 'orange', link: links.github,
  },
]

const certifications = [
  ['Agentic AI: Build Your First Agentic AI System', 'LinkedIn Learning', 'Nov 2026'],
  ['Microsoft Azure Fundamentals (AZ-900) Cert Prep', 'Microsoft Press · LinkedIn Learning', 'Nov 2026'],
  ['Backend Development Internship Certificate', 'Adjoint Technologies Pvt. Ltd.', '2025'],
  ['Frontend Development – HTML & CSS', 'Great Learning', '2023'],
]

function SectionHeading({ eyebrow, title, intro }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{intro && <p>{intro}</p>}</div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('Home')
  useEffect(() => {
    const sections = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact']
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id === 'home' ? 'Home' : entry.target.id[0].toUpperCase() + entry.target.id.slice(1)) }), { rootMargin: '-35% 0px -55% 0px' })
    sections.forEach(s => { const el = document.getElementById(s.toLowerCase()); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])
  const nav = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact']
  const closeMenu = () => setMenuOpen(false)

  return <>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar"><a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">M<span>.</span></span><span>MAHESH<span className="brand-muted"> / PORTFOLIO</span></span></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>{nav.map(item => <a key={item} className={active === item ? 'active' : ''} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}<a className="nav-resume" href="/Mahesh-Vankudothu-Resume.pdf" download>Resume <Download size={14}/></a></nav>
      <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section id="home" className="hero section-wrap">
        <div className="hero-copy reveal"><div className="availability"><span className="pulse-dot"/> OPEN TO ENTRY-LEVEL OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, I'M</p><h1>Mahesh<br/><span>Vankudothu<span className="period">.</span></span></h1>
          <div className="role-line"><span className="role-dash"/> Java Backend Developer <span className="role-plus">+</span> AI/ML Engineer</div>
          <p className="hero-description">I build secure backend systems and intelligent applications with Java, Spring Boot and Generative AI. Focused on turning complex problems into practical, reliable software.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button button-ghost" href="/Mahesh-Vankudothu-Resume.pdf" download><Download size={16}/> Download CV</a></div>
          <div className="social-row"><a href={links.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={12}/></a><a href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={12}/></a><a href={links.email}><Mail size={17}/> Email <ArrowUpRight size={12}/></a></div>
        </div>
        <div className="hero-visual reveal"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="hero-glow"/><div className="code-window"><div className="window-top"><div className="window-dots"><i/><i/><i/></div><span>mahesh.java</span><span className="window-lock">●</span></div><div className="code-content"><div><span className="ln">01</span><span className="code-purple">public class</span> <span className="code-blue">Engineer</span> {'{'}</div><div><span className="ln">02</span>  <span className="code-purple">private final</span> String role</div><div><span className="ln">03</span>    = <span className="code-green">"Java + AI"</span>;</div><div className="code-gap"><span className="ln">04</span></div><div><span className="ln">05</span>  <span className="code-purple">public void</span> <span className="code-yellow">build</span>() {'{'}</div><div><span className="ln">06</span>    solve(<span className="code-green">"real problems"</span>);</div><div><span className="ln">07</span>    learn(<span className="code-green">"every day"</span>);</div><div><span className="ln">08</span>  {'}'}</div><div><span className="ln">09</span>{'}'}<span className="cursor">▍</span></div></div><div className="window-status"><span><span className="status-dot"/> Ready to build</span><span>UTF-8 · Java</span></div></div><div className="float-card float-ai"><Sparkles size={16}/><span><b>Generative AI</b><small>RAG · LLM Applications</small></span></div><div className="float-card float-java"><Code2 size={17}/><span><b>Backend Engineering</b><small>Java · Spring Boot</small></span></div><div className="visual-caption">BUILDING WITH PURPOSE <span>✳</span> LEARNING ALWAYS</div></div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <div className="ticker"><div className="ticker-track">{['JAVA','SPRING BOOT','GENERATIVE AI','RAG','MICROSERVICES','PYTHON','NLP','PINECONE','JAVA','SPRING BOOT','GENERATIVE AI','RAG','MICROSERVICES','PYTHON','NLP','PINECONE'].map((x,i)=><span key={i}>{x}<i>✳</i></span>)}</div></div>

      <section id="about" className="section-wrap section-pad"><SectionHeading eyebrow="01 / ABOUT ME" title={<>A little about <span className="gradient-text">what I do.</span></>} intro="Curiosity drives me. Engineering gives that curiosity a direction."/>
        <div className="about-grid"><div className="about-main"><p className="about-lead">I'm an aspiring <strong>AI/ML Engineer</strong> with a strong foundation in <strong>Java backend development</strong>, passionate about building software that is useful, scalable and thoughtfully engineered.</p><p>My work sits at the intersection of backend engineering and applied AI. I've built REST-based applications with Spring Boot, explored Retrieval-Augmented Generation with vector databases, and developed machine learning workflows using NLP and deep learning.</p><p>I'm a 2026 Computer Science graduate from RGUKT Basar, eager to contribute, collaborate and keep growing as an engineer.</p><a className="text-link" href={links.linkedin} target="_blank" rel="noreferrer">Let's connect <ArrowUpRight size={15}/></a></div>
          <div className="about-stats"><div className="stat-card"><span className="stat-number">2026</span><span className="stat-label">B.Tech CSE Graduate</span></div><div className="stat-card"><span className="stat-number">8.0<span className="stat-unit">/10</span></span><span className="stat-label">Graduation CGPA</span></div><div className="stat-card stat-wide"><span className="stat-icon"><Sparkles size={19}/></span><div><b>Always learning</b><span className="stat-label">Exploring Agentic AI, LLM applications and backend architecture.</span></div></div></div>
        </div>
      </section>

      <section id="skills" className="section-wrap section-pad"><SectionHeading eyebrow="02 / TOOLKIT" title={<>Tools of the <span className="gradient-text">trade.</span></>} intro="Technologies I use to design, build and experiment."/><div className="skills-grid">{skills.map(({icon:Icon,title,items},i)=><article className="skill-card" key={title}><div className="skill-card-top"><span className="skill-icon"><Icon size={19}/></span><span className="skill-index">0{i+1}</span></div><h3>{title}</h3><div className="skill-tags">{items.map(item=><span key={item}>{item}</span>)}</div></article>)}</div></section>

      <section id="projects" className="section-wrap section-pad projects-section"><SectionHeading eyebrow="03 / SELECTED WORK" title={<>Things I've <span className="gradient-text">built.</span></>} intro="A selection of projects where I put ideas into practice."/><div className="project-list">{projects.map(project=><article className={`project-card ${project.tone}`} key={project.number}><div className="project-number">{project.number}</div><div className="project-symbol">{project.icon}</div><div className="project-content"><span className="project-type">{project.type}</span><h3>{project.title}</h3><h4>{project.subtitle}</h4><p>{project.description}</p><div className="project-tags">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div><a className="project-link" href={project.link} target="_blank" rel="noreferrer">View on GitHub <ArrowUpRight size={15}/></a></div><div className="project-arrow"><ArrowUpRight size={22}/></div></article>)}</div><p className="project-note">Project links currently point to my GitHub profile. Replace each with its individual repository URL when available.</p></section>

      <section id="experience" className="section-wrap section-pad"><SectionHeading eyebrow="04 / JOURNEY" title={<>The path so <span className="gradient-text">far.</span></>} intro="Learning through education, hands-on work and experimentation."/><div className="journey-grid"><div className="journey-column"><div className="journey-title"><BriefcaseBusiness size={18}/> EXPERIENCE</div><div className="timeline-item"><span className="timeline-dot"/><div className="timeline-meta">2025 <span>INTERNSHIP</span></div><h3>Backend Development Intern</h3><h4>Adjoint Technologies Pvt. Ltd.</h4><p>Gained practical experience in server-side development, RESTful API design and structured data handling. Worked with JSON and database-backed data pipelines, developing an understanding of data formats and preprocessing.</p></div></div><div className="journey-column"><div className="journey-title"><GraduationCap size={19}/> EDUCATION</div><div className="timeline-item"><span className="timeline-dot"/><div className="timeline-meta">2022 — 2026 <span>B.TECH</span></div><h3>B.Tech — Computer Science Engineering</h3><h4>RGUKT (IIIT) Basar <span className="cgpa">CGPA 8.0</span></h4><p>Coursework: Machine Learning, Deep Learning, NLP, DBMS and Algorithms.</p></div><div className="timeline-item"><span className="timeline-dot"/><div className="timeline-meta">2020 — 2022 <span>INTERMEDIATE</span></div><h3>MPC</h3><h4>RGUKT (IIIT) Basar <span className="cgpa">CGPA 8.4</span></h4></div><div className="timeline-item"><span className="timeline-dot"/><div className="timeline-meta">2020 <span>SSC</span></div><h3>Secondary School</h3><h4>T.S.M.S. Anajipuram <span className="cgpa">CGPA 10.0</span></h4></div></div></div></section>

      <section className="section-wrap section-pad cert-section"><SectionHeading eyebrow="05 / CERTIFICATIONS" title={<>Learning never <span className="gradient-text">stops.</span></>}/><div className="cert-list">{certifications.map(([name,issuer,date],i)=><div className="cert-row" key={name}><span className="cert-count">0{i+1}</span><div className="cert-name"><b>{name}</b><span>{issuer}</span></div><span className="cert-date">{date}</span><ChevronRight size={17}/></div>)}</div></section>

      <section id="contact" className="section-wrap contact-section"><div className="contact-orb"/><span className="eyebrow">06 / GET IN TOUCH</span><h2>Have a good idea?<br/><span className="gradient-text">Let's build it.</span></h2><p>I'm currently open to entry-level opportunities in Java backend development and AI/ML engineering. If you think I could be a fit for your team, I'd love to hear from you.</p><a className="button button-primary contact-button" href={links.email}>Say hello <ArrowUpRight size={17}/></a><div className="contact-details"><a href={links.email}><Mail size={17}/> maheshvankudothu786@gmail.com</a><a href={links.phone}><Phone size={17}/> +91 93462 42812</a></div></section>
    </main>

    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">M<span>.</span></span><span>MAHESH<span className="brand-muted"> / PORTFOLIO</span></span></a><span>Designed & built with curiosity. © {new Date().getFullYear()} Mahesh Vankudothu.</span><div className="footer-social"><a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href={links.email} aria-label="Email"><Mail size={17}/></a></div></footer>
  </>
}

export default App

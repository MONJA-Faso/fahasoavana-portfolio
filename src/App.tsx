import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Menu, Moon, Sun, X, Bot, ShieldCheck, Code2, Phone, MessageCircle } from 'lucide-react';
import { identity, highlights, services, experiences, projects, skills, education, certifications } from './data/content';
import Contact from './components/Contact';
import { track } from './utils/analytics';

const nav = [
  ['services', 'Expertise'],
  ['experience', 'Expérience'],
  ['projets', 'Projets'],
  ['competences', 'Compétences'],
  ['contact', 'Contact'],
] as const;

const serviceIcons = { ia: Bot, ops: ShieldCheck, dev: Code2 } as const;

function Flag() {
  return <span className="flag" aria-hidden="true"><i /><i /><i /></span>;
}

function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.dataset.theme === 'dark'); }, []);
  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    try { localStorage.setItem('theme', next ? 'dark' : 'light'); } catch { /* sans stockage, le thème reste valable pour la visite */ }
  }
  return <button className="icon-btn" type="button" onClick={toggle} aria-label={dark ? 'Passer au thème clair' : 'Passer au thème sombre'}>
    {dark ? <Sun size={18} /> : <Moon size={18} />}
  </button>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return <>
    <a className="skip-link" href="#contenu">Aller au contenu</a>
    <header className="header">
      <div className="wrap header-inner">
        <a className="brand" href="#top" onClick={() => setMenuOpen(false)}><Flag /> Fahasoavana MONJA</a>
        <nav id="menu" className={menuOpen ? 'nav open' : 'nav'} aria-label="Navigation principale">
          {nav.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <a className="btn btn-small" href={identity.cv} download onClick={() => track('download_cv', 'header')}>CV <Download size={15} /></a>
          <ThemeToggle />
          <button className="icon-btn menu-btn" type="button" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menuOpen} aria-controls="menu" onClick={() => setMenuOpen(v => !v)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>

    <main id="contenu">
      <section id="top" className="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <p className="status"><span className="dot" />{identity.availability}</p>
            <h1>{identity.name}<span className="h1-sub">{identity.title}</span></h1>
            <p className="lead">{identity.intro}</p>
            <div className="actions">
              <a className="btn btn-primary" href="#contact" onClick={() => track('cta_contact', 'hero')}>Me contacter <ArrowUpRight size={18} /></a>
              <a className="btn" href={identity.cv} download onClick={() => track('download_cv', 'hero')}>Télécharger mon CV <Download size={17} /></a>
            </div>
            <ul className="hero-links">
              <li><MapPin size={15} /> {identity.location} ({identity.timezone})</li>
              <li><a href={identity.linkedin} target="_blank" rel="noopener" onClick={() => track('click_linkedin', 'hero')}><Linkedin size={15} /> LinkedIn</a></li>
              <li><a href={identity.github} target="_blank" rel="noopener" onClick={() => track('click_github', 'hero')}><Github size={15} /> GitHub</a></li>
            </ul>
          </div>
          <figure className="portrait">
            <img src={identity.photo} alt="Portrait de Fahasoavana MONJA, ingénieur IA à Madagascar" width={600} height={800} />
          </figure>
        </div>
        <div className="wrap">
          <ul className="highlights">
            {highlights.map(h => <li key={h.value}><strong>{h.value}</strong><span>{h.label}</span></li>)}
          </ul>
        </div>
      </section>

      <section id="services" className="section">
        <div className="wrap">
          <header className="section-head">
            <p className="kicker">Expertise</p>
            <h2>Ce que je fais</h2>
            <p>Trois domaines qui se complètent : construire des solutions d'IA utiles, les déployer proprement et les intégrer aux outils de l'entreprise.</p>
          </header>
          <div className="cards-3">
            {services.map(s => {
              const Icon = serviceIcons[s.key as keyof typeof serviceIcons];
              return <article className="card service" key={s.key}>
                <Icon size={26} aria-hidden="true" />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul className="tags">{s.tools.map(t => <li key={t}>{t}</li>)}</ul>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section id="experience" className="section section-alt">
        <div className="wrap">
          <header className="section-head">
            <p className="kicker">Parcours</p>
            <h2>Expérience professionnelle</h2>
          </header>
          <ol className="timeline">
            {experiences.map(e => <li className="job" key={e.company + e.period}>
              <div className="job-meta">
                <span className="job-period">{e.period}</span>
                <span className="job-place">{e.location}</span>
              </div>
              <div className="job-body">
                <h3>{e.role}</h3>
                <p className="job-company">{e.company}</p>
                <ul className="job-points">{e.points.map(p => <li key={p}>{p}</li>)}</ul>
                <ul className="tags">{e.tags.map(t => <li key={t}>{t}</li>)}</ul>
              </div>
            </li>)}
          </ol>
        </div>
      </section>

      <section id="projets" className="section">
        <div className="wrap">
          <header className="section-head section-head-row">
            <div>
              <p className="kicker">Réalisations</p>
              <h2>Projets</h2>
            </div>
            <a className="text-link" href={identity.github + '?tab=repositories'} target="_blank" rel="noopener" onClick={() => track('click_github', 'projects')}>Tous mes dépôts GitHub <ArrowUpRight size={16} /></a>
          </header>
          <div className="cards-2">
            {projects.map(p => <article className="card project" key={p.title}>
              {p.image
                ? <div className="project-img"><img src={p.image} alt={p.imageAlt} width={1280} height={720} loading="lazy" decoding="async" /></div>
                : <div className="project-img project-placeholder" aria-hidden="true"><ol className="flow">{p.flow?.map((s, i) => <li key={s}><b>{i + 1}</b>{s}</li>)}</ol></div>}
              <div className="project-body">
                <p className="project-cat">{p.category}{p.status && <span className="badge">{p.status}</span>}</p>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <ul className="tags">{p.tags.map(t => <li key={t}>{t}</li>)}</ul>
                {(p.code || p.demo) && <div className="project-links">
                  {p.code && <a href={p.code} target="_blank" rel="noopener" onClick={() => track('click_project_code', p.title)}>Voir le code <ArrowUpRight size={15} /></a>}
                  {p.demo && <a href={p.demo} target="_blank" rel="noopener" onClick={() => track('click_project_demo', p.title)}>Voir la démo <ArrowUpRight size={15} /></a>}
                </div>}
              </div>
            </article>)}
          </div>
        </div>
      </section>

      <section id="competences" className="section section-alt">
        <div className="wrap">
          <header className="section-head">
            <p className="kicker">Compétences</p>
            <h2>Outils et technologies</h2>
          </header>
          <dl className="skills">
            {skills.map(s => <div className="skill-row" key={s.group}>
              <dt>{s.group}</dt>
              <dd><ul className="tags">{s.items.map(i => <li key={i}>{i}</li>)}</ul></dd>
            </div>)}
          </dl>
          <div className="cards-2 edu">
            <div className="card">
              <h3>Formation</h3>
              {education.map(e => <div className="edu-item" key={e.degree}>
                <p className="job-period">{e.period}</p>
                <p className="edu-degree">{e.degree}</p>
                <p className="muted">{e.school}</p>
              </div>)}
            </div>
            <div className="card">
              <h3>Certifications et langues</h3>
              <ul className="plain-list">{certifications.map(c => <li key={c}>{c}</li>)}</ul>
              <p className="muted langs">Malgache (langue maternelle), français (courant, DELF B2), anglais (intermédiaire)</p>
            </div>
          </div>
        </div>
      </section>

      <Contact />
    </main>

    <footer className="footer">
      <div className="wrap footer-inner">
        <p><strong>{identity.name}</strong>, {identity.title.toLowerCase()} à {identity.location}.</p>
        <ul className="footer-links">
          <li><a href={'mailto:' + identity.email} aria-label="Email" onClick={() => track('click_email', 'footer')}><Mail size={18} /></a></li>
          <li><a href={identity.phoneHref} aria-label="Téléphone" onClick={() => track('click_phone', 'footer')}><Phone size={18} /></a></li>
          <li><a href={identity.whatsapp} aria-label="WhatsApp" target="_blank" rel="noopener" onClick={() => track('click_whatsapp', 'footer')}><MessageCircle size={18} /></a></li>
          <li><a href={identity.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener" onClick={() => track('click_linkedin', 'footer')}><Linkedin size={18} /></a></li>
          <li><a href={identity.github} aria-label="GitHub" target="_blank" rel="noopener" onClick={() => track('click_github', 'footer')}><Github size={18} /></a></li>
        </ul>
      </div>
    </footer>
  </>;
}

import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import foto from './foto.jpg';
import './style.css';

const ROLES = [
  'Soporte de TI Nivel 1',
  'Desarrollador de aplicaciones',
  'Especialista en redes e internet',
  'Creador de apps con Firebase y AWS',
];

const JOBS = [
  {
    id: 'lapi',
    empresa: 'Grupo Lapi',
    puesto: 'Soporte de TI Nivel 1',
    cuando: 'Actualidad',
    puntos: [
      'Atención y seguimiento de tickets de soporte a usuarios (Invgate).',
      'Preparación de equipos de cómputo: software, permisos, impresoras, red y datos del usuario antes de su asignación.',
      'Desarrollé Checklist de Soporte, la app en la nube que usa el equipo para registrar, recibir y entregar equipos de renta entre teléfonos, con roles de administrador y analista.',
    ],
  },
  {
    id: 'totalplay',
    empresa: 'Totalplay',
    puesto: 'Asesor de Soporte Técnico',
    cuando: 'Desde 2014',
    puntos: [
      'Soporte telefónico en televisión, telefonía e internet: análisis y solución de fallas en línea.',
      'Registro y tipificación de cada interacción (Salesforce) y seguimiento de folios sin solución.',
      'Apoyo en piso a asesores: solución en línea o escalación, control de tiempos de llamada (CMS/Avaya) y atención a clientes que piden supervisión.',
      'Gestión de fallas del día y validación remota de ONT: potencia, dispositivos conectados, perfil, velocidad, línea telefónica, DHCP y afectaciones de zona.',
    ],
  },
  {
    id: 'unisys',
    empresa: 'Unisys / Axa-Tech',
    puesto: 'Soporte Técnico en sitio',
    cuando: '2012 – 2014',
    puntos: [
      'Soporte a usuarios de call center: mantenimiento correctivo de PC, programas y red.',
      'Alta y baja de equipos en Active Directory y niveles de acceso.',
      'Mantenimiento preventivo, garantías, clonación de equipos (Clonezilla, Ghost) y respaldos autorizados.',
      'Escalación de tickets (HP Service Manager, Remedy) y atención directa a directores.',
    ],
  },
];

const PROJECTS = [
  {
    nombre: 'Checklist de Soporte',
    desc: 'App en la nube para preparar, recibir y entregar equipos, con login, roles y sincronización entre teléfonos. La usa mi equipo a diario.',
    tags: ['JavaScript', 'Firebase', 'Capacitor', 'Electron'],
    link: 'https://github.com/gcruzhz/checklist-soporte-cloud',
    cta: 'Ver en GitHub',
    emoji: '🧪',
  },
  {
    nombre: 'Aprende Amplify y Firebase',
    desc: 'App de aprendizaje con login y avance en la nube, en AWS Amplify con base de datos. 3 rutas, 20 lecciones con ejercicios.',
    tags: ['React', 'AWS Amplify', 'PostgreSQL'],
    link: 'https://aprende-amplify-firebase.amplify.app',
    cta: 'Abrir la app',
    emoji: '☁️',
  },
  {
    nombre: 'Bloc de Notas',
    desc: 'Editor estilo Kate: pestañas, sintaxis para 11 lenguajes, buscar y reemplazar. Web y Android, en AWS Amplify.',
    tags: ['JavaScript', 'Android', 'Amplify'],
    link: 'https://bloc-de-notas.amplify.app',
    cta: 'Abrir la app',
    emoji: '📝',
  },
  {
    nombre: 'Control de Gastos de Viaje',
    desc: 'Presupuesto y gastos día a día, fotos de tickets, facturación y reportes, con login y nube en Firebase.',
    tags: ['Firebase', 'Android', 'Reportes'],
    link: 'https://github.com/gcruzhz/control-gastos-viaje',
    cta: 'Ver en GitHub',
    emoji: '🧳',
  },
  {
    nombre: 'Apps de aprendizaje',
    desc: 'Herramientas de desarrollador, programación, piano con micrófono y guía de apps para Linux, estilo Duolingo con XP.',
    tags: ['XP', 'Lecciones', 'Linux'],
    link: 'https://github.com/gcruzhz',
    cta: 'Ver en GitHub',
    emoji: '🎓',
  },
];

const SKILLS = [
  { nombre: 'Soporte a usuarios', cat: 'Soporte', nivel: 95 },
  { nombre: 'Redes e internet', cat: 'Soporte', nivel: 92 },
  { nombre: 'Routers, switches y ONT', cat: 'Soporte', nivel: 90 },
  { nombre: 'Active Directory', cat: 'Soporte', nivel: 80 },
  { nombre: 'Windows', cat: 'Sistemas', nivel: 92 },
  { nombre: 'Linux / openSUSE', cat: 'Sistemas', nivel: 88 },
  { nombre: 'macOS', cat: 'Sistemas', nivel: 75 },
  { nombre: 'JavaScript y React', cat: 'Desarrollo', nivel: 85 },
  { nombre: 'Firebase', cat: 'Desarrollo', nivel: 86 },
  { nombre: 'AWS Amplify', cat: 'Desarrollo', nivel: 78 },
  { nombre: 'Android / Capacitor', cat: 'Desarrollo', nivel: 82 },
  { nombre: 'Electron', cat: 'Desarrollo', nivel: 80 },
  { nombre: 'Git y GitHub', cat: 'Desarrollo', nivel: 84 },
  { nombre: 'SQL (MySQL / MariaDB)', cat: 'Desarrollo', nivel: 70 },
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Typewriter() {
  const [text, setText] = useState('');
  useEffect(() => {
    let role = 0, i = 0, deleting = false, timer;
    const tick = () => {
      const word = ROLES[role];
      if (!deleting) {
        i++;
        setText(word.slice(0, i));
        if (i === word.length) { deleting = true; timer = setTimeout(tick, 1700); return; }
        timer = setTimeout(tick, 55);
      } else {
        i--;
        setText(word.slice(0, i));
        if (i === 0) { deleting = false; role = (role + 1) % ROLES.length; }
        timer = setTimeout(tick, 28);
      }
    };
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, []);
  return <span className="typewriter">{text}<span className="cursor">|</span></span>;
}

function Counter({ to, suffix }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (t) => {
        const p = Math.min((t - start) / 1400, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('inicio');
  useEffect(() => {
    const onScroll = () => {
      const ids = ['inicio', 'sobre-mi', 'experiencia', 'proyectos', 'habilidades', 'educacion'];
      let current = 'inicio';
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      });
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [
    ['inicio', 'Inicio'], ['sobre-mi', 'Sobre mí'], ['experiencia', 'Experiencia'],
    ['proyectos', 'Proyectos'], ['habilidades', 'Habilidades'], ['educacion', 'Educación'],
  ];
  return (
    <nav className="nav">
      <a className="brand" href="#inicio">Gerardo <span>Cruz</span></a>
      <button className="burger" onClick={() => setOpen(!open)} aria-label="Abrir menú">{open ? '✕' : '☰'}</button>
      <div className={'links' + (open ? ' open' : '')}>
        {links.map(([id, label]) => (
          <a key={id} href={'#' + id} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <button className="btn small" onClick={() => window.print()}>Imprimir CV</button>
      </div>
    </nav>
  );
}

function TiltCard({ children }) {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
  };
  const leave = () => { ref.current.style.transform = ''; };
  return <div className="proyecto" ref={ref} onMouseMove={move} onMouseLeave={leave}>{children}</div>;
}

function App() {
  useReveal();
  const [job, setJob] = useState('lapi');
  const [cat, setCat] = useState('Todas');
  const [dark, setDark] = useState(false);
  const cats = ['Todas', 'Soporte', 'Sistemas', 'Desarrollo'];
  const shown = SKILLS.filter((s) => cat === 'Todas' || s.cat === cat);
  const current = JOBS.find((j) => j.id === job);

  return (
    <div className={dark ? 'page dark' : 'page'}>
      <Nav />
      <header id="inicio" className="hero">
        <div className="blob b1" /><div className="blob b2" /><div className="blob b3" />
        <div className="hero-inner">
          <img className="foto" src={foto} alt="Foto de Gerardo Cruz Hernandez" />
          <h1 className="fade-up">Gerardo Cruz Hernandez</h1>
          <p className="rol fade-up d1"><Typewriter /></p>
          <p className="meta fade-up d2">Ciudad de México ·{' '}
            <a href="mailto:gerardo.cruzhz@linux.com">gerardo.cruzhz@linux.com</a> ·{' '}
            <a href="https://github.com/gcruzhz">github.com/gcruzhz</a>
          </p>
          <div className="hero-btns fade-up d3">
            <a className="btn" href="#proyectos">Ver mis proyectos</a>
            <button className="btn ghost" onClick={() => window.print()}>Descargar / imprimir CV</button>
            <button className="btn ghost" onClick={() => setDark(!dark)}>{dark ? '☀️ Modo claro' : '🌙 Modo oscuro'}</button>
          </div>
          <div className="stats fade-up d3">
            <div><strong><Counter to={10} suffix="+" /></strong><span>años de soporte</span></div>
            <div><strong><Counter to={8} suffix="+" /></strong><span>apps construidas</span></div>
            <div><strong><Counter to={3} suffix="" /></strong><span>plataformas: web, Android y escritorio</span></div>
          </div>
        </div>
        <a className="scroll-hint" href="#sobre-mi" aria-label="Bajar">⌄</a>
      </header>

      <main className="wrap">
        <section id="sobre-mi" className="reveal">
          <h2>Sobre mí</h2>
          <p>Profesional de soporte técnico con más de 10 años atendiendo usuarios, diagnosticando
          fallas de red, equipos y servicios, y dando seguimiento a tickets hasta su solución.
          En los últimos años sumé el desarrollo de aplicaciones: construyo herramientas web y
          Android que hoy usa mi equipo de trabajo, con login, datos en la nube y publicación
          en AWS Amplify y Firebase.</p>
        </section>

        <section id="experiencia" className="reveal">
          <h2>Experiencia</h2>
          <div className="tabs">
            {JOBS.map((j) => (
              <button key={j.id} className={job === j.id ? 'tab active' : 'tab'} onClick={() => setJob(j.id)}>
                {j.empresa}
              </button>
            ))}
          </div>
          <div className="job-panel" key={current.id}>
            <h3>{current.puesto} — {current.empresa}</h3>
            <p className="cuando">{current.cuando}</p>
            <ul>{current.puntos.map((p, i) => <li key={i} style={{ animationDelay: `${i * 90}ms` }}>{p}</li>)}</ul>
          </div>
        </section>

        <section id="proyectos" className="reveal">
          <h2>Proyectos</h2>
          <div className="proyectos">
            {PROJECTS.map((p) => (
              <TiltCard key={p.nombre}>
                <div className="emoji">{p.emoji}</div>
                <h3>{p.nombre}</h3>
                <p>{p.desc}</p>
                <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <a href={p.link}>{p.cta} →</a>
              </TiltCard>
            ))}
          </div>
        </section>

        <section id="habilidades" className="reveal">
          <h2>Habilidades</h2>
          <div className="tabs">
            {cats.map((c) => (
              <button key={c} className={cat === c ? 'tab active' : 'tab'} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
          <div className="skills">
            {shown.map((s, i) => (
              <div className="skill" key={s.nombre} style={{ animationDelay: `${i * 60}ms` }}>
                <div className="skill-head"><span>{s.nombre}</span><span>{s.nivel}%</span></div>
                <div className="bar"><div className="fill" style={{ width: s.nivel + '%' }} /></div>
              </div>
            ))}
          </div>
          <p className="extra">Inglés 60% · Office 365 y LibreOffice. Paciente, con capacidad de
          resolución de problemas, trabajo bajo presión y en equipo, toma de decisiones y
          sentido de responsabilidad.</p>
        </section>

        <section id="educacion" className="reveal">
          <h2>Educación</h2>
          <h3>Licenciatura en Informática — UNAM</h3>
          <p className="cuando">2012 – 2014 · hasta 5.º semestre</p>
          <p>Facultad de Contaduría, Administración e Informática.</p>
        </section>
      </main>

      <footer>
        <p>Gerardo Cruz Hernandez · <a href="mailto:gerardo.cruzhz@linux.com">gerardo.cruzhz@linux.com</a> ·{' '}
        <a href="https://github.com/gcruzhz">github.com/gcruzhz</a></p>
        <p>Hecha con React y publicada en AWS Amplify.</p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);

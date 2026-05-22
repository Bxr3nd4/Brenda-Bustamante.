import { useState } from 'react'

/* ============================================================
   NAVBAR
   ============================================================ */
function Navbar() {
  const links = ["SERVICES", "WORK"]; // pricing and faqs to integrate later
  return (
    <header className="sticky top-0 z-50 blur-nav border-b hairline">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#top" className="font-display font-bold text-xl tracking-tight" style={{ color: 'var(--text)' }}>
          BBS<span style={{ color: 'var(--accent)' }}>.</span>
        </a>
        <ul className="hidden md:flex items-center gap-8 font-mono text-[11px] tracking-[0.2em] text-neutral-300">
          {links.map(l => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} className="hover:text-white transition">{l}</a>
            </li>
          ))}
        </ul>
        <a href="mailto:brendaxbuso@gmail.com" className="font-mono text-[11px] tracking-[0.2em] hover:bg-pink-500 transition text-white px-4 py-2 rounded-md" style={{ background: 'var(--accent)' }}>
          CONTACT
        </a>
      </nav>
    </header>
  );
}

/* ============================================================
   CHARACTER — user photo
   ============================================================ */
function Character() {
  return (
    <img
      src={`${import.meta.env.BASE_URL}brenda.png`}
      alt="Brenda Bustamante"
      className="float w-[320px] md:w-[380px] lg:w-[420px] h-auto select-none pointer-events-none -mb-2"
      style={{ filter: 'drop-shadow(0 25px 25px rgba(0,0,0,0.45))' }}
      draggable="false"
    />
  );
}

/* ============================================================
   EDITOR CODE
   ============================================================ */
function EditorCode() {
  const K = ({ children }) => <span className="code-tk-key">{children}</span>;
  const F = ({ children }) => <span className="code-tk-fn">{children}</span>;
  const P = ({ children }) => <span className="code-tk-prop">{children}</span>;
  const Str = ({ children }) => <span className="code-tk-str">"{children}"</span>;
  const N = ({ children }) => <span className="code-tk-num">{children}</span>;
  const C = ({ children }) => <span className="code-tk-com">{children}</span>;

  const lines = [
    <C>{"// brenda.tsx"}</C>,
    <><K>const</K> <F>Brenda</F> <K>=</K> () <K>{"=>"}</K> {"{"}</>,
    <>{"  "}<K>return</K> {"("}</>,
    <>{"    "}<K>{"<"}</K><F>Dev</F></>,
    <>{"      "}<P>role</P><K>=</K><Str>frontend</Str></>,
    <>{"      "}<P>stack</P><K>=</K>{"{["}<Str>React</Str>, <Str>TypeScript</Str>,</>,
    <>{"        "}<Str>JavaScript</Str>, <Str>HTML5</Str>,</>,
    <>{"        "}<Str>CSS3</Str>, <Str>REST APIs</Str>, <Str>Git</Str>{"]}"}</>,
    <>{"      "}<P>systems</P><K>=</K>{"{["}<Str>CRM</Str>, <Str>Inventario</Str>,</>,
    <>{"        "}<Str>Reportes</Str>, <Str>Tickets</Str>{"]}"}</>,
    <>{"      "}<P>extra</P><K>=</K>{"{["}<Str>Unity</Str>, <Str>GameDev</Str>,</>,
    <>{"        "}<Str>Blockchain</Str>{"]}"}</>,
    <>{"      "}<P>since</P><K>=</K>{"{"}<N>2023</N>{"}"}</>,
    <>{"      "}<P>english</P><K>=</K><Str>B2 ✓</Str></>,
    <>{"      "}<P>music</P><K>=</K>{"{"}<N>∞</N>{"}"}</>,
    <>{"    "}<K>/{">"}</K></>,
    <>{"  )"}</>,
    <>{"}"}</>,
    <C>{"// shipping..."}</C>,
  ];

  return (
    <div className="font-mono text-[10.5px] md:text-[11px] leading-[1.55] py-3 pl-2 pr-3">
      {lines.map((content, i) => (
        <div key={i} className="code-line">
          <span className="code-gutter">{i + 1}</span>
          <span className="code-tk-var whitespace-nowrap">{content}</span>
        </div>
      ))}
    </div>
  );
}

/* ============================================================
   HERO with marquee + editor frame
   ============================================================ */
function Hero() {
  const word = "BRENDA BUSTAMANTE ✦ ";
  return (
    <section id="top" className="relative pt-20 pb-28 overflow-hidden">
      {/* marquee bg */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 marquee select-none pointer-events-none">
        <div className="marquee-track font-display font-extrabold tracking-tight text-[14vw] leading-none whitespace-nowrap" style={{ color: 'rgba(38,38,38,0.4)' }}>
          {Array.from({ length: 8 }).map((_, i) => <span key={i}>{word}</span>)}
        </div>
        <div className="marquee-track font-display font-extrabold tracking-tight text-[14vw] leading-none whitespace-nowrap" style={{ color: 'rgba(38,38,38,0.4)' }} aria-hidden="true">
          {Array.from({ length: 8 }).map((_, i) => <span key={i}>{word}</span>)}
        </div>
      </div>

      {/* content */}
      <div className="relative max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
        {/* availability badge */}
        <div className="fadeUp inline-flex items-center gap-2 border hairline rounded-full px-3 py-1 mb-8 font-mono text-[10px] tracking-[0.2em] text-neutral-400" style={{ animationDelay: '.05s' }}>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          AVAILABLE FOR PROJECTS · 2026
        </div>

        {/* editor frame */}
        <div className="fadeUp relative w-full max-w-[820px] rounded-2xl border hairline shadow-2xl overflow-hidden" style={{ animationDelay: '.15s', background: 'var(--card)' }}>
          {/* title bar */}
          <div className="flex items-center gap-2 px-4 py-2.5 border-b hairline bg-black/40">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]"></span>
            <span className="w-3 h-3 rounded-full bg-[#febc2e]"></span>
            <span className="w-3 h-3 rounded-full bg-[#28c840]"></span>
            <div className="flex-1 flex justify-center">
              <div className="font-mono text-[10px] text-neutral-500 tracking-widest">brenda-bustamante / portfolio</div>
            </div>
            <div className="font-mono text-[10px] text-neutral-600">●</div>
          </div>

          {/* tab strip */}
          <div className="flex border-b hairline bg-black/30 font-mono text-[10px] tracking-widest">
            <div className="editor-tab active flex items-center gap-2 px-4 py-2 text-neutral-200" style={{ background: 'var(--card)' }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }}></span>
              brenda.tsx
            </div>
            <div className="editor-tab flex items-center gap-2 px-4 py-2 text-neutral-500">
              about.md
            </div>
            <div className="editor-tab flex items-center gap-2 px-4 py-2 text-neutral-500">
              stack.json
            </div>
          </div>

          {/* body: code (left) + preview (right) */}
          <div className="relative grid grid-cols-1 md:grid-cols-[1.15fr_1fr] min-h-[440px]">
            {/* code pane */}
            <div className="relative border-b md:border-b-0 md:border-r hairline overflow-hidden" style={{ background: '#0a0a0a' }}>
              <EditorCode />
            </div>

            {/* preview pane */}
            <div className="relative grid-bg flex items-end justify-center overflow-hidden">
              <div className="absolute top-3 left-3 font-mono text-[9px] tracking-widest text-neutral-600">PREVIEW</div>
              <Character />
            </div>
          </div>

          {/* status bar */}
          <div className="flex items-center justify-between gap-3 px-4 py-1.5 border-t hairline font-mono text-[9px] tracking-widest text-neutral-400" style={{ background: '#161618' }}>
            <div className="flex items-center gap-4">
              <span>● main</span>
              <span className="opacity-80">TSX</span>
              <span className="opacity-80">UTF-8</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 opacity-90 truncate">
              <span>React</span><span className="opacity-60">·</span>
              <span>TypeScript</span><span className="opacity-60">·</span>
              <span>Unity</span>
            </div>
            <div className="flex items-center gap-3">
              <span>READY</span>
            </div>
          </div>
        </div>

        {/* role badge */}
        <div className="fadeUp mt-8 flex flex-col items-center gap-3" style={{ animationDelay: '.3s' }}>
          <h1 className="font-display font-bold text-3xl md:text-4xl tracking-tight" style={{ color: 'var(--text)' }}>
            Web Developer <span style={{ color: 'var(--accent)' }}>/</span> Systems Builder
          </h1>
          <p className="font-mono text-xs tracking-widest text-neutral-500">CRMS · SISTEMAS A MEDIDA · GAME DEV</p>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SECTION HEADER HELPER
   ============================================================ */
function SectionHeader({ tag, title, sub }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
      <div>
        <div className="font-mono text-[10px] tracking-[0.3em]" style={{ color: 'var(--accent)' }}>{tag}</div>
        <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight mt-3 max-w-xl" style={{ color: 'var(--text)' }}>{title}</h2>
      </div>
      {sub && <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">{sub}</p>}
    </div>
  );
}

/* ============================================================
   SERVICES
   ============================================================ */
const SERVICES = [
  { n: "01", t: "Web Development", d: "Sitios web rápidos, responsivos y bien estructurados. Desde landings hasta plataformas completas." },
  { n: "02", t: "CRM & Sistemas", d: "Sistemas a medida para gestionar clientes, inventarios, ventas y procesos internos." },
  { n: "03", t: "UI / UX Design", d: "Interfaces limpias, accesibles y centradas en el usuario. Diseño que se siente bien al usar." },
  { n: "04", t: "Game Development", d: "Videojuegos 2D y experiencias interactivas. Mecánicas pulidas y arte con identidad." },
];

function Services() {
  return (
    <section id="services" className="max-w-7xl mx-auto px-6 py-24 border-t hairline">
      <SectionHeader tag="SERVICES / 01" title="Lo que hago." sub="Cuatro líneas de trabajo, una misma obsesión por construir bien." />
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
        {SERVICES.map(s => (
          <div key={s.n} className="card-hover border hairline rounded-2xl p-6 flex flex-col min-h-[230px]" style={{ background: 'var(--card)' }}>
            <span className="font-mono text-[10px] tracking-widest text-neutral-500">{s.n}</span>
            <h3 className="font-display font-bold text-xl mt-4" style={{ color: 'var(--text)' }}>{s.t}</h3>
            <p className="text-sm text-neutral-400 mt-2 leading-relaxed">{s.d}</p>
            <div className="mt-auto pt-6 flex items-center gap-2 font-mono text-[10px] tracking-widest" style={{ color: 'var(--accent)' }}>
              <span className="w-6 h-px" style={{ background: 'var(--accent)' }}></span> EXPLORE
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   WORK with tabs
   ============================================================ */
const PROJECTS = [
  { t: "CRM Atlas", d: "Sistema interno de gestión de clientes y pipeline de ventas para pyme.", stack: ["React", "Node", "Postgres"] },
  { t: "Pulse Dashboard", d: "Panel administrativo con métricas en vivo e inventario sincronizado.", stack: ["Next.js", "Tailwind", "Supabase"] },
  { t: "Loop Landing", d: "Landing de alto impacto para lanzamiento de producto SaaS.", stack: ["Astro", "GSAP", "CSS"] },
];

function Work() {
  const [tab, setTab] = useState("sys");
  return (
    <section id="work" className="max-w-7xl mx-auto px-6 py-24 border-t hairline">
      <SectionHeader tag="WORK / 02" title="Cosas que he construido." sub="Una selección — pronto sumando videojuegos." />

      {/* tabs */}
      <div className="mt-10 flex gap-2 font-mono text-[11px] tracking-widest">
        {[["sys", "SISTEMAS & WEB"], ["game", "VIDEOJUEGOS"]].map(([k, l]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className="px-4 py-2 rounded-full border hairline transition"
            style={tab === k
              ? { background: 'var(--accent)', borderColor: 'transparent', color: 'white' }
              : { color: '#a3a3a3' }
            }
          >
            {l}
          </button>
        ))}
      </div>

      {tab === "sys" ? (
        <div className="grid md:grid-cols-3 gap-4 mt-8">
          {PROJECTS.map(p => (
            <div key={p.t} className="card-hover border hairline rounded-2xl overflow-hidden flex flex-col" style={{ background: 'var(--card)' }}>
              <div className="aspect-[4/3] grid-bg border-b hairline relative">
                <div className="absolute inset-4 rounded-lg border hairline bg-black/40 flex items-center justify-center font-mono text-[10px] tracking-widest text-neutral-600">
                  {p.t.toUpperCase()}.PREVIEW
                </div>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-display font-bold text-lg" style={{ color: 'var(--text)' }}>{p.t}</h3>
                <p className="text-sm text-neutral-400 mt-1 leading-relaxed">{p.d}</p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {p.stack.map(s => (
                    <span key={s} className="font-mono text-[9px] tracking-widest text-neutral-300 border hairline rounded-full px-2 py-1">{s}</span>
                  ))}
                </div>
                <button className="mt-5 text-left font-mono text-[10px] tracking-widest hover:underline" style={{ color: 'var(--accent)' }}>
                  VER PROYECTO →
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-4 mt-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="card-hover rounded-2xl border-2 border-dashed border-neutral-800 p-8 flex flex-col items-center text-center min-h-[260px] justify-center">
              <svg viewBox="0 0 64 64" className="w-12 h-12 text-neutral-600" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 22h32c6 0 10 4 10 10v6c0 5-4 9-9 9-3 0-5-2-7-4l-3-3H25l-3 3c-2 2-4 4-7 4-5 0-9-4-9-9v-6c0-6 4-10 10-10z" />
                <line x1="20" y1="32" x2="20" y2="40" /><line x1="16" y1="36" x2="24" y2="36" />
                <circle cx="44" cy="34" r="2" /><circle cx="50" cy="38" r="2" />
              </svg>
              <h3 className="font-display font-bold text-lg mt-4 text-neutral-300">Próximamente</h3>
              <p className="font-mono text-[10px] tracking-widest text-neutral-600 mt-2">INTEGRANDO PRONTO...</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

/* ============================================================
   PRICING
   ============================================================ */
const PLANS = [
  {
    n: "Básico", p: "$",
    desc: "Para empezar con presencia online sólida.",
    feats: ["Landing page (1 sección scroll)", "Diseño responsivo", "SEO básico", "Entrega en 2 semanas"]
  },
  {
    n: "Pro", p: "$$",
    desc: "El más solicitado. Sitios completos con back simple.",
    feats: ["Hasta 6 páginas", "Panel admin básico", "Integración de formularios", "Animaciones a medida", "Soporte 30 días"],
    hot: true
  },
  {
    n: "Personalizado", p: "$$$",
    desc: "CRMs y sistemas hechos a medida.",
    feats: ["Sistema multi-usuario", "Base de datos a medida", "Roles y permisos", "Reportes y dashboards", "Soporte continuo"]
  },
];

function Pricing() {
  return (
    <section id="pricing" className="max-w-7xl mx-auto px-6 py-24 border-t hairline">
      <SectionHeader tag="PRICING / 03" title="Planes claros." sub="Tres puntos de partida, cada proyecto se cotiza al detalle." />
      <div className="grid md:grid-cols-3 gap-4 mt-12">
        {PLANS.map(pl => (
          <div
            key={pl.n}
            className={`relative card-hover rounded-2xl p-7 flex flex-col border ${pl.hot ? 'ring-accent' : 'hairline'}`}
            style={{ background: 'var(--card)', ...(pl.hot ? { borderColor: 'var(--accent)' } : {}) }}
          >
            {pl.hot && (
              <span className="absolute -top-3 left-7 text-white text-[10px] tracking-widest font-mono px-2 py-1 rounded-md" style={{ background: 'var(--accent)' }}>
                POPULAR
              </span>
            )}
            <div className="flex items-baseline justify-between">
              <h3 className="font-display font-bold text-2xl" style={{ color: 'var(--text)' }}>{pl.n}</h3>
              <span className="font-mono text-sm text-neutral-500">{pl.p}</span>
            </div>
            <p className="text-sm text-neutral-400 mt-2 leading-relaxed">{pl.desc}</p>
            <ul className="mt-6 space-y-2.5 text-sm text-neutral-300">
              {pl.feats.map(f => (
                <li key={f} className="flex gap-2.5">
                  <span className="mt-1" style={{ color: 'var(--accent)' }}>✦</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="mt-7 text-center font-mono text-[11px] tracking-widest py-3 rounded-md transition"
              style={pl.hot
                ? { background: 'var(--accent)', color: 'white' }
                : {}
              }
              onMouseEnter={e => { if (pl.hot) e.target.style.background = '#ec4899'; }}
              onMouseLeave={e => { if (pl.hot) e.target.style.background = 'var(--accent)'; }}
            >
              EMPEZAR
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   FAQ
   ============================================================ */
const FAQS = [
  ["¿Qué tipo de proyectos tomas?", "Principalmente sitios web, sistemas internos (CRMs, dashboards, gestión) y experiencias interactivas. Si tienes una idea fuera de esto, escríbeme y vemos."],
  ["¿Cuánto tarda un proyecto?", "Un sitio chico ronda 2 semanas. Un sistema a medida puede tomar 4-10 semanas dependiendo del alcance. Siempre planeamos hitos para que veas avances."],
  ["¿Trabajas con stacks específicos?", "React/Next.js, Tailwind, Node y Postgres/Supabase son mi día a día. Para juegos uso motores ligeros 2D."],
  ["¿Ofreces mantenimiento?", "Sí, todos los planes incluyen una ventana de soporte y se puede contratar mantenimiento mensual continuo."],
  ["¿Cómo es el proceso de pago?", "Generalmente 50% al iniciar y 50% al entregar. Para sistemas largos se divide en hitos."],
];

function FAQ() {
  return (
    <section id="faq" className="max-w-3xl mx-auto px-6 py-24 border-t hairline">
      <SectionHeader tag="FAQ / 04" title="Preguntas frecuentes." sub="" />
      <div className="mt-10 divide-y border-y hairline" style={{ borderColor: 'var(--line)', '--tw-divide-opacity': 1 }}>
        {FAQS.map(([q, a], i) => (
          <details key={i} className="group py-5" style={{ borderColor: 'var(--line)' }}>
            <summary className="flex items-center justify-between gap-6">
              <span className="font-display font-semibold text-base md:text-lg pr-4" style={{ color: 'var(--text)' }}>{q}</span>
              <span className="chev transition-transform text-xl leading-none" style={{ color: 'var(--accent)' }}>+</span>
            </summary>
            <p className="mt-3 text-sm text-neutral-400 leading-relaxed pr-10">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   CONTACT
   ============================================================ */
function Field({ label, name, type = "text" }) {
  return (
    <div>
      <label className="font-mono text-[10px] tracking-widest text-neutral-500 block mb-2">{label}</label>
      <input type={type} name={name} className="w-full border hairline rounded-md px-4 py-3 text-sm text-neutral-200" />
    </div>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 py-24 border-t hairline">
      <SectionHeader tag="CONTACT / 05" title="Empecemos algo." sub="Cuéntame del proyecto. Respondo en menos de 24h." />
      <form className="mt-12 grid md:grid-cols-2 gap-4" onSubmit={e => { e.preventDefault(); setSent(true); }}>
        <Field label="NOMBRE" name="name" />
        <Field label="EMAIL" name="email" type="email" />
        <div className="md:col-span-2">
          <label className="font-mono text-[10px] tracking-widest text-neutral-500 block mb-2">TIPO DE PROYECTO</label>
          <select className="w-full border hairline rounded-md px-4 py-3 text-sm text-neutral-200">
            <option>Sitio web</option>
            <option>Sistema / CRM</option>
            <option>Diseño UI/UX</option>
            <option>Videojuego</option>
            <option>Otro</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="font-mono text-[10px] tracking-widest text-neutral-500 block mb-2">MENSAJE</label>
          <textarea rows="5" className="w-full border hairline rounded-md px-4 py-3 text-sm text-neutral-200 resize-none" placeholder="Cuéntame brevemente qué tienes en mente..."></textarea>
        </div>
        <button
          className="md:col-span-2 mt-2 hover:bg-pink-500 transition text-white font-mono text-[11px] tracking-widest py-4 rounded-md"
          style={{ background: 'var(--accent)' }}
        >
          {sent ? "ENVIADO ✓ — TE ESCRIBO PRONTO" : "ENVIAR MENSAJE →"}
        </button>
      </form>
    </section>
  );
}

/* ============================================================
   FOOTER
   ============================================================ */
function Footer() {
  return (
    <footer className="border-t hairline">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="font-display font-bold text-lg" style={{ color: 'var(--text)' }}>
            Brenda Bustamante<span style={{ color: 'var(--accent)' }}> S .</span>
          </div>
          <div className="font-mono text-[10px] tracking-widest text-neutral-500 mt-1">WEB DEV · SYSTEMS · GAMES</div>
        </div>
        <div className="flex gap-5 font-mono text-[11px] tracking-widest text-neutral-400">
          <a href="https://github.com/Bxr3nd4" className="hover:text-white">GITHUB</a>
          <a href="https://www.linkedin.com/in/brenda-bustamante-?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" className="hover:text-white">LINKEDIN</a>
          {/* <a href="https://www.instagram.com/brendabs/" className="hover:text-white">INSTAGRAM</a> */}
          <a href="mailto:brendaxbuso@gmail.com" className="hover:text-white">EMAIL</a>
        </div>
        <div className="font-mono text-[10px] tracking-widest text-neutral-600">© 2026 — ALL RIGHTS RESERVED</div>
      </div>
    </footer>
  );
}

/* ============================================================
   APP
   ============================================================ */
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Work />
        {/* <Pricing />
        <FAQ />
        <Contact /> */}
      </main>
      <Footer />
    </>
  );
}

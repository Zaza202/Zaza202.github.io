import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import KineticMarquee from './KineticMarquee.jsx'
import { profile, sources, skillRows, featured, experience, project, education, certificates, activities, posts } from './data.js'
import photo from './me.jpg'

const allSkills = skillRows.flatMap((r) => r.skills.map((s) => ({ ...s, track: r.label })))
const wrapX = 'mx-auto w-full max-w-[1240px] px-[max(5vw,16px)]'
// Shared hover/press feel for every button: a small lift on hover, a quick press on click
const lift = 'transition-[transform,box-shadow,background-color,border-color,filter] duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]'
const h2 = 'balance text-[clamp(32px,4.2vw,50px)] font-bold leading-[1.08] tracking-[-0.01em]'

// The page has two views, chosen by the URL hash: #blog (or #post-<slug>) shows the blog,
// anything else shows the CV and scrolls to that section.
const readRoute = () => {
  const h = window.location.hash.slice(1)
  if (h === 'blog') return { view: 'blog' }
  if (h.startsWith('post-')) return { view: 'post', slug: h.slice(5) }
  return { view: 'cv', anchor: h }
}

export default function App() {
  const [route, setRoute] = useState(readRoute)
  const [selected, setSelected] = useState(null)
  const skill = useMemo(() => allSkills.find((s) => s.name === selected), [selected])
  const usedIn = useMemo(() => new Set(skill ? skill.proof.map(([src]) => src) : []), [skill])

  useEffect(() => {
    const onHash = () => setRoute(readRoute())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // after switching views, land at the right place: the requested section, or the top of the page
  useEffect(() => {
    requestAnimationFrame(() => {
      const target = route.view === 'cv' && route.anchor ? document.getElementById(route.anchor) : null
      if (target) target.scrollIntoView()
      else window.scrollTo(0, 0)
    })
  }, [route])

  return (
    <div className="min-h-screen">
      <Header current={route.view} />
      {route.view === 'blog' && <Blog />}
      {route.view === 'post' && <Post slug={route.slug} />}
      {route.view === 'cv' && (
        <>
          <Hero />
          <Skills selected={selected} setSelected={setSelected} skill={skill} />
          <Experience skill={skill} usedIn={usedIn} />
          <Project skill={skill} usedIn={usedIn} />
          <Education />
        </>
      )}
      <Contact />
      {route.view === 'cv' && <SelectionPill skill={skill} clear={() => setSelected(null)} />}
    </div>
  )
}

function Header({ current }) {
  const links = [
    ['Skills', '#skills'],
    ['Experience', '#experience'],
    ['Project', '#project'],
    ['Education', '#education'],
    ['Blog', '#blog'],
    ['Contact', '#contact'],
  ]
  return (
    <header className={`${wrapX} flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5`}>
      <a href="#top" className="text-[18px] font-bold">
        Mohamed Mahfouz
      </a>
      <nav className="flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-muted">
        {links.map(([label, href]) => (
          <a
            key={href}
            href={href}
            aria-current={href === '#blog' && (current === 'blog' || current === 'post') ? 'page' : undefined}
            className="py-2 transition-colors duration-200 hover:text-ink aria-[current=page]:font-semibold aria-[current=page]:text-accent"
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className={`${wrapX} grid items-end gap-8 pb-16 pt-4 md:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] md:gap-12 md:pb-24`}>
      <Portrait />

      <div className="order-1 md:order-2">
        <h1 className="text-[clamp(56px,9.4vw,140px)] font-extrabold leading-[0.92] tracking-[-0.025em]">
          {profile.name.map((n) => (
            <span key={n} className="block">
              {n}
            </span>
          ))}
        </h1>
        <p className="mt-5 text-[clamp(22px,2.4vw,30px)] font-semibold leading-tight text-accent">{profile.role}</p>
        <p className="mt-4 max-w-[60ch] text-muted">{profile.summary}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#skills" className={`${lift} inline-flex min-h-11 items-center rounded-full bg-ink px-5 font-semibold text-bg hover:shadow-[0_12px_28px_-12px_rgba(233,237,245,0.6)]`}>
            See my skills
          </a>
          <a href="#contact" className={`${lift} inline-flex min-h-11 items-center rounded-full border-2 border-ink/70 px-5 font-semibold hover:border-ink hover:bg-ink/10`}>
            Get in touch
          </a>
        </div>
      </div>
    </section>
  )
}

// Photo that tilts toward the cursor in 3D, with a soft moving glare and a back panel that shifts
// the opposite way for depth. Stays still for touch and reduced-motion users.
function Portrait() {
  const reduce = useReducedMotion()
  const px = useMotionValue(0) // pointer position across the photo, -0.5 … 0.5
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 140, damping: 18, mass: 0.6 })
  const sy = useSpring(py, { stiffness: 140, damping: 18, mass: 0.6 })
  const rotateY = useTransform(sx, [-0.5, 0.5], [-9, 9])
  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8])
  const backX = useTransform(sx, [-0.5, 0.5], [-26, -6])
  const backY = useTransform(sy, [-0.5, 0.5], [6, 26])
  const glare = useTransform([sx, sy], ([x, y]) => `radial-gradient(circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, rgba(255,255,255,0.22), transparent 55%)`)
  const [hover, setHover] = useState(false)
  const live = hover && !reduce

  const move = (e) => {
    if (reduce || e.pointerType === 'touch') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const leave = () => {
    px.set(0)
    py.set(0)
    setHover(false)
  }

  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
      className="relative order-2 mx-auto w-full max-w-[340px] [perspective:1000px] md:order-1 md:max-w-none"
      onPointerMove={move}
      onPointerEnter={(e) => e.pointerType !== 'touch' && setHover(true)}
      onPointerLeave={leave}
    >
      <motion.div
        aria-hidden
        className={`absolute inset-0 rounded-[8px] transition-colors duration-300 ${live ? 'bg-[#34425f]' : 'bg-ghost'}`}
        style={reduce ? { x: -16, y: 16 } : { x: backX, y: backY }}
      />
      <motion.div
        className="relative [transform-style:preserve-3d]"
        style={reduce ? undefined : { rotateX, rotateY }}
        animate={{ scale: live ? 1.025 : 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      >
        <img
          src={photo}
          alt="Mohamed Mahfouz in a dark blazer and striped shirt, standing by tall windows"
          className={`relative aspect-[3/4] w-full rounded-[8px] object-cover transition-shadow duration-300 ${
            live ? 'shadow-[0_30px_60px_-25px_rgba(0,0,0,0.85)]' : 'shadow-[0_10px_30px_-20px_rgba(0,0,0,0.6)]'
          }`}
        />
        <motion.div
          aria-hidden
          className={`pointer-events-none absolute inset-0 rounded-[8px] transition-opacity duration-300 ${live ? 'opacity-100' : 'opacity-0'}`}
          style={{ background: glare }}
        />
        <figcaption
          className="absolute -right-2 top-5 rounded-[6px] bg-accent px-3 py-1.5 text-[14px] font-semibold text-[#1a1206] shadow-[0_8px_20px_-8px_rgba(0,0,0,0.6)] transition-transform duration-300 ease-out"
          style={{ transform: live ? 'translateZ(40px) translateX(6px)' : 'translateZ(0)' }}
        >
          {profile.location}
        </figcaption>
      </motion.div>
    </motion.figure>
  )
}

function Skills({ selected, setSelected, skill }) {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line pt-16 md:pt-24">
      <div className={`${wrapX} grid gap-4 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-end`}>
        <h2 id="skills-title" className={h2}>
          {allSkills.length} skills across code, DevOps and AI
        </h2>
        <p className="max-w-[48ch] text-muted">
          Scroll down and each row slides until its highlighted skill lines up with the others. The full toolkit follows right after.
        </p>
      </div>

      <KineticMarquee rows={featured} selected={selected} onSelect={setSelected} />

      <div className={`${wrapX} pb-16 md:pb-24`}>
        <EvidencePanel skill={skill} clear={() => setSelected(null)} />
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {skillRows.map((row) => (
            <div key={row.label}>
              <h3 className="flex items-baseline gap-2 text-[19px] font-semibold">
                {row.label} <span className="text-[15px] font-normal text-muted">{row.skills.length}</span>
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {row.skills.map((s) => {
                  const active = selected === s.name
                  return (
                    <li key={s.name}>
                      <button
                        type="button"
                        onClick={() => setSelected(active ? null : s.name)}
                        aria-pressed={active}
                        className={`${lift} min-h-10 rounded-full px-4 text-[15px] ${
                          active ? 'bg-signal font-semibold text-[#1a1406] hover:shadow-[0_10px_22px_-10px_rgba(255,210,63,0.7)]' : 'bg-soft text-ink ring-1 ring-line hover:bg-[#1f2a46] hover:ring-muted'
                        }`}
                      >
                        {s.name}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function EvidencePanel({ skill, clear }) {
  return (
    <div aria-live="polite" className="min-h-[124px] rounded-[12px] bg-soft/80 p-5 ring-1 ring-line backdrop-blur-sm md:p-6">
      <AnimatePresence mode="wait">
        {skill ? (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
          >
            <div>
              <p className="text-[14px] text-muted">{skill.track}</p>
              <p className="text-[clamp(28px,3.4vw,40px)] font-bold leading-[1.05] text-signal">{skill.name}</p>
              <button type="button" onClick={clear} className="mt-2 min-h-11 text-[15px] text-muted underline decoration-muted/50 underline-offset-4 transition-colors duration-200 hover:text-ink hover:decoration-signal">
                Clear selection
              </button>
            </div>
            <ul className="grid gap-3">
              {skill.proof.map(([src, text]) => (
                <li key={src + text} className="border-l-2 border-signal pl-4">
                  <p className="text-[14px] text-muted">{sources[src]}</p>
                  <p className="font-medium">{text}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : (
          <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-muted">
            No skill selected. Pick one above or below to see where I used it; matching roles and the project light up too.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

function SectionTitle({ id, children, aside }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-3 md:mb-12">
      <h2 id={id} className={h2}>
        {children}
      </h2>
      {aside}
    </div>
  )
}

function Experience({ skill, usedIn }) {
  return (
    <section id="experience" aria-labelledby="exp-title" className={`${wrapX} border-t border-line py-16 md:py-24`}>
      <SectionTitle
        id="exp-title"
        aside={skill && <p className="text-[15px] text-muted">Highlighting roles that used <strong className="text-ink">{skill.name}</strong></p>}
      >
        Four roles at Valeo, Outlier AI and IBM
      </SectionTitle>
      <ol className="border-t border-line">
        {experience.map((job) => {
          const hit = usedIn.has(job.id)
          const dim = skill && !hit
          return (
            <li
              key={job.id}
              className={`group relative grid gap-3 border-b border-line py-8 transition-opacity duration-300 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-10 ${dim ? 'opacity-35 hover:opacity-80' : ''}`}
            >
              {hit && <span aria-hidden className="absolute -left-[max(5vw,16px)] top-0 h-full w-1.5 bg-signal" />}
              {/* hover: a raised panel fades in behind the role and an orange edge draws down its side */}
              <span
                aria-hidden
                className="pointer-events-none absolute -inset-x-3 inset-y-1.5 scale-[0.985] rounded-[14px] bg-soft opacity-0 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)] ring-1 ring-line transition-[opacity,transform] duration-300 ease-out group-hover:scale-100 group-hover:opacity-100 md:-inset-x-6"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-5 -left-3 w-[3px] origin-top scale-y-0 rounded-full bg-accent transition-transform duration-[400ms] ease-out group-hover:scale-y-100 md:-left-6"
              />
              <p className="relative text-[clamp(32px,3.6vw,50px)] font-extrabold leading-none tracking-[-0.02em] text-accent transition-transform duration-300 ease-out group-hover:translate-x-2">
                {job.year}
              </p>
              <div className="relative">
                <h3 className="text-[22px] font-semibold leading-tight transition-colors duration-300 group-hover:text-white md:text-[26px]">
                  {job.role}, {job.company}
                </h3>
                <p className="mt-1 text-muted transition-colors duration-300 group-hover:text-ink/80">{job.project}</p>
                <ul className="mt-4 grid max-w-[68ch] gap-2">
                  {job.points.map((pt) => (
                    <li key={pt} className="relative pl-5 before:absolute before:left-0 before:top-[0.62em] before:size-1.5 before:rounded-full before:bg-accent before:transition-transform before:duration-300 group-hover:before:scale-150">
                      {pt}
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Focus areas">
                  {job.tags.map((t) => (
                    <li
                      key={t}
                      className={`rounded-full px-3 py-1 text-[14px] transition-colors duration-300 ${skill?.name === t ? 'bg-signal font-semibold text-[#1a1406]' : 'bg-soft ring-1 ring-line group-hover:bg-bg group-hover:ring-muted/60'}`}
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function Project({ skill, usedIn }) {
  const hit = usedIn.has('sov')
  const dim = skill && !hit
  return (
    <section id="project" aria-labelledby="proj-title" className={`border-y border-line bg-soft/60 py-16 transition-opacity duration-300 md:py-24 ${dim ? 'opacity-50' : ''}`}>
      <div className={wrapX}>
        <div className="grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
          <div>
            <p className="text-[15px] text-muted">{project.kind}</p>
            <h2 id="proj-title" className="mt-2 text-[clamp(44px,6vw,86px)] font-extrabold leading-[0.95] tracking-[-0.025em]">
              {project.name}
            </h2>
            <p className="mt-5 max-w-[56ch]">{project.intro}</p>
            {hit && <p className="mt-5 inline-block rounded-[6px] bg-signal px-3 py-1.5 text-[14px] font-semibold text-[#1a1406]">Uses {skill.name}</p>}
          </div>
          <dl className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-[12px] bg-line ring-1 ring-line">
            {project.figures.map(([value, label], i) => (
              <div key={label} className={`p-5 md:p-7 ${i === 0 ? 'bg-accent text-[#1a1206]' : 'bg-bg'}`}>
                <dd className="whitespace-nowrap text-[clamp(28px,3.3vw,48px)] font-extrabold leading-none tracking-[-0.02em]">{value}</dd>
                <dt className={`mt-3 text-[15px] ${i === 0 ? 'text-[#1a1206]/75' : 'text-muted'}`}>{label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-14">
          <div>
            <h3 className="text-[19px] font-semibold">Garment cut-out pipeline</h3>
            <ol className="mt-4 flex flex-wrap items-center gap-y-3">
              {project.pipeline.map((step, i) => (
                <li key={step} className="flex items-center">
                  <span
                    className={`rounded-[8px] px-3.5 py-2 text-[15px] font-medium ${
                      i === 0 || i === project.pipeline.length - 1 ? 'ring-1 ring-muted' : 'bg-ink text-bg'
                    }`}
                  >
                    {step}
                  </span>
                  {i < project.pipeline.length - 1 && (
                    <svg aria-hidden width="28" height="12" viewBox="0 0 28 12" className="mx-1 text-accent">
                      <path d="M0 6h24M19 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  )}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="text-[19px] font-semibold">Built with</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <li key={t} className={`rounded-full px-3 py-1 text-[14px] ${skill?.name === t ? 'bg-signal font-semibold text-[#1a1406]' : 'bg-bg ring-1 ring-line'}`}>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Education() {
  const total = Object.values(certificates).flat().length
  return (
    <section id="education" aria-labelledby="edu-title" className={`${wrapX} py-16 md:py-24`}>
      <SectionTitle id="edu-title">An AI engineering degree, backed by {total} certificates</SectionTitle>
      <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
        <div className="grid content-start gap-8">
          {education.map((e) => (
            <div key={e.school}>
              <p className="text-[26px] font-extrabold leading-none text-accent">{e.years}</p>
              <h3 className="mt-2 text-[22px] font-semibold">{e.school}</h3>
              <p className="text-muted">{e.detail}</p>
              <p className="text-[15px] text-muted">{e.place}</p>
            </div>
          ))}
          <div>
            <h3 className="text-[19px] font-semibold">Competitions and volunteering</h3>
            <ul className="mt-3 grid gap-3">
              {activities.map(([name, detail]) => (
                <li key={name}>
                  <p className="font-medium">{name}</p>
                  <p className="text-[15px] text-muted">{detail}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[19px] font-semibold">Languages</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {profile.languages.map(([lang, level]) => (
                <li key={lang} className="rounded-full bg-soft px-3 py-1 text-[15px] ring-1 ring-line">
                  <strong className="font-semibold">{lang}</strong> <span className="text-muted">{level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="grid content-start gap-8">
          {Object.entries(certificates).map(([group, list]) => (
            <div key={group}>
              <h3 className="flex items-baseline gap-2 text-[19px] font-semibold">
                {group} <span className="text-[15px] font-normal text-muted">{list.length}</span>
              </h3>
              <ul className="mt-3 grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
                {list.map((c) => (
                  <li key={c} className="border-b border-line py-2.5 text-[15.5px] leading-snug">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }
  return (
    <footer id="contact" className="border-t border-line py-16 md:py-24">
      <div className={wrapX}>
        <h2 className={h2}>Get in touch</h2>
        <p className="mt-6 break-all text-[clamp(24px,3.6vw,46px)] font-semibold leading-tight">
          <a href={`mailto:${profile.email}`} className="underline decoration-accent decoration-[3px] underline-offset-[8px] hover:text-accent">
            {profile.email}
          </a>
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button type="button" onClick={copy} className={`${lift} inline-flex min-h-11 items-center rounded-full bg-accent px-5 font-semibold text-[#1a1206] hover:brightness-105 hover:shadow-[0_12px_28px_-10px_rgba(255,138,61,0.65)]`}>
            {copied ? 'Email copied' : 'Copy email'}
          </button>
          <a
            href={`https://www.${profile.linkedin}`}
            target="_blank"
            rel="noreferrer"
            className={`${lift} inline-flex min-h-11 items-center rounded-full border-2 border-ink/70 px-5 font-semibold hover:border-ink hover:bg-ink/10`}
          >
            LinkedIn profile
          </a>
        </div>
        <dl className="mt-10 grid gap-6 border-t border-line pt-6 text-[15px] sm:grid-cols-3">
          <div>
            <dt className="text-muted">Phone</dt>
            <dd className="whitespace-nowrap text-[17px] font-semibold">
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
            </dd>
          </div>
          <div>
            <dt className="text-muted">Based in</dt>
            <dd className="text-[17px] font-semibold">{profile.location}</dd>
          </div>
          <div>
            <dt className="text-muted">LinkedIn</dt>
            <dd className="break-all text-[17px] font-semibold">{profile.linkedin}</dd>
          </div>
        </dl>
      </div>
    </footer>
  )
}

function SelectionPill({ skill, clear }) {
  return (
    <AnimatePresence>
      {skill && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4"
        >
          <div className="flex items-center gap-3 rounded-full bg-ink py-1.5 pl-5 pr-1.5 text-bg shadow-[0_10px_30px_-10px_rgba(0,0,0,0.7)]">
            <span className="text-[15px]">
              Showing <strong>{skill.name}</strong>
            </span>
            <a href="#skills" className="rounded-full px-3 py-2 text-[14px] underline-offset-4 transition-colors duration-200 hover:bg-bg/10 hover:underline">
              Change
            </a>
            <button type="button" onClick={clear} className={`${lift} min-h-10 rounded-full bg-signal px-4 text-[14px] font-semibold text-[#1a1406]`}>
              Clear
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ---------- Blog (its own page, opened at #blog; a post opens at #post-<slug>) ----------

const formatDate = (iso) => {
  const d = new Date(`${iso}T00:00:00`)
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

function Blog() {
  return (
    <main className={`${wrapX} pb-20 pt-8 md:pb-28 md:pt-14`}>
      <a href="#top" className="inline-flex min-h-11 items-center text-[15px] text-muted underline decoration-muted/40 underline-offset-4 transition-colors duration-200 hover:text-ink hover:decoration-accent">
        Back to the CV
      </a>
      <div className="mt-6 grid gap-4 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-end">
        <h1 className="text-[clamp(56px,8vw,120px)] font-extrabold leading-[0.92] tracking-[-0.025em]">Blog</h1>
        <p className="max-w-[46ch] text-muted">Notes on DevOps, AI engineering and the things I build along the way.</p>
      </div>
      <div className="mt-10 border-t border-line pt-10 md:mt-14">{posts.length ? <PostList /> : <EmptyBlog />}</div>
    </main>
  )
}

function EmptyBlog() {
  return (
    <div className="grid place-items-center rounded-[18px] border-2 border-dashed border-line bg-soft/40 px-6 py-16 text-center md:py-24">
      <svg aria-hidden width="132" height="112" viewBox="0 0 132 112" fill="none">
        <rect x="30" y="14" width="74" height="92" rx="8" fill="#1d2741" stroke="#2a3753" strokeWidth="2" transform="rotate(-6 67 60)" />
        <rect x="28" y="8" width="76" height="94" rx="8" fill="#19233b" stroke="#34425f" strokeWidth="2" />
        <rect x="40" y="24" width="40" height="6" rx="3" fill="#97a2ba" />
        <rect x="40" y="40" width="52" height="4" rx="2" fill="#2a3753" />
        <rect x="40" y="50" width="46" height="4" rx="2" fill="#2a3753" />
        <rect x="40" y="60" width="50" height="4" rx="2" fill="#2a3753" />
        <rect x="40" y="70" width="30" height="4" rx="2" fill="#2a3753" />
        <path d="M96 66l18-18 8 8-18 18-11 3 3-11z" fill="#ff8a3d" />
        <path d="M110 52l8 8" stroke="#131c31" strokeWidth="2" />
      </svg>
      <h2 className="mt-6 text-[clamp(26px,3vw,34px)] font-bold leading-tight">No posts yet</h2>
      <p className="mt-2 max-w-[44ch] text-muted">The first article is being written. Until then, the CV has the full story, or you can reach me directly.</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <a href="#top" className={`${lift} inline-flex min-h-11 items-center rounded-full bg-ink px-5 font-semibold text-bg hover:shadow-[0_12px_28px_-12px_rgba(233,237,245,0.6)]`}>
          Back to the CV
        </a>
        <a href="#contact" className={`${lift} inline-flex min-h-11 items-center rounded-full border-2 border-ink/70 px-5 font-semibold hover:border-ink hover:bg-ink/10`}>
          Get in touch
        </a>
      </div>
    </div>
  )
}

function PostList() {
  return (
    <ol className="grid gap-4">
      {posts.map((post) => (
        <li key={post.slug}>
          <a
            href={`#post-${post.slug}`}
            className="group relative block rounded-[14px] bg-soft/60 p-6 ring-1 ring-line transition-[transform,background-color,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:bg-soft hover:shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)] md:p-8"
          >
            <time dateTime={post.date} className="text-[15px] text-accent">
              {formatDate(post.date)}
            </time>
            <h2 className="mt-2 text-[clamp(22px,2.4vw,30px)] font-bold leading-tight">{post.title}</h2>
            <p className="mt-2 max-w-[68ch] text-muted">{post.summary}</p>
            {post.tags?.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <li key={t} className="rounded-full bg-bg px-3 py-1 text-[14px] ring-1 ring-line">
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </a>
        </li>
      ))}
    </ol>
  )
}

function Post({ slug }) {
  const post = posts.find((p) => p.slug === slug)
  return (
    <main className={`${wrapX} pb-20 pt-8 md:pb-28 md:pt-14`}>
      <a href="#blog" className="inline-flex min-h-11 items-center text-[15px] text-muted underline decoration-muted/40 underline-offset-4 transition-colors duration-200 hover:text-ink hover:decoration-accent">
        All posts
      </a>
      {post ? (
        <article className="mt-6 max-w-[70ch]">
          <time dateTime={post.date} className="text-[15px] text-accent">
            {formatDate(post.date)}
          </time>
          <h1 className="balance mt-2 text-[clamp(36px,5vw,64px)] font-extrabold leading-[1.02] tracking-[-0.02em]">{post.title}</h1>
          <div className="mt-8 grid gap-5 text-[18px] leading-[1.7]">
            {post.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </article>
      ) : (
        <div className="mt-10">
          <h1 className="text-[clamp(32px,4vw,48px)] font-bold">This post isn’t here</h1>
          <p className="mt-2 text-muted">The link may be out of date. All published posts are on the blog page.</p>
        </div>
      )}
    </main>
  )
}

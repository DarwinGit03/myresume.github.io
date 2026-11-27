import { useState } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Github,
  Linkedin,
  Mail,
  Menu,
  Sparkles,
  X,
  Youtube,
} from 'lucide-react'
import { schoolProjects, workProjects, type Project } from './data/projects'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
]

const developmentSkills = ['HTML', 'CSS', 'JavaScript', 'Java', 'VB.NET']
const dataSkills = ['MySQL', 'Firebase', 'SQL Server', 'MIT App Inventor']

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-ink/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-card">
      <div className="relative aspect-[1.55/1] overflow-hidden bg-[#e9eee7]">
        <img
          src={project.image}
          alt={project.alt}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.035]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-paper/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-[.12em] text-forest">
          {String(index + 1).padStart(2, '0')} / {project.type}
        </span>
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="text-xl font-semibold tracking-[-.035em] text-ink">{project.title}</h3>
        <p className="mt-2 min-h-[3rem] text-sm leading-6 text-muted">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tools used">
          {project.tools.map((tool) => (
            <li key={tool} className="rounded-full bg-[#f0f3ed] px-3 py-1.5 text-[11px] font-medium text-ink/75">
              {tool}
            </li>
          ))}
        </ul>
        {(project.demoUrl || project.repositoryUrl) && (
          <div className="mt-5 flex gap-4 border-t border-ink/10 pt-4 text-xs font-semibold">
            {project.demoUrl && <a className="inline-flex items-center gap-1 text-forest hover:text-ink" href={project.demoUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={13} /></a>}
            {project.repositoryUrl && <a className="inline-flex items-center gap-1 text-forest hover:text-ink" href={project.repositoryUrl} target="_blank" rel="noreferrer">Repository <ArrowUpRight size={13} /></a>}
          </div>
        )}
      </div>
    </article>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="min-h-screen overflow-hidden bg-paper text-ink">
      <header className="sticky top-0 z-40 border-b border-ink/[.07] bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#home" onClick={closeMenu} className="flex items-center gap-2.5" aria-label="Darwin Ortozar home">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-xs font-bold tracking-tight text-lime">DO</span>
            <span className="text-sm font-semibold tracking-tight">Darwin Ortozar</span>
          </a>

          <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-muted transition hover:text-forest">{item.label}</a>
            ))}
          </nav>

          <a href="#contact" className="hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition hover:bg-forest md:inline-flex">
            Let’s talk <ArrowUpRight size={15} />
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-ink/[.07] px-5 py-3 md:hidden" aria-label="Mobile navigation">
            {[...navItems, { label: 'Contact', href: '#contact' }].map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu} className="block border-b border-ink/[.06] py-3 text-sm text-muted last:border-0">
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section id="home" className="relative mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 md:grid-cols-[1.1fr_.9fr] md:py-24 lg:px-12">
          <div className="relative z-10 order-2 md:order-1">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white/70 px-3.5 py-2 text-xs font-medium text-forest">
              <span className="h-2 w-2 rounded-full bg-forest" /> Open to opportunities
            </div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[.2em] text-muted">Information Technology · Developer</p>
            <h1 className="max-w-3xl text-[clamp(3.4rem,8vw,6.8rem)] font-semibold leading-[.91] tracking-[-.075em]">
              Building<br />
              <span className="font-serif font-normal italic text-forest">useful things.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Hi, I’m Darwin. I create web, desktop, and mobile projects that make everyday work a little simpler.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-ink">
                See my projects <ArrowDownRight size={16} />
              </a>
              <a href="/resume.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3.5 text-sm font-semibold transition hover:border-forest hover:text-forest">
                View résumé <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="mt-10 flex items-center gap-4 text-muted">
              <a className="transition hover:text-forest" href="https://www.linkedin.com/in/darwin-ortozar-82b32b268/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a className="transition hover:text-forest" href="https://github.com/DarwinGit03" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
              <a className="transition hover:text-forest" href="https://www.youtube.com/channel/UCXUOTq7fxMgtyyJaJlK7E5Q" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={19} /></a>
              <span className="h-px w-12 bg-ink/15" />
              <span className="text-xs">Based in the Philippines</span>
            </div>
          </div>

          <div className="relative order-1 mx-auto w-full max-w-[430px] md:order-2 md:justify-self-end">
            <div className="absolute -right-4 -top-5 h-24 w-24 rounded-full border border-forest/20 sm:-right-7 sm:-top-7 sm:h-32 sm:w-32" />
            <div className="relative aspect-[.88/1] overflow-hidden rounded-[48%_48%_18px_18px] bg-[#dbe7d9]">
              <img src="/assets/mypicture.png" alt="Portrait of Darwin Ortozar" className="h-full w-full object-cover object-center" />
            </div>
            <div className="absolute -bottom-5 -left-4 flex items-center gap-3 rounded-2xl border border-ink/5 bg-white p-4 shadow-card sm:-left-10">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-lime text-ink"><Sparkles size={18} /></span>
              <span><span className="block text-sm font-semibold">Curious by nature</span><span className="block text-xs text-muted">Always learning, always building</span></span>
            </div>
            <span className="absolute -right-1 bottom-28 hidden -rotate-90 text-[10px] font-semibold uppercase tracking-[.24em] text-muted sm:block">Portfolio · 2026</span>
          </div>
          <a href="#about" className="absolute bottom-7 left-5 hidden items-center gap-2 text-xs font-medium text-muted md:inline-flex lg:left-12">
            Scroll to explore <ArrowDown size={14} />
          </a>
        </section>

        <section id="about" className="border-y border-ink/[.07] bg-white/65">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-20 sm:px-8 md:grid-cols-[.8fr_1.2fr] md:gap-20 md:py-28 lg:px-12">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[.2em] text-forest">A little about me</p>
              <h2 className="max-w-md text-4xl font-semibold leading-tight tracking-[-.055em] sm:text-5xl">Good work starts with understanding the problem.</h2>
            </div>
            <div className="max-w-2xl self-end text-muted">
              <p className="text-lg leading-8">I’m Darwin Ortozar, an Information Technology graduate from Colegio de Montalban. My projects span web applications, desktop systems, Android apps, and database-backed tools.</p>
              <p className="mt-5 leading-7">Before focusing on IT, I spent three years in sales distribution and started freelance work in 2021. I enjoy learning how people work, then finding practical ways technology can help.</p>
              <a href="#projects" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-forest transition hover:gap-3">A few things I’ve built <ArrowRight size={15} /></a>
            </div>
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28 lg:px-12">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-14 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[.2em] text-forest">Selected work</p>
              <h2 className="text-5xl font-semibold tracking-[-.06em] sm:text-6xl">Projects<span className="text-forest">.</span></h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted">A collection of school projects across web, desktop, mobile, and networking. Each project taught me something new.</p>
          </div>

          <div className="mb-7 flex items-center justify-between border-b border-ink/10 pb-4">
            <h3 className="text-lg font-semibold tracking-tight">School projects</h3>
            <span className="text-xs font-medium text-muted">{String(schoolProjects.length).padStart(2, '0')} projects</span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {schoolProjects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
          </div>

          <div className="mb-7 mt-20 flex items-end justify-between border-b border-ink/10 pb-4">
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[.2em] text-forest">Client & independent work</p>
              <h3 className="text-lg font-semibold tracking-tight">Work &amp; freelance</h3>
            </div>
            <span className="text-xs font-medium text-muted">{workProjects.length ? `${workProjects.length} projects` : 'Coming soon'}</span>
          </div>
          {workProjects.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {workProjects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
            </div>
          ) : (
            <div className="flex flex-col gap-5 rounded-2xl border border-dashed border-forest/30 bg-[#eef3eb] p-7 sm:flex-row sm:items-center sm:p-9">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-lime text-ink"><BriefcaseBusiness size={20} /></div>
              <div className="max-w-2xl">
                <h4 className="text-lg font-semibold tracking-tight">Your next project belongs here.</h4>
                <p className="mt-2 text-sm leading-6 text-muted">Add finished client or freelance work to the project list. Include the challenge, your contribution, tools used, and a demo or repository link.</p>
              </div>
              <span className="sm:ml-auto sm:pl-4"><ArrowUpRight className="text-forest" size={21} /></span>
            </div>
          )}
        </section>

        <section id="skills" className="bg-ink py-20 text-white md:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 md:grid-cols-[.8fr_1.2fr] lg:px-12">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[.2em] text-lime">Tools &amp; technologies</p>
              <h2 className="text-4xl font-semibold leading-tight tracking-[-.05em] sm:text-5xl">What I work with<span className="text-lime">.</span></h2>
              <p className="mt-5 max-w-sm text-sm leading-6 text-white/60">A snapshot of the tools represented in my projects. I’m continuing to grow this toolkit.</p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="mb-4 text-xs font-semibold uppercase tracking-[.17em] text-white/45">Development</h3>
                <ul className="flex flex-wrap gap-2">{developmentSkills.map((skill) => <li key={skill} className="rounded-full border border-white/15 px-3.5 py-2 text-sm text-white/85">{skill}</li>)}</ul>
              </div>
              <div>
                <h3 className="mb-4 text-xs font-semibold uppercase tracking-[.17em] text-white/45">Data &amp; platforms</h3>
                <ul className="flex flex-wrap gap-2">{dataSkills.map((skill) => <li key={skill} className="rounded-full border border-white/15 px-3.5 py-2 text-sm text-white/85">{skill}</li>)}</ul>
              </div>
              <div className="sm:col-span-2">
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-[.17em] text-white/45">Good next steps</h3>
              <p className="max-w-xl text-sm leading-6 text-white/65">Explore Tailwind CSS, Git and GitHub, responsive design, REST APIs, and deployment. Add each to your résumé after building something you can confidently explain.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28 lg:px-12">
          <div className="relative overflow-hidden rounded-[28px] bg-lime p-8 sm:p-12 md:p-16">
            <div className="absolute -right-12 -top-24 h-72 w-72 rounded-full border border-ink/10 sm:right-10 sm:top-[-140px] sm:h-[440px] sm:w-[440px]" />
            <div className="relative max-w-2xl">
              <p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-forest">Have a project in mind?</p>
              <h2 className="text-4xl font-semibold leading-[1.04] tracking-[-.06em] sm:text-6xl">Let’s make something useful.</h2>
              <p className="mt-5 max-w-lg text-sm leading-6 text-ink/65">Have an opportunity or idea to discuss? I’d be glad to hear from you.</p>
              <a href="mailto:darwinortozar@gmail.com" className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-forest">
                <Mail size={16} /> darwinortozar@gmail.com <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-ink/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <span>© {new Date().getFullYear()} Darwin Ortozar</span>
          <div className="flex items-center gap-5">
            <a className="transition hover:text-forest" href="https://www.linkedin.com/in/darwin-ortozar-82b32b268/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="transition hover:text-forest" href="https://github.com/DarwinGit03" target="_blank" rel="noreferrer">GitHub</a>
            <a className="transition hover:text-forest" href="mailto:darwinortozar@gmail.com">Email</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

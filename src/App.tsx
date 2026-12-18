import { lazy, Suspense, useState, type FormEvent } from 'react'
import { ArrowUpRight, Boxes, BriefcaseBusiness, Languages, GraduationCap } from 'lucide-react'
import { projects, skills, type Project } from './portfolio'

const Chatbot = lazy(() => import('./components/Chatbot'))
const email = 'thokozanimntamb@gmail.com'
const cv = Object.values(import.meta.glob<string>('./assets/cv.pdf', {
  eager: true, query: '?url', import: 'default',
}))[0]
const images = import.meta.glob<string>('./assets/projects/*/*.{png,jpg,webp}', {
  eager: true, query: '?url', import: 'default',
})

function Contact() {
  const [status, setStatus] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('Sending…')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok || !(await response.json()).success) throw new Error()
      form.reset()
      setStatus('Thanks, your message was received.')
    } catch {
      setStatus('Could not confirm receipt. Please email me directly.')
    }
  }
  return <section id="contact" className="split">
    <div><small>Contact</small><h2>Let’s work together.</h2>
      <p>Have a junior role, internship or project in mind?</p>
      <a href={'mailto:' + email}>{email}</a>
      <div className="row">
        <a href="https://github.com/ThokozaniMntambo">GitHub ↗</a>
        <a href="https://www.linkedin.com/in/thokozani-mntambo">LinkedIn ↗</a>
      </div>
    </div>
    <form onSubmit={submit}>
      <label>Name<input required name="name" autoComplete="name" /></label>
      <label>Email<input required name="email" type="email" autoComplete="email" /></label>
      <label>Subject<input required name="subject" /></label>
      <label>Message<textarea required name="message" rows={4} /></label>
      <button className="cta" disabled={status === 'Sending…'}>Send message</button>
      <p role="status">{status}</p>
    </form>
  </section>
}

function Tags({items}: {items: string[]}) {
  return <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

function Home() {
  return <>
    <section className="hero">
      <small>Johannesburg, South Africa · Open to work</small>
      <h1>Thokozani <span>Mntambo</span></h1>
      <p>Software developer building tools for South African shop owners, job seekers and learners with React, TypeScript and Node.js.</p>
      <div className="row"><a className="cta" href="#projects">Explore my work ↓</a>
        <a href="#contact">Get in touch</a>
        {cv && <a download href={cv}>Download CV</a>}
      </div>
    </section>
    <section id="projects">
      <small>Portfolio</small><h2>Selected projects</h2>
      <div className="works">{projects.map((project, index) => {
        const Icon = [Boxes, GraduationCap, BriefcaseBusiness, Languages][index]
        return <a key={project.id} className="panel work" href={'?project=' + project.id}>
          <div className="line"><Icon size={32} aria-hidden /><ArrowUpRight aria-hidden /></div>
          <small>{index === 0 && 'Featured · '}{project.category}</small>
          <h3>{project.name}</h3><p>{project.overview}</p>
          <strong>View project →</strong>
        </a>
      })}</div>
    </section>
    <section id="about" className="split">
      <div><small>About me</small><h2>From shop counters to job searches.</h2></div>
      <div><p>I like building software around everyday decisions. In SmartStock AI, that means helping a shop owner see what to reorder. In ApplyIQ, it means helping a job seeker find the applications that need attention.</p>
      <p>I work across React interfaces, APIs and databases. I’m looking for an internship or junior developer role where I can contribute code and learn from a team.</p></div>
    </section>
    <section id="skills"><small>Skills</small><h2>Technologies I use</h2>
      <div className="grid">{Object.entries(skills).map(([title, items]) =>
        <div className="panel" key={title}><h3>{title}</h3><Tags items={items} /></div>)}</div>
    </section>
  </>
}

function Details({project}: {project: Project}) {
  return <article>
    <a href="./#projects">← All projects</a>
    <small>{project.category}</small><h1>{project.name}</h1>
    <p>{project.overview}</p>
    <div className="row">
      {project.demo && <a className="cta" href={project.demo}>Open live demo ↗</a>}
      {project.source && <a href={project.source}>View on GitHub ↗</a>}
    </div>
    {Object.entries(images).filter(([path]) => path.includes('/' + project.id + '/')).map(([path, url]) =>
      <img key={path} loading="lazy" src={url} alt={project.name + ' — ' + path.split('/').pop()?.split('.')[0].replaceAll('-', ' ')} />)}
    <h2>Problem solved</h2><p>{project.problem}</p>
    {!!project.features.length && <><h2>Key features</h2><ul>{project.features.map(item => <li key={item}>{item}</li>)}</ul></>}
    {!!project.stack.length && <><h2>Technology stack</h2><Tags items={project.stack} /></>}
    {project.architecture && <><h2>Architecture</h2><p>{project.architecture}</p></>}
    <a href="./#projects">← More projects</a>
  </article>
}

export default function App() {
  const id = new URLSearchParams(window.location.search).get('project')
  const project = projects.find(item => item.id === id)
  return <>
    <title>{project ? project.name + ' | Thokozani Mntambo' : 'Thokozani Mntambo | Software Developer'}</title>
    <meta name="description" content={project?.overview ?? 'Explore Thokozani Mntambo’s software projects in retail, career development and education in Johannesburg, South Africa.'} />
    <a className="skip" href="#main">Skip to content</a>
    <header><nav aria-label="Main"><a href="./" aria-label="Thokozani Mntambo home">TM.</a>
      <a href="./#projects">Projects</a><a href="./#about">About</a>
      <a href="./#skills">Skills</a><a href="#contact">Contact</a>
    </nav></header>
    <main id="main">
      {project ? <Details project={project} /> : id !== null ?
        <article><h1>Project unavailable</h1><a href="./#projects">Browse projects</a></article> : <Home />}
      <Contact />
    </main>
    <footer>© {new Date().getFullYear()} Thokozani Mntambo</footer>
    <Suspense fallback={null}><Chatbot /></Suspense>
  </>
}

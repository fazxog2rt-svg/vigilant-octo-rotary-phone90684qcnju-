import Head from 'next/head'

export default function Home() {
  const team = [
    {name:'Andra', role:'Lead Scripter'},
    {name:'Kyo', role:'Builder'},
    {name:'Zen', role:'UI Designer'},
  ]
  const devlogs = [
    {id:1, title:'Prototype: Vehicle Physics', date:'2025-09-28', body:'Prototype for mounts and vehicles complete.'},
    {id:2, title:'UI Update', date:'2025-10-04', body:'New HUD and inventory system implemented.'},
    {id:3, title:'Alpha Systems', date:'2025-11-12', body:'Core sim systems for resource gathering being tested.'},
  ]

  return (
    <div>
      <Head>
        <title>Creative Studio — Roblox Fantasy Simulator</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Creative Studio — Fantasy Simulator on Roblox. Coming 2026." />
        <link rel="icon" href="/logo.png" />
      </Head>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#home">
            <img src="/logo.png" alt="Creative Studio" className="logo" />
            <div className="brand-text"><span>Creative</span><small>Studio</small></div>
          </a>
          <nav className="nav">
            <a href="#projects">Projects</a>
            <a href="#devlog">Devlog</a>
            <a href="#team">Team</a>
            <a href="#join" className="cta">Join</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-video-bg" aria-hidden="true">
            {/* Placeholder animated gradient as video substitute.
                Replace with <video src="/hero.mp4" autoPlay loop muted /> in /public to use a real video */}
            <div className="animated-gradient"></div>
          </div>
          <div className="container hero-inner">
            <div className="hero-left">
              <h1>Creative Studio</h1>
              <p className="lead">We craft immersive fantasy simulator experiences on Roblox. Release: <strong>TBA 2026</strong>.</p>
              <div className="cta-row">
                <a className="button" href="#join">Join Our Discord</a>
                <a className="ghost" href="#devlog">Read Devlog</a>
              </div>
              <div className="meta-cards">
                <div className="card">Genre: <strong>Fantasy Simulator</strong></div>
                <div className="card">Status: <strong>In Development</strong></div>
                <div className="card">Progress: <strong id="progressPercent">68%</strong></div>
              </div>
            </div>
            <div className="hero-right">
              <div className="device-mock">
                <div className="screen">
                  <div className="mock-sky"></div>
                  <div className="mock-ground"></div>
                  <div className="mock-ship"></div>
                </div>
                <div className="countdown">Tentative release: 2026 — TBA</div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section container">
          <h2>Our Projects</h2>
          <div className="projects-grid">
            <article className="project">
              <div className="thumb">Concept Art</div>
              <h3>Game #1 — Title TBA</h3>
              <p>Fantasy simulator focused on exploration, mounts, and base-building.</p>
              <div className="project-meta">Engine: Roblox | Mode: Multiplayer</div>
            </article>
            <article className="project small">
              <h4>Roadmap</h4>
              <ol>
                <li>Prototype (Done)</li>
                <li>Alpha: Core Systems (In Progress)</li>
                <li>Closed Beta</li>
                <li>Launch 2026</li>
              </ol>
            </article>
          </div>
        </section>

        <section id="devlog" className="section alt container">
          <h2>Devlog</h2>
          <div className="devlog-list">
            {devlogs.map(d => (
              <div className="log" key={d.id}>
                <strong>{d.title}</strong> <div className="muted small">{d.date}</div>
                <p>{d.body}</p>
              </div>
            ))}
          </div>
          <a href="#join" className="button small">Join our community to get beta keys</a>
        </section>

        <section id="team" className="section container">
          <h2>Team</h2>
          <div className="team-grid">
            {team.map((m, i) => (
              <div className="member" key={i}>
                <div className="avatar"></div>
                <div><strong>{m.name}</strong><div className="muted">{m.role}</div></div>
              </div>
            ))}
          </div>
        </section>

        <section id="join" className="section container">
          <h2>Join Creative Studio</h2>
          <p>Not hiring full-time yet. Leave a short message and portfolio link — we'll reach out if a role fits.</p>
          <form className="join-form" onSubmit={(e)=>{e.preventDefault(); alert('Demo: form submit would send to backend'); }}>
            <input name="name" placeholder="Your name / handle" required />
            <input name="role" placeholder="Role (scripter / builder / artist)" required />
            <input name="link" placeholder="Portfolio / Roblox profile / Discord" />
            <textarea name="note" placeholder="Short note (1-2 sentences)"></textarea>
            <button className="button">Send (demo)</button>
            <p className="muted">Note: This demo form doesn't send — connect backend to collect.</p>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div>© {new Date().getFullYear()} Creative Studio — Roblox Game Dev</div>
          <div className="social">
            <a href="#">Discord</a>
            <a href="#">Roblox Group</a>
            <a href="#">YouTube</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

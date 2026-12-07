const github = 'https://github.com/KimQuynh29'

function App() {
  return (
    <div className="page" id="top">
      <header className="site-header">
        <a className="brand" href="#top">Kim Quynh<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#work">Work</a>
        </nav>
      </header>

      <main>
        <section className="hero" aria-labelledby="intro">
          <div>
            <p className="eyebrow">Hi, I’m Kim Quynh</p>
            <h1 id="intro">I build for <br />the <em>web.</em></h1>
            <p className="intro">A personal portfolio for my web projects and experiments.</p>
            <a className="button" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orb" />
            <div className="orbit" />
          </div>
        </section>

        <section className="detail" id="about" aria-labelledby="about-title">
          <h2 id="about-title">About</h2>
          <p>I use this space to share what I’m building as I explore front-end development with React.</p>
        </section>

        <section className="detail" id="work" aria-labelledby="work-title">
          <h2 id="work-title">Work</h2>
          <div>
            <h3>Personal portfolio</h3>
            <p>A responsive landing page built with React and Vite.</p>
            <a className="text-link" href={github + '/portfolio'}>View source <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>

      <footer>
        <span>Kim Quynh</span>
        <a href={github}>GitHub <span aria-hidden="true">↗</span></a>
      </footer>
    </div>
  )
}

export default App

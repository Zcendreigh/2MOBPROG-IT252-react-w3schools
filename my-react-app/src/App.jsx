import './App.css'

function App() {
  return (
    <>
      <header className="bar">
        <div className="wrap">
          <a className="name" href="#top">Zcendreigh Desoloc</a>
          <nav aria-label="Sections">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#school">School</a>
          </nav>
        </div>
      </header>

      <main className="wrap" id="top">
        <div className="hero">
          <p className="label">Computer servicing student</p>
          <h1>Hi, I'm Zcendreigh Desoloc.</h1>
          <p className="lead">
            I'm good at hardware, troubleshooting and CSS. I study computer
            servicing at Asia Pacific College.
          </p>
          <ul className="chips">
            <li>Hardware</li>
            <li>Troubleshooting</li>
            <li>CSS</li>
            <li>Computer Servicing</li>
          </ul>
        </div>

        <section id="about">
          <h2>About me</h2>
          <p>
            I'm a student taking up computer servicing. I enjoy working with the
            physical parts of a computer, figuring out why something is not
            working, and getting it running again.
          </p>
          <p>
            I also like web design. I use CSS to make pages look clean, readable
            and easy to use on both phones and computers.
          </p>
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <ul className="cards">
            <li className="card">
              <h3>Hardware</h3>
              <p>Identifying computer parts, installing them, and replacing the ones that fail.</p>
            </li>
            <li className="card">
              <h3>Troubleshooting</h3>
              <p>Finding the real cause of a problem, fixing it, and checking that it is solved.</p>
            </li>
            <li className="card">
              <h3>CSS</h3>
              <p>Styling web pages with good layouts, spacing and colors that work on any screen.</p>
            </li>
          </ul>
        </section>

        <section id="process">
          <h2>How I troubleshoot</h2>
          <ol className="steps">
            <li><div><strong>Identify</strong><span>Ask what happened and see the problem myself.</span></div></li>
            <li><div><strong>Isolate</strong><span>Test one part at a time until I find the cause.</span></div></li>
            <li><div><strong>Fix</strong><span>Replace, reseat or reconfigure the part at fault.</span></div></li>
            <li><div><strong>Verify</strong><span>Run it again and make sure the problem is gone.</span></div></li>
          </ol>
        </section>

        <section id="school">
          <h2>School</h2>
          <div className="school">
            <h3>Asia Pacific College</h3>
            <p className="muted">Currently studying computer servicing.</p>
          </div>
        </section>

        <footer>
          <span>Zcendreigh Desoloc</span>
          <span>Computer servicing · Asia Pacific College</span>
        </footer>
      </main>
    </>
  )
}

export default App

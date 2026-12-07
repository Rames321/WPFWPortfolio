import { Link } from 'react-router'

function OverMijPagina() {
  return (
    <>
      <section>
        <h1>Rames Saljuqi</h1>
        <p className="intro">Full stack developer en student Software Engineering aan De Haagse Hogeschool.</p>
        <p>Full stack developer met passie voor innovatieve weboplossingen en AI. Python, JavaScript en Machine Learning.</p>
        <p><Link to="/projecten">Bekijk mijn projecten</Link></p>
      </section>

      <section>
        <h2>Over mij</h2>
        <div className="over-mij">
          <img className="avatar" src="/images/logo.svg" width="200" height="200"
            alt="Getekende avatar van mij met een laptop vol code, in een goudkleurige cirkel" />
          <div>
            <p>Ik studeer Software Engineering aan de Haagse Hogeschool. Specialisatie in Python, Java, C#, SQL en Machine Learning. Gepassioneerd over het creëren van moderne weboplossingen.</p>
            <ul>
              <li><strong>Opleiding:</strong> Software Engineering student</li>
              <li><strong>Specialisatie:</strong> Full Stack Development &amp; AI/ML</li>
              <li><strong>Focus:</strong> processen automatiseren met AI</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2>Ervaring</h2>
        <article>
          <h3>Fleetdriver | Fleetport</h3>
          <p className="meta">2025 – heden</p>
          <p>Lease auto's vervoerd en logistieke taken uitgevoerd. Contact gehad met grote bedrijven en het bedrijfsleven. Sociale skills ontwikkeld en zelfstandigheid vergroot.</p>
        </article>
        <article>
          <h3>Freelancer | Youngones</h3>
          <p className="meta">2023 – Heden</p>
          <p>Verschillende klussen uitgevoerd. Daarnaast websites gemaakt voor vrienden en bekenden als bijzaak.</p>
        </article>
      </section>

      <section>
        <h2>Opleiding</h2>
        <article>
          <h3>HBO-ICT Software Engineering | De Haagse Hogeschool</h3>
          <p className="meta">2024 – heden</p>
          <p>Opleiding Software Engineering, met focus op praktisch ontwikkelen en moderne technologieën.</p>
        </article>
        <article>
          <h3>HAVO</h3>
          <p className="meta">2019 – 2024</p>
          <p>Afgerond met bedrijfseconomie en informatica als profiel. Sterke interesse in technologie en programmeren ontwikkeld tijdens deze periode.</p>
        </article>
      </section>

      <section>
        <h2>Skills</h2>
        <div className="skills">
          <div>
            <h3>Talen</h3>
            <ul>
              <li>Python</li>
              <li>Java</li>
              <li>C#</li>
              <li>JavaScript</li>
              <li>HTML/CSS</li>
            </ul>
          </div>
          <div>
            <h3>Databases</h3>
            <ul>
              <li>MySQL</li>
              <li>PostgreSQL</li>
            </ul>
          </div>
          <div>
            <h3>Frameworks</h3>
            <ul>
              <li>Flask</li>
              <li>React</li>
            </ul>
          </div>
          <div>
            <h3>Specialisaties</h3>
            <ul>
              <li>Power BI</li>
              <li>Embedded Systems</li>
              <li>Computer Networks</li>
              <li>Machine Learning</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2>Contact</h2>
        <p>Een vraag, idee of project? <Link to="/contact">Stuur een bericht</Link>.</p>
        <ul>
          <li><a href="mailto:Rames.saljuqi111@gmail.com">Rames.saljuqi111@gmail.com</a></li>
          <li><a href="https://github.com/Rames321">GitHub</a></li>
          <li><a href="https://www.linkedin.com/in/rames-saljuqi-15158a3b5/">LinkedIn</a></li>
        </ul>
      </section>
    </>
  )
}

export default OverMijPagina

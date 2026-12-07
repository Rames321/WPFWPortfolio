import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { getProjects } from '../api/projects.js'
import GithubRepos from '../components/GithubRepos.jsx'
import Melding from '../components/Melding.jsx'
import ProjectKaart from '../components/ProjectKaart.jsx'
import { kanBewerken, useGebruiker } from '../context/GebruikerContext.js'

const ALLE = 'Alle'

function ProjectenPagina() {
  const [projecten, setProjecten] = useState([])
  const [status, setStatus] = useState('laden')
  const [filter, setFilter] = useState(ALLE)
  const location = useLocation()
  const { gebruiker } = useGebruiker()

  useEffect(() => {
    const controller = new AbortController()

    getProjects(controller.signal)
      .then((data) => {
        setProjecten(data)
        setStatus('klaar')
      })
      .catch((fout) => {
        if (fout.name === 'AbortError') return
        setStatus('fout')
      })

    return () => controller.abort()
  }, [])

  const categorieen = [...new Set(projecten.map((project) => project.categorie))].sort((a, b) => a.localeCompare(b, 'nl'))
  const gefilterd = filter === ALLE ? projecten : projecten.filter((project) => project.categorie === filter)

  return (
    <>
      <section>
        <h1>Projecten</h1>
        <p className="intro">Een selectie van wat ik gebouwd heb, van websites tot AI-prototypes. Bij elk project staat een link naar de broncode.</p>
        {kanBewerken(gebruiker) && <p><Link className="knop" to="/projecten/nieuw">Nieuw project</Link></p>}
        {location.state?.melding && <Melding tekst={location.state.melding} />}
      </section>

      <section>
        <h2>Alle projecten</h2>
        {status === 'laden' && <Melding tekst="Projecten laden..." />}
        {status === 'fout' && <Melding soort="fout" tekst="De projecten konden niet geladen worden. Draait de API?" />}
        {status === 'klaar' && projecten.length === 0 && <Melding tekst="Er zijn nog geen projecten." />}
        {status === 'klaar' && projecten.length > 0 && (
          <>
            <div className="filters" role="group" aria-label="Filter op categorie">
              {[ALLE, ...categorieen].map((categorie) => (
                <button key={categorie} type="button" aria-pressed={filter === categorie} onClick={() => setFilter(categorie)}>
                  {categorie}
                </button>
              ))}
            </div>
            <p className="meta" aria-live="polite">{gefilterd.length} van {projecten.length} projecten</p>
            <div className="projecten-lijst">
              {gefilterd.map((project) => (
                <ProjectKaart key={project.id} project={project} />
              ))}
            </div>
          </>
        )}
      </section>

      <GithubRepos />
    </>
  )
}

export default ProjectenPagina

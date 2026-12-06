import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { getProjects } from '../api/projects.js'
import Melding from '../components/Melding.jsx'
import ProjectKaart from '../components/ProjectKaart.jsx'
import { kanBewerken, useGebruiker } from '../context/GebruikerContext.js'

function ProjectenPagina() {
  const [projecten, setProjecten] = useState([])
  const [status, setStatus] = useState('laden')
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

  return (
    <>
      <h1>Projecten</h1>
      {kanBewerken(gebruiker) && <p><Link className="knop" to="/projecten/nieuw">Nieuw project</Link></p>}
      {location.state?.melding && <Melding tekst={location.state.melding} />}
      {status === 'laden' && <Melding tekst="Projecten laden..." />}
      {status === 'fout' && <Melding soort="fout" tekst="De projecten konden niet geladen worden. Draait de API?" />}
      {status === 'klaar' && projecten.length === 0 && <Melding tekst="Er zijn nog geen projecten." />}
      {status === 'klaar' && projecten.map((project) => (
        <ProjectKaart key={project.id} project={project} />
      ))}
    </>
  )
}

export default ProjectenPagina

import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { getProject } from '../api/projects.js'
import Melding from '../components/Melding.jsx'

function ProjectDetailPagina() {
  const { id } = useParams()
  const [resultaat, setResultaat] = useState({ id: null, status: 'laden', project: null })

  useEffect(() => {
    const controller = new AbortController()

    getProject(id, controller.signal)
      .then((data) => {
        setResultaat({ id, status: 'klaar', project: data })
      })
      .catch((fout) => {
        if (fout.name === 'AbortError') return
        const status = fout.status === 404 || fout.status === 400 ? 'onbekend' : 'fout'
        setResultaat({ id, status, project: null })
      })

    return () => controller.abort()
  }, [id])

  const status = resultaat.id === id ? resultaat.status : 'laden'
  const project = resultaat.project

  return (
    <main>
      <p><Link to="/projecten">← Terug naar projecten</Link></p>
      {status === 'laden' && <Melding tekst="Project laden..." />}
      {status === 'fout' && <Melding soort="fout" tekst="Het project kon niet geladen worden. Draait de API?" />}
      {status === 'onbekend' && <Melding soort="fout" tekst={`Er bestaat geen project met id ${id}.`} />}
      {status === 'klaar' && (
        <article>
          <h1>{project.titel}</h1>
          <p className="meta">{project.categorie} · {new Date(project.datum).toLocaleDateString('nl-NL')}</p>
          <p>{project.beschrijving}</p>
          <p><a href={project.gitHubUrl}>Broncode op GitHub</a></p>
        </article>
      )}
    </main>
  )
}

export default ProjectDetailPagina

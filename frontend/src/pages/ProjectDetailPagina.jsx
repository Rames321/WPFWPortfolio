import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router'
import { deleteProject, getProject } from '../api/projects.js'
import ApiFoutMelding from '../components/ApiFoutMelding.jsx'
import Melding from '../components/Melding.jsx'
import { kanBewerken, useGebruiker } from '../context/GebruikerContext.js'

function ProjectDetailPagina() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { gebruiker } = useGebruiker()
  const [resultaat, setResultaat] = useState({ id: null, status: 'laden', project: null })
  const [verwijderFout, setVerwijderFout] = useState(null)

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

  async function verwijder() {
    if (!window.confirm(`Weet je zeker dat je "${project.titel}" wilt verwijderen?`)) return

    try {
      await deleteProject(id)
      navigate('/projecten', { state: { melding: `Project "${project.titel}" verwijderd.` } })
    } catch (fout) {
      setVerwijderFout(fout)
    }
  }

  const status = resultaat.id === id ? resultaat.status : 'laden'
  const project = resultaat.project

  return (
    <>
      <p><Link to="/projecten">← Terug naar projecten</Link></p>
      {location.state?.melding && <Melding tekst={location.state.melding} />}
      {status === 'laden' && <Melding tekst="Project laden..." />}
      {status === 'fout' && <Melding soort="fout" tekst="Het project kon niet geladen worden. Draait de API?" />}
      {status === 'onbekend' && <Melding soort="fout" tekst={`Er bestaat geen project met id ${id}.`} />}
      {status === 'klaar' && (
        <article>
          <h1>{project.titel}</h1>
          <p className="meta">{project.categorie} · {new Date(project.datum).toLocaleDateString('nl-NL')}</p>
          <p>{project.beschrijving}</p>
          <p><a href={project.gitHubUrl}>Broncode op GitHub</a></p>
          {kanBewerken(gebruiker) && (
            <div className="acties">
              <Link className="knop" to={`/projecten/${id}/bewerken`}>Bewerken</Link>
              <button type="button" className="knop-gevaar" onClick={verwijder}>Verwijderen</button>
            </div>
          )}
          <ApiFoutMelding fout={verwijderFout} />
        </article>
      )}
    </>
  )
}

export default ProjectDetailPagina

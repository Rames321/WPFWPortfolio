import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { getProject, updateProject } from '../api/projects.js'
import Melding from '../components/Melding.jsx'
import ProjectFormulier from '../components/ProjectFormulier.jsx'

function ProjectBewerkenPagina() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [resultaat, setResultaat] = useState({ id: null, status: 'laden', project: null })

  useEffect(() => {
    const controller = new AbortController()

    getProject(id, controller.signal)
      .then((data) => {
        setResultaat({ id, status: 'klaar', project: { ...data, datum: data.datum.slice(0, 10) } })
      })
      .catch((fout) => {
        if (fout.name === 'AbortError') return
        const status = fout.status === 404 || fout.status === 400 ? 'onbekend' : 'fout'
        setResultaat({ id, status, project: null })
      })

    return () => controller.abort()
  }, [id])

  async function opslaan(project) {
    await updateProject(id, project)
    navigate(`/projecten/${id}`, { state: { melding: 'Wijzigingen opgeslagen.' } })
  }

  const status = resultaat.id === id ? resultaat.status : 'laden'

  return (
    <>
      <p><Link to={`/projecten/${id}`}>← Terug naar project</Link></p>
      <h1>Project bewerken</h1>
      {status === 'laden' && <Melding tekst="Project laden..." />}
      {status === 'fout' && <Melding soort="fout" tekst="Het project kon niet geladen worden. Draait de API?" />}
      {status === 'onbekend' && <Melding soort="fout" tekst={`Er bestaat geen project met id ${id}.`} />}
      {status === 'klaar' && (
        <ProjectFormulier key={id} begin={resultaat.project} knopTekst="Wijzigingen opslaan" onOpslaan={opslaan} />
      )}
    </>
  )
}

export default ProjectBewerkenPagina

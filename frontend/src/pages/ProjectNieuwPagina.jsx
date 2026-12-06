import { useNavigate } from 'react-router'
import { createProject } from '../api/projects.js'
import ProjectFormulier from '../components/ProjectFormulier.jsx'

function ProjectNieuwPagina() {
  const navigate = useNavigate()

  async function opslaan(project) {
    const nieuw = await createProject(project)
    navigate(`/projecten/${nieuw.id}`, { state: { melding: 'Project toegevoegd.' } })
  }

  return (
    <>
      <h1>Nieuw project</h1>
      <ProjectFormulier knopTekst="Project toevoegen" onOpslaan={opslaan} />
    </>
  )
}

export default ProjectNieuwPagina

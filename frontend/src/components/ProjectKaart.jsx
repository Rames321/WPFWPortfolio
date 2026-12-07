import { Link } from 'react-router'

function ProjectKaart({ project }) {
  return (
    <article>
      <h3>{project.titel}</h3>
      <p className="meta">{new Date(project.datum).toLocaleDateString('nl-NL', { month: 'long', year: 'numeric' })}</p>
      <p>{project.beschrijving}</p>
      <ul className="tech">
        <li>{project.categorie}</li>
      </ul>
      <p className="links">
        <Link to={`/projecten/${project.id}`} aria-label={`Details van ${project.titel}`}>Details</Link>
        <a href={project.gitHubUrl}>Broncode op GitHub</a>
      </p>
    </article>
  )
}

export default ProjectKaart

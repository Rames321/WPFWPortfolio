import { Link } from 'react-router'

function ProjectKaart({ project }) {
  return (
    <article className="kaart">
      <h2>
        <Link to={`/projecten/${project.id}`}>{project.titel}</Link>
      </h2>
      <p className="meta">{project.categorie} · {new Date(project.datum).toLocaleDateString('nl-NL')}</p>
      <p>{project.beschrijving}</p>
    </article>
  )
}

export default ProjectKaart

import { useNavigate } from 'react-router'
import { createBlogpost } from '../api/blogposts.js'
import BlogpostFormulier from '../components/BlogpostFormulier.jsx'

function BlogpostNieuwPagina() {
  const navigate = useNavigate()

  async function opslaan(blogpost) {
    const nieuw = await createBlogpost(blogpost)
    navigate(`/blog/${nieuw.id}`, { state: { melding: 'Blogpost toegevoegd.' } })
  }

  return (
    <>
      <h1>Nieuwe blogpost</h1>
      <BlogpostFormulier knopTekst="Blogpost toevoegen" onOpslaan={opslaan} />
    </>
  )
}

export default BlogpostNieuwPagina

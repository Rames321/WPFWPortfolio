import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { getBlogpost, updateBlogpost } from '../api/blogposts.js'
import BlogpostFormulier from '../components/BlogpostFormulier.jsx'
import Melding from '../components/Melding.jsx'

function BlogpostBewerkenPagina() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [resultaat, setResultaat] = useState({ id: null, status: 'laden', blogpost: null })

  useEffect(() => {
    const controller = new AbortController()

    getBlogpost(id, controller.signal)
      .then((data) => {
        setResultaat({ id, status: 'klaar', blogpost: { ...data, publicatiedatum: data.publicatiedatum.slice(0, 10) } })
      })
      .catch((fout) => {
        if (fout.name === 'AbortError') return
        const status = fout.status === 404 || fout.status === 400 ? 'onbekend' : 'fout'
        setResultaat({ id, status, blogpost: null })
      })

    return () => controller.abort()
  }, [id])

  async function opslaan(blogpost) {
    await updateBlogpost(id, blogpost)
    navigate(`/blog/${id}`, { state: { melding: 'Wijzigingen opgeslagen.' } })
  }

  const status = resultaat.id === id ? resultaat.status : 'laden'

  return (
    <>
      <p><Link to={`/blog/${id}`}>← Terug naar blogpost</Link></p>
      <h1>Blogpost bewerken</h1>
      {status === 'laden' && <Melding tekst="Blogpost laden..." />}
      {status === 'fout' && <Melding soort="fout" tekst="De blogpost kon niet geladen worden. Draait de API?" />}
      {status === 'onbekend' && <Melding soort="fout" tekst={`Er bestaat geen blogpost met id ${id}.`} />}
      {status === 'klaar' && (
        <BlogpostFormulier key={id} begin={resultaat.blogpost} knopTekst="Wijzigingen opslaan" onOpslaan={opslaan} />
      )}
    </>
  )
}

export default BlogpostBewerkenPagina

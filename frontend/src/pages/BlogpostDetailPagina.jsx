import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router'
import { deleteBlogpost, getBlogpost } from '../api/blogposts.js'
import ApiFoutMelding from '../components/ApiFoutMelding.jsx'
import Melding from '../components/Melding.jsx'
import { kanBewerken, useGebruiker } from '../context/GebruikerContext.js'

function BlogpostDetailPagina() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { gebruiker } = useGebruiker()
  const [resultaat, setResultaat] = useState({ id: null, status: 'laden', blogpost: null })
  const [verwijderFout, setVerwijderFout] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    getBlogpost(id, controller.signal)
      .then((data) => {
        setResultaat({ id, status: 'klaar', blogpost: data })
      })
      .catch((fout) => {
        if (fout.name === 'AbortError') return
        const status = fout.status === 404 || fout.status === 400 ? 'onbekend' : 'fout'
        setResultaat({ id, status, blogpost: null })
      })

    return () => controller.abort()
  }, [id])

  async function verwijder() {
    if (!window.confirm(`Weet je zeker dat je "${blogpost.titel}" wilt verwijderen?`)) return

    try {
      await deleteBlogpost(id)
      navigate('/blog', { state: { melding: `Blogpost "${blogpost.titel}" verwijderd.` } })
    } catch (fout) {
      setVerwijderFout(fout)
    }
  }

  const status = resultaat.id === id ? resultaat.status : 'laden'
  const blogpost = resultaat.blogpost

  return (
    <>
      <p><Link to="/blog">← Terug naar blog</Link></p>
      {location.state?.melding && <Melding tekst={location.state.melding} />}
      {status === 'laden' && <Melding tekst="Blogpost laden..." />}
      {status === 'fout' && <Melding soort="fout" tekst="De blogpost kon niet geladen worden. Draait de API?" />}
      {status === 'onbekend' && <Melding soort="fout" tekst={`Er bestaat geen blogpost met id ${id}.`} />}
      {status === 'klaar' && (
        <article>
          <h1>{blogpost.titel}</h1>
          <p className="meta">{new Date(blogpost.publicatiedatum).toLocaleDateString('nl-NL')}</p>
          <p className="inhoud">{blogpost.inhoud}</p>
          {kanBewerken(gebruiker) && (
            <div className="acties">
              <Link className="knop" to={`/blog/${id}/bewerken`}>Bewerken</Link>
              <button type="button" className="knop-gevaar" onClick={verwijder}>Verwijderen</button>
            </div>
          )}
          <ApiFoutMelding fout={verwijderFout} />
        </article>
      )}
    </>
  )
}

export default BlogpostDetailPagina

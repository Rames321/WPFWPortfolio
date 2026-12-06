import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { getBlogpost } from '../api/blogposts.js'
import Melding from '../components/Melding.jsx'

function BlogpostDetailPagina() {
  const { id } = useParams()
  const [resultaat, setResultaat] = useState({ id: null, status: 'laden', blogpost: null })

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

  const status = resultaat.id === id ? resultaat.status : 'laden'
  const blogpost = resultaat.blogpost

  return (
    <main>
      <p><Link to="/blog">← Terug naar blog</Link></p>
      {status === 'laden' && <Melding tekst="Blogpost laden..." />}
      {status === 'fout' && <Melding soort="fout" tekst="De blogpost kon niet geladen worden. Draait de API?" />}
      {status === 'onbekend' && <Melding soort="fout" tekst={`Er bestaat geen blogpost met id ${id}.`} />}
      {status === 'klaar' && (
        <article>
          <h1>{blogpost.titel}</h1>
          <p className="meta">{new Date(blogpost.publicatiedatum).toLocaleDateString('nl-NL')}</p>
          <p className="inhoud">{blogpost.inhoud}</p>
        </article>
      )}
    </main>
  )
}

export default BlogpostDetailPagina

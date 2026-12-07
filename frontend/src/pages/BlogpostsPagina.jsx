import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { getBlogposts } from '../api/blogposts.js'
import BlogpostKaart from '../components/BlogpostKaart.jsx'
import Melding from '../components/Melding.jsx'
import { kanBewerken, useGebruiker } from '../context/GebruikerContext.js'

function BlogpostsPagina() {
  const [blogposts, setBlogposts] = useState([])
  const [status, setStatus] = useState('laden')
  const location = useLocation()
  const { gebruiker } = useGebruiker()

  useEffect(() => {
    const controller = new AbortController()

    getBlogposts(controller.signal)
      .then((data) => {
        setBlogposts(data)
        setStatus('klaar')
      })
      .catch((fout) => {
        if (fout.name === 'AbortError') return
        setStatus('fout')
      })

    return () => controller.abort()
  }, [])

  const nieuwsteEerst = [...blogposts].sort((a, b) => b.publicatiedatum.localeCompare(a.publicatiedatum))

  return (
    <>
      <section>
        <h1>Blog</h1>
        <p className="intro">Wat ik bouw, leer en tegenkom tijdens mijn studie.</p>
        {kanBewerken(gebruiker) && <p><Link className="knop" to="/blog/nieuw">Nieuwe blogpost</Link></p>}
        {location.state?.melding && <Melding tekst={location.state.melding} />}
      </section>

      <section>
        <h2>Nieuwste posts</h2>
        {status === 'laden' && <Melding tekst="Blogposts laden..." />}
        {status === 'fout' && <Melding soort="fout" tekst="De blogposts konden niet geladen worden. Draait de API?" />}
        {status === 'klaar' && blogposts.length === 0 && <Melding tekst="Er zijn nog geen blogposts." />}
        {status === 'klaar' && nieuwsteEerst.map((blogpost) => (
          <BlogpostKaart key={blogpost.id} blogpost={blogpost} />
        ))}
      </section>
    </>
  )
}

export default BlogpostsPagina

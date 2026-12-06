import { useEffect, useState } from 'react'
import { getBlogposts } from '../api/blogposts.js'
import BlogpostKaart from '../components/BlogpostKaart.jsx'
import Melding from '../components/Melding.jsx'

function BlogpostsPagina() {
  const [blogposts, setBlogposts] = useState([])
  const [status, setStatus] = useState('laden')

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

  return (
    <main>
      <h1>Blog</h1>
      {status === 'laden' && <Melding tekst="Blogposts laden..." />}
      {status === 'fout' && <Melding soort="fout" tekst="De blogposts konden niet geladen worden. Draait de API?" />}
      {status === 'klaar' && blogposts.length === 0 && <Melding tekst="Er zijn nog geen blogposts." />}
      {status === 'klaar' && blogposts.map((blogpost) => (
        <BlogpostKaart key={blogpost.id} blogpost={blogpost} />
      ))}
    </main>
  )
}

export default BlogpostsPagina

import { Link } from 'react-router'

function BlogpostKaart({ blogpost }) {
  const samenvatting = blogpost.inhoud.length > 200
    ? blogpost.inhoud.slice(0, 200) + '...'
    : blogpost.inhoud

  return (
    <article className="kaart">
      <h2>
        <Link to={`/blog/${blogpost.id}`}>{blogpost.titel}</Link>
      </h2>
      <p className="meta">{new Date(blogpost.publicatiedatum).toLocaleDateString('nl-NL')}</p>
      <p>{samenvatting}</p>
    </article>
  )
}

export default BlogpostKaart

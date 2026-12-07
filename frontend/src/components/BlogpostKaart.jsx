import { Link } from 'react-router'

function BlogpostKaart({ blogpost }) {
  const samenvatting = blogpost.inhoud.length > 200
    ? blogpost.inhoud.slice(0, 200) + '...'
    : blogpost.inhoud

  return (
    <article>
      <h3>
        <Link to={`/blog/${blogpost.id}`}>{blogpost.titel}</Link>
      </h3>
      <p className="meta">
        <time dateTime={blogpost.publicatiedatum.slice(0, 10)}>
          {new Date(blogpost.publicatiedatum).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' })}
        </time>
      </p>
      <p className="blog-tekst">{samenvatting}</p>
    </article>
  )
}

export default BlogpostKaart

import { Link, useLocation } from 'react-router'

function NietGevondenPagina() {
  const location = useLocation()

  return (
    <>
      <h1>Pagina niet gevonden</h1>
      <p>De pagina <code>{location.pathname}</code> bestaat niet.</p>
      <p>Ga naar de <Link to="/projecten">projecten</Link> of de <Link to="/blog">blog</Link>.</p>
    </>
  )
}

export default NietGevondenPagina

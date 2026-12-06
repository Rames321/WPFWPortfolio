import { Link, NavLink, Outlet } from 'react-router'

function Layout() {
  return (
    <>
      <a className="skiplink" href="#inhoud">Naar de inhoud</a>
      <header>
        <p className="site-naam"><Link to="/">Rames Saljuqi</Link></p>
        <nav aria-label="Hoofdmenu">
          <ul>
            <li><NavLink to="/projecten">Projecten</NavLink></li>
            <li><NavLink to="/blog">Blog</NavLink></li>
          </ul>
        </nav>
      </header>
      <main id="inhoud" tabIndex="-1">
        <Outlet />
      </main>
      <footer>
        <p>© 2026 Rames Saljuqi</p>
      </footer>
    </>
  )
}

export default Layout

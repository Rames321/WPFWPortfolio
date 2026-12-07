import { Link, NavLink, Outlet, useNavigate } from 'react-router'
import { logout } from '../api/auth.js'
import { useGebruiker } from '../context/GebruikerContext.js'

function Layout() {
  const { gebruiker, setGebruiker, laden } = useGebruiker()
  const navigate = useNavigate()

  async function uitloggen() {
    await logout()
    setGebruiker(null)
    navigate('/')
  }

  return (
    <>
      <a className="skiplink" href="#hoofdinhoud">Naar de inhoud</a>
      <header>
        <p className="site-naam"><Link to="/">Rames Saljuqi</Link></p>
        <nav aria-label="Hoofdmenu">
          <ul>
            <li><NavLink to="/" end>Over mij</NavLink></li>
            <li><NavLink to="/projecten">Projecten</NavLink></li>
            <li><NavLink to="/blog">Blog</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
            {!laden && !gebruiker && (
              <li><NavLink to="/inloggen">Inloggen</NavLink></li>
            )}
            {!laden && gebruiker && (
              <li><button type="button" className="link-knop" onClick={uitloggen}>Uitloggen</button></li>
            )}
          </ul>
        </nav>
        {!laden && gebruiker && (
          <p className="ingelogd meta">Ingelogd als {gebruiker.email} ({gebruiker.rollen.join(', ')})</p>
        )}
      </header>
      <main id="hoofdinhoud" tabIndex="-1">
        <Outlet />
      </main>
      <footer>
        <p>&copy; 2026 Rames Saljuqi | gemaakt met React &amp; ASP.NET Core · gehost op Azure</p>
      </footer>
    </>
  )
}

export default Layout

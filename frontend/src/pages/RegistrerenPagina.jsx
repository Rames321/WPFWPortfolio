import { useState } from 'react'
import { Link } from 'react-router'
import { register } from '../api/auth.js'
import FoutenLijst from '../components/FoutenLijst.jsx'
import Melding from '../components/Melding.jsx'

function RegistrerenPagina() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fouten, setFouten] = useState([])
  const [nieuweGebruiker, setNieuweGebruiker] = useState(null)
  const [bezig, setBezig] = useState(false)

  async function verstuur(event) {
    event.preventDefault()
    setBezig(true)
    setFouten([])

    try {
      const gebruiker = await register(email, password)
      setNieuweGebruiker(gebruiker)
      setPassword('')
    } catch (fout) {
      if (fout.fouten) {
        setFouten(Object.values(fout.fouten).flat())
      } else {
        setFouten(['Registreren lukte niet. Draait de API?'])
      }
    } finally {
      setBezig(false)
    }
  }

  if (nieuweGebruiker) {
    return (
      <>
        <h1>Registreren</h1>
        <Melding tekst={`Account aangemaakt voor ${nieuweGebruiker.email} met rol ${nieuweGebruiker.rollen.join(', ')}.`} />
        <p><Link to="/inloggen">Ga naar inloggen</Link></p>
      </>
    )
  }

  return (
    <>
      <h1>Registreren</h1>
      <p>Een nieuw account krijgt de rol Gast: je kunt alles bekijken maar niets wijzigen.</p>
      <form className="formulier" onSubmit={verstuur}>
        <div className="veld">
          <label htmlFor="email">E-mailadres</label>
          <input id="email" type="email" autoComplete="email" required
            value={email} onChange={(event) => setEmail(event.target.value)} />
        </div>

        <div className="veld">
          <label htmlFor="password">Wachtwoord</label>
          <p id="password-uitleg" className="hint">Minimaal 6 tekens.</p>
          <input id="password" type="password" autoComplete="new-password" required minLength="6"
            aria-describedby="password-uitleg"
            value={password} onChange={(event) => setPassword(event.target.value)} />
        </div>

        <FoutenLijst fouten={fouten} />

        <button type="submit" disabled={bezig}>{bezig ? 'Bezig met registreren...' : 'Account maken'}</button>
      </form>
      <p>Al een account? <Link to="/inloggen">Log hier in</Link>.</p>
    </>
  )
}

export default RegistrerenPagina

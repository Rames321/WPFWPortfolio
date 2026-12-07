import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { login } from '../api/auth.js'
import FoutenLijst from '../components/FoutenLijst.jsx'
import { useGebruiker } from '../context/GebruikerContext.js'

function InloggenPagina() {
  const { setGebruiker } = useGebruiker()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fouten, setFouten] = useState([])
  const [bezig, setBezig] = useState(false)

  async function verstuur(event) {
    event.preventDefault()
    setBezig(true)
    setFouten([])

    try {
      const gebruiker = await login(email, password)
      setGebruiker(gebruiker)
      navigate('/projecten')
    } catch (fout) {
      if (fout.status === 401) {
        setFouten(['E-mailadres of wachtwoord klopt niet.'])
      } else if (fout.fouten) {
        setFouten(Object.values(fout.fouten).flat())
      } else {
        setFouten(['Inloggen lukte niet. Draait de API?'])
      }
    } finally {
      setBezig(false)
    }
  }

  return (
    <>
      <h1>Inloggen</h1>
      <form className="formulier" onSubmit={verstuur}>
        <div className="veld">
          <label htmlFor="email">E-mailadres</label>
          <input id="email" type="email" autoComplete="email" required
            value={email} onChange={(event) => setEmail(event.target.value)} />
        </div>

        <div className="veld">
          <label htmlFor="password">Wachtwoord</label>
          <input id="password" type="password" autoComplete="current-password" required
            value={password} onChange={(event) => setPassword(event.target.value)} />
        </div>

        <FoutenLijst fouten={fouten} />

        <button type="submit" disabled={bezig}>{bezig ? 'Bezig met inloggen...' : 'Inloggen'}</button>
      </form>
      <p>Nog geen account? <Link to="/registreren">Registreer hier</Link>.</p>
    </>
  )
}

export default InloggenPagina

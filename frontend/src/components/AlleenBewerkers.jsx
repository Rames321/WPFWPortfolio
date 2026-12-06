import { Link } from 'react-router'
import { GEEN_RECHTEN, NIET_INGELOGD } from '../api/foutTekst.js'
import { kanBewerken, useGebruiker } from '../context/GebruikerContext.js'
import Melding from './Melding.jsx'

function AlleenBewerkers({ children }) {
  const { gebruiker, laden } = useGebruiker()

  if (laden) {
    return <Melding tekst="Even checken wie je bent..." />
  }

  if (!gebruiker) {
    return (
      <>
        <h1>Niet ingelogd</h1>
        <Melding soort="fout" tekst={NIET_INGELOGD} />
        <p><Link to="/inloggen">Ga naar inloggen</Link></p>
      </>
    )
  }

  if (!kanBewerken(gebruiker)) {
    return (
      <>
        <h1>Geen rechten</h1>
        <Melding soort="fout" tekst={GEEN_RECHTEN} />
        <p className="meta">Je bent ingelogd als {gebruiker.email} met rol {gebruiker.rollen.join(', ')}.</p>
      </>
    )
  }

  return children
}

export default AlleenBewerkers

import { useEffect } from 'react'
import { Link } from 'react-router'
import { foutTekst } from '../api/foutTekst.js'
import { useGebruiker } from '../context/GebruikerContext.js'

function ApiFoutMelding({ fout }) {
  const { setGebruiker } = useGebruiker()

  useEffect(() => {
    if (fout?.status === 401) setGebruiker(null)
  }, [fout, setGebruiker])

  if (!fout) return null

  return (
    <div className="melding-fout" role="alert">
      <p>{foutTekst(fout)}</p>
      {fout.status === 401 && <p><Link to="/inloggen">Ga naar inloggen</Link></p>}
    </div>
  )
}

export default ApiFoutMelding

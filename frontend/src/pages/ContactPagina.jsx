import { useState } from 'react'

const EMAIL_PATROON = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_BERICHT = 20
const leegBericht = { naam: '', email: '', bericht: '' }

function controleerNaam(waarde) {
  const naam = waarde.trim()
  if (naam === '') return 'Vul je naam in.'
  if (naam.length < 2) return 'Je naam moet minstens 2 tekens hebben.'
  return ''
}

function controleerEmail(waarde) {
  const email = waarde.trim()
  if (email === '') return 'Vul je e-mailadres in.'
  if (!EMAIL_PATROON.test(email)) return 'Dit e-mailadres klopt niet. Gebruik de vorm naam@voorbeeld.nl.'
  return ''
}

function controleerBericht(waarde) {
  const lengte = waarde.trim().length
  if (lengte === 0) return 'Schrijf een bericht.'
  if (lengte < MIN_BERICHT) return `Je bericht is te kort: minimaal ${MIN_BERICHT} tekens, je hebt er nu ${lengte}.`
  return ''
}

const controles = { naam: controleerNaam, email: controleerEmail, bericht: controleerBericht }

function ContactPagina() {
  const [bericht, setBericht] = useState(leegBericht)
  const [fouten, setFouten] = useState({})
  const [status, setStatus] = useState('')

  function wijzig(event) {
    const { name, value } = event.target
    setBericht({ ...bericht, [name]: value })
    if (fouten[name]) {
      setFouten({ ...fouten, [name]: controles[name](value) })
    }
  }

  function verstuur(event) {
    event.preventDefault()

    const nieuweFouten = {}
    for (const veld of Object.keys(controles)) {
      const melding = controles[veld](bericht[veld])
      if (melding) nieuweFouten[veld] = melding
    }
    setFouten(nieuweFouten)

    const eersteFout = Object.keys(controles).find((veld) => nieuweFouten[veld])
    if (eersteFout) {
      setStatus('')
      document.getElementById(eersteFout).focus()
      return
    }

    setStatus(`Bedankt ${bericht.naam.trim()}! Je bericht is goed ingevuld.`)
    setBericht(leegBericht)
  }

  return (
    <>
      <section>
        <h1>Contact</h1>
        <p className="intro">Een vraag, idee of project? Stuur een bericht.</p>
      </section>

      <section>
        <h2>Contactformulier</h2>

        <form className="formulier" onSubmit={verstuur} noValidate>
          <p className="hint">Alle velden zijn verplicht.</p>

          <div className="veld">
            <label htmlFor="naam">Naam</label>
            <input type="text" id="naam" name="naam" autoComplete="name" required minLength="2"
              aria-invalid={fouten.naam ? true : undefined} aria-describedby="naam-fout"
              value={bericht.naam} onChange={wijzig} />
            <p id="naam-fout" className="fout">{fouten.naam}</p>
          </div>

          <div className="veld">
            <label htmlFor="email">E-mailadres</label>
            <input type="email" id="email" name="email" autoComplete="email" required
              aria-invalid={fouten.email ? true : undefined} aria-describedby="email-fout"
              value={bericht.email} onChange={wijzig} />
            <p id="email-fout" className="fout">{fouten.email}</p>
          </div>

          <div className="veld">
            <label htmlFor="bericht">Bericht</label>
            <p id="bericht-hint" className="hint">Minimaal {MIN_BERICHT} tekens.</p>
            <textarea id="bericht" name="bericht" rows="6" required minLength={MIN_BERICHT}
              aria-invalid={fouten.bericht ? true : undefined} aria-describedby="bericht-hint bericht-fout"
              value={bericht.bericht} onChange={wijzig} />
            <p id="bericht-fout" className="fout">{fouten.bericht}</p>
          </div>

          <button type="submit">Verstuur bericht</button>

          <p role="status" aria-live="polite">{status}</p>
        </form>
      </section>

      <section>
        <h2>Of direct</h2>
        <ul>
          <li><a href="mailto:Rames.saljuqi111@gmail.com">Rames.saljuqi111@gmail.com</a></li>
          <li><a href="https://github.com/Rames321">GitHub</a></li>
          <li><a href="https://www.linkedin.com/in/rames-saljuqi-15158a3b5/">LinkedIn</a></li>
        </ul>
      </section>
    </>
  )
}

export default ContactPagina

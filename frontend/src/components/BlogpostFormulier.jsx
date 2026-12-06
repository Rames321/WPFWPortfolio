import { useState } from 'react'
import { verdeelFouten } from '../api/foutTekst.js'
import ApiFoutMelding from './ApiFoutMelding.jsx'
import FoutenLijst from './FoutenLijst.jsx'
import Veld from './Veld.jsx'

const leegBlogpost = { titel: '', inhoud: '', publicatiedatum: '' }

function controleer(blogpost) {
  const fouten = {}
  if (!blogpost.titel.trim()) fouten.titel = 'Vul een titel in.'
  if (!blogpost.inhoud.trim()) fouten.inhoud = 'Vul de inhoud in.'
  if (!blogpost.publicatiedatum) fouten.publicatiedatum = 'Kies een publicatiedatum.'
  return fouten
}

function zetFocusOpEersteFout(fouten) {
  const eerste = Object.keys(leegBlogpost).find((veld) => fouten[veld])
  if (eerste) document.getElementById(eerste).focus()
}

function BlogpostFormulier({ begin = leegBlogpost, knopTekst, onOpslaan }) {
  const [blogpost, setBlogpost] = useState(begin)
  const [fouten, setFouten] = useState({})
  const [overig, setOverig] = useState([])
  const [apiFout, setApiFout] = useState(null)
  const [bezig, setBezig] = useState(false)

  function wijzig(event) {
    setBlogpost({ ...blogpost, [event.target.name]: event.target.value })
  }

  async function verstuur(event) {
    event.preventDefault()
    setOverig([])
    setApiFout(null)

    const invoerFouten = controleer(blogpost)
    setFouten(invoerFouten)
    if (Object.keys(invoerFouten).length > 0) {
      zetFocusOpEersteFout(invoerFouten)
      return
    }

    setBezig(true)

    try {
      await onOpslaan(blogpost)
    } catch (fout) {
      if (fout.fouten) {
        const verdeeld = verdeelFouten(fout.fouten, Object.keys(leegBlogpost))
        setFouten(verdeeld.perVeld)
        setOverig(verdeeld.overig)
        zetFocusOpEersteFout(verdeeld.perVeld)
      } else {
        setApiFout(fout)
      }
      setBezig(false)
    }
  }

  return (
    <form className="formulier" onSubmit={verstuur} noValidate>
      <Veld naam="titel" label="Titel" maxLength="100" waarde={blogpost.titel} fout={fouten.titel} onChange={wijzig} />
      <Veld naam="inhoud" label="Inhoud" maxLength="10000" waarde={blogpost.inhoud} fout={fouten.inhoud} onChange={wijzig} meerdereRegels />
      <Veld naam="publicatiedatum" label="Publicatiedatum" type="date" waarde={blogpost.publicatiedatum} fout={fouten.publicatiedatum} onChange={wijzig} />

      <FoutenLijst fouten={overig} />
      <ApiFoutMelding fout={apiFout} />

      <button type="submit" disabled={bezig}>{bezig ? 'Bezig met opslaan...' : knopTekst}</button>
    </form>
  )
}

export default BlogpostFormulier

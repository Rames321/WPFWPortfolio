import { useState } from 'react'
import { verdeelFouten } from '../api/foutTekst.js'
import ApiFoutMelding from './ApiFoutMelding.jsx'
import FoutenLijst from './FoutenLijst.jsx'
import Veld from './Veld.jsx'

const leegProject = { titel: '', beschrijving: '', categorie: '', gitHubUrl: '', datum: '' }

function controleer(project) {
  const fouten = {}
  if (!project.titel.trim()) fouten.titel = 'Vul een titel in.'
  if (!project.beschrijving.trim()) fouten.beschrijving = 'Vul een beschrijving in.'
  if (!project.categorie.trim()) fouten.categorie = 'Vul een categorie in.'
  if (!project.gitHubUrl.startsWith('http://') && !project.gitHubUrl.startsWith('https://')) {
    fouten.gitHubUrl = 'Vul een volledige link in, die begint met https://.'
  }
  if (!project.datum) fouten.datum = 'Kies een datum.'
  return fouten
}

function zetFocusOpEersteFout(fouten) {
  const eerste = Object.keys(leegProject).find((veld) => fouten[veld])
  if (eerste) document.getElementById(eerste).focus()
}

function ProjectFormulier({ begin = leegProject, knopTekst, onOpslaan }) {
  const [project, setProject] = useState(begin)
  const [fouten, setFouten] = useState({})
  const [overig, setOverig] = useState([])
  const [apiFout, setApiFout] = useState(null)
  const [bezig, setBezig] = useState(false)

  function wijzig(event) {
    setProject({ ...project, [event.target.name]: event.target.value })
  }

  async function verstuur(event) {
    event.preventDefault()
    setOverig([])
    setApiFout(null)

    const invoerFouten = controleer(project)
    setFouten(invoerFouten)
    if (Object.keys(invoerFouten).length > 0) {
      zetFocusOpEersteFout(invoerFouten)
      return
    }

    setBezig(true)

    try {
      await onOpslaan(project)
    } catch (fout) {
      if (fout.fouten) {
        const verdeeld = verdeelFouten(fout.fouten, Object.keys(leegProject))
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
      <Veld naam="titel" label="Titel" maxLength="100" waarde={project.titel} fout={fouten.titel} onChange={wijzig} />
      <Veld naam="beschrijving" label="Beschrijving" maxLength="2000" waarde={project.beschrijving} fout={fouten.beschrijving} onChange={wijzig} meerdereRegels />
      <Veld naam="categorie" label="Categorie" maxLength="50" waarde={project.categorie} fout={fouten.categorie} onChange={wijzig} />
      <Veld naam="gitHubUrl" label="GitHub-link" maxLength="200" type="url" waarde={project.gitHubUrl} fout={fouten.gitHubUrl} onChange={wijzig} />
      <Veld naam="datum" label="Datum" type="date" waarde={project.datum} fout={fouten.datum} onChange={wijzig} />

      <FoutenLijst fouten={overig} />
      <ApiFoutMelding fout={apiFout} />

      <button type="submit" disabled={bezig}>{bezig ? 'Bezig met opslaan...' : knopTekst}</button>
    </form>
  )
}

export default ProjectFormulier

function Melding({ tekst, soort = 'info' }) {
  if (soort === 'fout') {
    return <p className="melding melding-fout" role="alert">{tekst}</p>
  }
  return <p className="melding" role="status">{tekst}</p>
}

export default Melding

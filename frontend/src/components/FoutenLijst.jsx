function FoutenLijst({ fouten }) {
  if (!fouten || fouten.length === 0) return null

  return (
    <div className="melding-fout" role="alert">
      <p>Er ging iets mis:</p>
      <ul>
        {fouten.map((fout) => (
          <li key={fout}>{fout}</li>
        ))}
      </ul>
    </div>
  )
}

export default FoutenLijst

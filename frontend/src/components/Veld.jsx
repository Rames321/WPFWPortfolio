function Veld({ naam, label, type = 'text', waarde, fout, onChange, maxLength, meerdereRegels = false }) {
  const foutId = `${naam}-fout`
  const invoer = {
    id: naam,
    name: naam,
    value: waarde,
    onChange,
    maxLength,
    required: true,
    'aria-invalid': fout ? true : undefined,
    'aria-describedby': fout ? foutId : undefined,
  }

  return (
    <>
      <label htmlFor={naam}>{label}</label>
      {meerdereRegels ? <textarea rows="6" {...invoer} /> : <input type={type} {...invoer} />}
      {fout && <p id={foutId} className="veld-fout">{fout}</p>}
    </>
  )
}

export default Veld

export const NIET_INGELOGD = 'Je bent niet (meer) ingelogd (401). Misschien is je sessie verlopen of ben je uitgelogd. Log in en probeer het opnieuw.'
export const GEEN_RECHTEN = 'Je bent wel ingelogd, maar je rol heeft hier geen rechten voor (403). Alleen een Editor of Admin mag toevoegen, wijzigen of verwijderen.'

export function verdeelFouten(apiFouten, velden) {
  const perVeld = {}
  const overig = []

  for (const [sleutel, berichten] of Object.entries(apiFouten)) {
    const naam = sleutel.replace('$.', '')
    const veld = naam.charAt(0).toLowerCase() + naam.slice(1)
    if (velden.includes(veld)) {
      perVeld[veld] = berichten.join(' ')
    } else {
      overig.push(...berichten)
    }
  }

  return { perVeld, overig }
}

export function foutTekst(fout) {
  if (fout.status === 401) return NIET_INGELOGD
  if (fout.status === 403) return GEEN_RECHTEN
  if (fout.status === 404) return 'Dit item bestaat niet (meer). Misschien heeft iemand anders het net verwijderd.'
  return 'Er ging iets mis. Draait de API?'
}

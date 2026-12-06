import { createContext, useContext } from 'react'

export const GebruikerContext = createContext(null)

export function useGebruiker() {
  return useContext(GebruikerContext)
}

export function kanBewerken(gebruiker) {
  if (!gebruiker) return false
  return gebruiker.rollen.includes('Editor') || gebruiker.rollen.includes('Admin')
}

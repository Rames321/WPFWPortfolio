import { useEffect, useState } from 'react'
import { getMe } from '../api/auth.js'
import { GebruikerContext } from './GebruikerContext.js'

function GebruikerProvider({ children }) {
  const [gebruiker, setGebruiker] = useState(null)
  const [laden, setLaden] = useState(true)

  useEffect(() => {
    getMe()
      .then((data) => setGebruiker(data))
      .catch(() => setGebruiker(null))
      .finally(() => setLaden(false))
  }, [])

  return (
    <GebruikerContext.Provider value={{ gebruiker, setGebruiker, laden }}>
      {children}
    </GebruikerContext.Provider>
  )
}

export default GebruikerProvider

import { useEffect, useState } from 'react'
import { getRepos } from '../api/github.js'

function formatteerDatum(isoDatum) {
  return new Date(isoDatum).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' })
}

function GithubRepos() {
  const [repos, setRepos] = useState([])
  const [status, setStatus] = useState('laden')

  useEffect(() => {
    const controller = new AbortController()

    getRepos(controller.signal)
      .then((data) => {
        setRepos(data)
        setStatus('klaar')
      })
      .catch((fout) => {
        if (fout.name === 'AbortError') return
        setStatus('fout')
      })

    return () => controller.abort()
  }, [])

  return (
    <section>
      <h2>Nu op GitHub</h2>
      <p>Mijn laatst bijgewerkte repositories. Het wordt live opgehaald van GitHub!</p>
      <p role="status" aria-live="polite" className={status === 'fout' ? 'fout' : undefined}>
        {status === 'laden' && 'Repositories laden...'}
        {status === 'fout' && 'GitHub is nu niet bereikbaar. Probeer het later opnieuw.'}
        {status === 'klaar' && repos.length === 0 && 'Nog geen openbare repositories.'}
      </p>
      <ul className="github-lijst">
        {repos.map((repo) => (
          <li key={repo.id}>
            <a href={repo.html_url}>{repo.name}</a>
            <p className="meta">{repo.language ?? 'Taal onbekend'} · bijgewerkt op {formatteerDatum(repo.pushed_at)}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default GithubRepos

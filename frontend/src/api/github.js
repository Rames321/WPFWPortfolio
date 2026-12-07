const GITHUB_URL = 'https://api.github.com/users/Rames321/repos?sort=pushed&per_page=5'

export async function getRepos(signal) {
  const response = await fetch(GITHUB_URL, { signal })
  if (!response.ok) {
    throw new Error(`GitHub gaf status ${response.status}`)
  }
  return response.json()
}

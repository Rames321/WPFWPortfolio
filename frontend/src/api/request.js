export class ApiError extends Error {
  constructor(status, fouten) {
    super(`De API gaf status ${status}`)
    this.status = status
    this.fouten = fouten
  }
}

export async function request(url, options = {}) {
  const response = await fetch(url, {
    method: options.method ?? 'GET',
    body: options.body ? JSON.stringify(options.body) : undefined,
    headers: options.body ? { 'Content-Type': 'application/json' } : undefined,
    credentials: 'include',
    signal: options.signal,
  })

  const tekst = await response.text()
  const data = tekst ? JSON.parse(tekst) : null

  if (!response.ok) {
    throw new ApiError(response.status, data?.errors ?? null)
  }

  return data
}

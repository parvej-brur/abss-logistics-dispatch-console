export const DUMMYJSON_BASE_URL = 'https://dummyjson.com'

export async function fetchDummyJson<T>(path: string, init?: RequestInit): Promise<T> {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const response = await fetch(`${DUMMYJSON_BASE_URL}${normalizedPath}`, init)

  if (!response.ok) {
    throw new Error(`DummyJSON request failed (${response.status} ${response.statusText}) for ${normalizedPath}`)
  }

  return (await response.json()) as T
}

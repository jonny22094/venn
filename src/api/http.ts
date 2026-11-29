import { z } from 'zod'

export const API_URL: string = import.meta.env.VITE_API_URL

if (!API_URL) {
  throw new Error('VITE_API_URL is not set. Define it in .env.')
}

const DEFAULT_ERROR_MESSAGE = 'Something went wrong. Please try again.'
const REQUEST_TIMEOUT_MS = 10_000

const errorResponseSchema = z.object({ message: z.string() })

const readJson = async (response: Response): Promise<unknown> => {
  try {
    return await response.json()
  } catch {
    return undefined
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST'
  body?: object
  signal?: AbortSignal
  okStatuses?: number[]
}

export const request = async (
  path: string,
  { method, body, signal, okStatuses = [] }: RequestOptions = {},
): Promise<unknown> => {
  const timeout = AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  let response: Response
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers: body && { 'Content-Type': 'application/json' },
      body: body && JSON.stringify(body),
      signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    })
  } catch (cause) {
    throw new Error(DEFAULT_ERROR_MESSAGE, { cause })
  }
  const responseBody = await readJson(response)

  if (!response.ok && !okStatuses.includes(response.status)) {
    const error = errorResponseSchema.safeParse(responseBody)
    throw new Error(error.success ? error.data.message : DEFAULT_ERROR_MESSAGE)
  }

  return responseBody
}

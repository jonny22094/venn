import { http, HttpResponse } from 'msw'
import { API_URL } from '@/api/http'

const ENDPOINT = `${API_URL}/profile-details`

type OnRequest = (body: unknown) => void

export const profileDetailsMocks = {
  success: (onRequest?: OnRequest) =>
    http.post(ENDPOINT, async ({ request }) => {
      onRequest?.(await request.json())
      return HttpResponse.text('OK')
    }),
  error: (message: string) =>
    http.post(ENDPOINT, () => HttpResponse.json({ message }, { status: 400 })),
}

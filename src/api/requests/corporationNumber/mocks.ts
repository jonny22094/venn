import { http, HttpResponse } from 'msw'
import { API_URL } from '@/api/http'
import type { CorporationNumberResponse } from './schema'

const ENDPOINT = `${API_URL}/corporation-number/:number`

export const corporationNumberMocks = {
  valid: () =>
    http.get<{ number: string }>(ENDPOINT, ({ params }) =>
      HttpResponse.json<CorporationNumberResponse>({
        corporationNumber: params.number,
        valid: true,
      }),
    ),
  invalid: () =>
    http.get(ENDPOINT, () =>
      HttpResponse.json<CorporationNumberResponse>(
        { valid: false, message: 'Invalid corporation number' },
        { status: 404 },
      ),
    ),
  networkError: () => http.get(ENDPOINT, () => HttpResponse.error()),
}

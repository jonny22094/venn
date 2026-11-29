import { request } from '@/api/http'
import { corporationNumberResponseSchema } from './schema'

export const validateCorporationNumber = async (
  corporationNumber: string,
  signal?: AbortSignal,
) => {
  // The API answers 404 for a number it does not know.
  const body = await request(`/corporation-number/${corporationNumber}`, {
    signal,
    okStatuses: [404],
  })
  return corporationNumberResponseSchema.parse(body)
}

import { z } from 'zod'

export const corporationNumberResponseSchema = z.discriminatedUnion('valid', [
  z.object({ valid: z.literal(true), corporationNumber: z.string() }),
  z.object({ valid: z.literal(false), message: z.string() }),
])

export type CorporationNumberResponse = z.infer<
  typeof corporationNumberResponseSchema
>

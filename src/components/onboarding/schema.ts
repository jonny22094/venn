import { parsePhoneNumberFromString } from 'libphonenumber-js'
import { z } from 'zod'
import {
  CORPORATION_NUMBER_PATTERN,
  CORPORATION_NUMBER_PATTERN_MESSAGE,
  GENERIC_REQUIRED_MESSAGE,
  NAME_MAX_LENGTH,
  NAME_MAX_LENGTH_MESSAGE,
  PHONE_NOT_CANADIAN_MESSAGE,
  PHONE_PATTERN,
  PHONE_PATTERN_MESSAGE,
} from '@/constants/validation'

// +1 is shared with the US, so the area code has to be checked as well.
const isCanadianPhoneNumber = (value: string) => {
  const phoneNumber = parsePhoneNumberFromString(value)
  return phoneNumber?.country === 'CA' && phoneNumber.isValid()
}

const nameSchema = z
  .string()
  .trim()
  .min(1, GENERIC_REQUIRED_MESSAGE)
  .max(NAME_MAX_LENGTH, NAME_MAX_LENGTH_MESSAGE)

export const onboardingSchema = z.object({
  firstName: nameSchema,
  lastName: nameSchema,
  phone: z
    .string()
    .min(1, GENERIC_REQUIRED_MESSAGE)
    .regex(PHONE_PATTERN, PHONE_PATTERN_MESSAGE)
    .refine(isCanadianPhoneNumber, PHONE_NOT_CANADIAN_MESSAGE),
  corporationNumber: z
    .string()
    .min(1, GENERIC_REQUIRED_MESSAGE)
    .regex(CORPORATION_NUMBER_PATTERN, CORPORATION_NUMBER_PATTERN_MESSAGE),
})

export type OnboardingFormValues = z.infer<typeof onboardingSchema>

export const GENERIC_REQUIRED_MESSAGE = 'This field is required'

export const NAME_MAX_LENGTH = 50
export const NAME_MAX_LENGTH_MESSAGE = `Must be at most ${NAME_MAX_LENGTH} characters`

export const PHONE_PATTERN = /^\+1\d{10}$/
export const PHONE_PATTERN_MESSAGE = 'Must start with +1 followed by 10 digits'
export const PHONE_NOT_CANADIAN_MESSAGE = 'Enter a valid Canadian phone number'

export const CORPORATION_NUMBER_PATTERN = /^\d{9}$/
export const CORPORATION_NUMBER_PATTERN_MESSAGE = 'Must be 9 digits'
export const CORPORATION_NUMBER_UNVERIFIED_MESSAGE =
  'Could not verify corporation number. Please try again.'

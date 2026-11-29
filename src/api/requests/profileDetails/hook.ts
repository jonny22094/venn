import { useMutation } from '@tanstack/react-query'
import { submitProfileDetails } from './request'

export const useSubmitProfileDetails = () =>
  useMutation({ mutationFn: submitProfileDetails })

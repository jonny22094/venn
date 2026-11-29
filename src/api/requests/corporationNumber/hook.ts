import { useQuery } from '@tanstack/react-query'
import { validateCorporationNumber } from './request'

export const useValidateCorporationNumber = (corporationNumber: string) => {
  const { data, isError, refetch } = useQuery({
    queryKey: ['corporation-number', corporationNumber],
    queryFn: ({ signal }) =>
      validateCorporationNumber(corporationNumber, signal),
    enabled: false,
  })

  const validate = async () => {
    const result = data ?? (await refetch({ cancelRefetch: false })).data
    return result?.valid === true
  }

  return {
    validate,
    invalidMessage: data?.valid === false ? data.message : undefined,
    isError,
  }
}

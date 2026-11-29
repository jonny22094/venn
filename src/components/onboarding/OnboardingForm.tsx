import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import { useValidateCorporationNumber } from '@/api/requests/corporationNumber/hook'
import { useSubmitProfileDetails } from '@/api/requests/profileDetails/hook'
import { Button } from '@/components/ui/Button'
import { Spinner } from '@/components/ui/Spinner'
import { TextField } from '@/components/ui/TextField'
import { CORPORATION_NUMBER_UNVERIFIED_MESSAGE } from '@/constants/validation'
import { OnboardingConfirmation } from './OnboardingConfirmation'
import { onboardingSchema, type OnboardingFormValues } from './schema'

export const OnboardingForm = () => {
  const {
    register,
    handleSubmit,
    setFocus,
    trigger,
    control,
    formState: { errors, isSubmitting },
  } = useForm<OnboardingFormValues>({
    resolver: zodResolver(onboardingSchema),
    mode: 'onTouched',
    defaultValues: {
      firstName: '',
      lastName: '',
      phone: '',
      corporationNumber: '',
    },
  })

  const corporationNumber = useWatch({ control, name: 'corporationNumber' })

  const {
    validate: validateCorporationNumber,
    invalidMessage: corporationNumberInvalidMessage,
    isError: isCorporationNumberUnverified,
  } = useValidateCorporationNumber(corporationNumber)

  const {
    mutateAsync: submitProfileDetails,
    reset: resetSubmission,
    isSuccess: isSubmissionSuccessful,
    error: submissionError,
  } = useSubmitProfileDetails()

  const corporationNumberError =
    errors.corporationNumber?.message ??
    corporationNumberInvalidMessage ??
    (isCorporationNumberUnverified
      ? CORPORATION_NUMBER_UNVERIFIED_MESSAGE
      : undefined)

  const checkCorporationNumberOnBlur = async () => {
    if (await trigger('corporationNumber')) {
      await validateCorporationNumber()
    }
  }

  const onSubmit = async (values: OnboardingFormValues) => {
    const isCorporationNumberValid = await validateCorporationNumber()
    if (!isCorporationNumberValid) {
      setFocus('corporationNumber')
      return
    }

    try {
      await submitProfileDetails(values)
    } catch {
      // The failure is rendered from `submissionError`.
    }
  }

  const clearSubmissionError = () => {
    if (submissionError) {
      resetSubmission()
    }
  }

  if (isSubmissionSuccessful) {
    return <OnboardingConfirmation />
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      onChange={clearSubmissionError}
      className="flex flex-col gap-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="First Name"
          required
          autoComplete="given-name"
          error={errors.firstName?.message}
          {...register('firstName')}
        />
        <TextField
          label="Last Name"
          required
          autoComplete="family-name"
          error={errors.lastName?.message}
          {...register('lastName')}
        />
      </div>
      <TextField
        label="Phone Number"
        required
        type="tel"
        autoComplete="tel"
        placeholder="+1XXXXXXXXXX"
        error={errors.phone?.message}
        {...register('phone')}
      />
      <TextField
        label="Corporation Number"
        required
        inputMode="numeric"
        error={corporationNumberError}
        {...register('corporationNumber', {
          onBlur: checkCorporationNumberOnBlur,
        })}
      />
      {submissionError && (
        <p role="alert" className="text-sm text-red-600">
          {submissionError.message}
        </p>
      )}
      <Button type="submit" disabled={isSubmitting}>
        Submit
        {isSubmitting ? <Spinner /> : <span aria-hidden="true">→</span>}
      </Button>
    </form>
  )
}

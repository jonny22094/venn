import { QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent, { type UserEvent } from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { createQueryClient } from '@/api/queryClient'
import { corporationNumberMocks } from '@/api/requests/corporationNumber/mocks'
import { profileDetailsMocks } from '@/api/requests/profileDetails/mocks'
import { server } from '@/test/server'
import { OnboardingForm } from './OnboardingForm'

const validValues = {
  firstName: 'Hello',
  lastName: 'World',
  phone: '+13062776103',
  corporationNumber: '826417395',
}

const INVALID_MESSAGE = 'Invalid corporation number'
const CONFIRMATION = 'Your details have been submitted.'

const renderForm = () => {
  render(
    <QueryClientProvider client={createQueryClient()}>
      <OnboardingForm />
    </QueryClientProvider>,
  )

  return userEvent.setup()
}

const fillForm = async (user: UserEvent) => {
  await user.type(screen.getByLabelText('First Name'), validValues.firstName)
  await user.type(screen.getByLabelText('Last Name'), validValues.lastName)
  await user.type(screen.getByLabelText('Phone Number'), validValues.phone)
  await user.type(
    screen.getByLabelText('Corporation Number'),
    validValues.corporationNumber,
  )
}

const submitForm = (user: UserEvent) =>
  user.click(screen.getByRole('button', { name: 'Submit' }))

const spyOnSubmission = () => {
  const onSubmit = vi.fn()
  server.use(profileDetailsMocks.success(onSubmit))
  return onSubmit
}

describe('OnboardingForm', () => {
  describe('validation on blur', () => {
    it.each([
      ['First Name', ' ', 'This field is required'],
      ['First Name', 'a'.repeat(51), 'Must be at most 50 characters'],
      [
        'Phone Number',
        '3062776103',
        'Must start with +1 followed by 10 digits',
      ],
      [
        'Phone Number',
        '+1 306 277 6103',
        'Must start with +1 followed by 10 digits',
      ],
      ['Phone Number', '+12125550123', 'Enter a valid Canadian phone number'],
      ['Corporation Number', '12345', 'Must be 9 digits'],
    ])('rejects %s "%s"', async (label, value, message) => {
      const user = renderForm()
      const field = screen.getByLabelText(label)

      await user.type(field, value)
      await user.tab()

      await waitFor(() => expect(field).toHaveAccessibleDescription(message))
      expect(field).toBeInvalid()
    })

    it('rejects a corporation number the API does not recognize', async () => {
      server.use(corporationNumberMocks.invalid())
      const user = renderForm()
      const field = screen.getByLabelText('Corporation Number')

      await user.type(field, validValues.corporationNumber)
      await user.tab()

      await waitFor(() =>
        expect(field).toHaveAccessibleDescription(INVALID_MESSAGE),
      )
    })
  })

  describe('submission', () => {
    it('shows a required message under every field and sends nothing when empty', async () => {
      const onSubmit = spyOnSubmission()
      const user = renderForm()

      await submitForm(user)

      await waitFor(() =>
        screen
          .getAllByRole('textbox')
          .forEach((field) =>
            expect(field).toHaveAccessibleDescription('This field is required'),
          ),
      )
      expect(onSubmit).not.toHaveBeenCalled()
    })

    it('sends the form values and replaces the form with a confirmation', async () => {
      const onSubmit = spyOnSubmission()
      const user = renderForm()

      await fillForm(user)
      await submitForm(user)

      expect(await screen.findByText(CONFIRMATION)).toBeInTheDocument()
      expect(screen.queryByLabelText('First Name')).not.toBeInTheDocument()
      expect(onSubmit).toHaveBeenCalledExactlyOnceWith(validValues)
    })

    it('returns to the corporation number and sends nothing when the API rejects it', async () => {
      server.use(corporationNumberMocks.invalid())
      const onSubmit = spyOnSubmission()
      const user = renderForm()
      const field = screen.getByLabelText('Corporation Number')

      await fillForm(user)
      await submitForm(user)

      await waitFor(() =>
        expect(field).toHaveAccessibleDescription(INVALID_MESSAGE),
      )
      expect(field).toHaveFocus()
      expect(onSubmit).not.toHaveBeenCalled()
    })

    it('checks the corporation number again when the form is resubmitted after a failed check', async () => {
      server.use(corporationNumberMocks.networkError())
      const user = renderForm()

      await fillForm(user)
      await submitForm(user)
      await waitFor(() =>
        expect(
          screen.getByLabelText('Corporation Number'),
        ).toHaveAccessibleDescription(
          'Could not verify corporation number. Please try again.',
        ),
      )
      server.use(corporationNumberMocks.valid())
      await submitForm(user)

      expect(await screen.findByText(CONFIRMATION)).toBeInTheDocument()
    })

    it('shows the message returned by the API and keeps the entered values when submission fails', async () => {
      server.use(profileDetailsMocks.error('Invalid phone number'))
      const user = renderForm()

      await fillForm(user)
      await submitForm(user)

      expect(await screen.findByRole('alert')).toHaveTextContent(
        'Invalid phone number',
      )
      expect(screen.getByLabelText('First Name')).toHaveValue(
        validValues.firstName,
      )
    })
  })
})

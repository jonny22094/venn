import { setupServer } from 'msw/node'
import { corporationNumberMocks } from '@/api/requests/corporationNumber/mocks'
import { profileDetailsMocks } from '@/api/requests/profileDetails/mocks'

export const server = setupServer(
  corporationNumberMocks.valid(),
  profileDetailsMocks.success(),
)

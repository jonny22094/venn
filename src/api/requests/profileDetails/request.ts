import { request } from '@/api/http'

export interface ProfileDetails {
  firstName: string
  lastName: string
  phone: string
  corporationNumber: string
}

export const submitProfileDetails = async (profileDetails: ProfileDetails) => {
  await request('/profile-details', { method: 'POST', body: profileDetails })
}

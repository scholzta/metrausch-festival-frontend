import { apiFetch } from './api.ts'

export type LocationType =
  'MAIN_STAGE' | 'ACTIVITY_AREA_1' | 'CAMPGROUND' | 'TAVERN'

export const LOCATION_NAMES: Record<LocationType, string> = {
  MAIN_STAGE: 'Main Stage',
  ACTIVITY_AREA_1: 'Activity Area I',
  CAMPGROUND: 'Campground',
  TAVERN: 'Tavern',
}

export interface BandOption {
  id: string
  name: string
  genre: string
  imageUrl: string | null
}

export interface ActivityOption {
  id: string
  title: string
  category: string | null
  imageUrl: string | null
}

export interface ProgrammeOptions {
  bands: BandOption[]
  activities: ActivityOption[]
}

export interface CreatedBand {
  id: string
  name: string
  genre: string
  imageUrl: string | null
}

export interface CreatedActivity {
  id: string
  title: string
  category: string | null
  imageUrl: string | null
}

export interface CreatedSlot {
  id: string
  eventType: string
  location: LocationType
  startTime: string
  endTime: string
  band: BandOption | null
  activity: ActivityOption | null
}

export async function fetchProgrammeOptions(): Promise<ProgrammeOptions> {
  const response = await apiFetch<{ data: ProgrammeOptions }>('/staff/options')
  return response.data
}

export async function createBand(input: {
  name: string
  genre: string
  description?: string
  imageUrl?: string
  spotifyUrl?: string
  bandcampUrl?: string
  websiteUrl?: string
}): Promise<CreatedBand> {
  const response = await apiFetch<{ data: CreatedBand }>('/staff/bands', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  return response.data
}

export async function createActivity(input: {
  title: string
  category?: string
  description?: string
  imageUrl?: string
}): Promise<CreatedActivity> {
  const response = await apiFetch<{ data: CreatedActivity }>(
    '/staff/activities',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    },
  )
  return response.data
}

export async function createSlot(input: {
  eventType: 'BAND' | 'ACTIVITY'
  location: LocationType
  startTime: string
  endTime: string
  bandId?: string
  activityId?: string
}): Promise<CreatedSlot> {
  const response = await apiFetch<{ data: CreatedSlot }>('/staff/slots', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  return response.data
}

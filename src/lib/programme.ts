import { apiFetch } from './api.ts'
import type { Translations } from './localised.ts'

export type LocationType =
  'MAIN_STAGE' | 'ACTIVITY_AREA_1' | 'CAMPGROUND' | 'TAVERN'

/** The key of the name of each place, in the translation files. */
export const LOCATION_KEYS: Record<LocationType, string> = {
  MAIN_STAGE: 'locations.mainStage',
  ACTIVITY_AREA_1: 'locations.activityAreaOne',
  CAMPGROUND: 'locations.campground',
  TAVERN: 'locations.tavern',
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

export interface StaffBand {
  id: string
  name: string
  genre: string
  description: string | null
  /** The description in the other languages. */
  translations?: Translations
  imageUrl: string | null
  spotifyUrl: string | null
  bandcampUrl: string | null
  websiteUrl: string | null
  _count: { timetableSlots: number }
}

export interface StaffActivity {
  id: string
  title: string
  category: string | null
  description: string | null
  imageUrl: string | null
  _count: { timetableSlots: number }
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
  translations?: Record<string, Record<string, string>>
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

/** Everything on the bill, for the staff. */
export async function fetchStaffBands(): Promise<StaffBand[]> {
  const response = await apiFetch<{ data: StaffBand[] }>('/staff/bands')
  return response.data
}

/** Everything on the programme, for the staff. */
export async function fetchStaffActivities(): Promise<StaffActivity[]> {
  const response = await apiFetch<{ data: StaffActivity[] }>(
    '/staff/activities',
  )
  return response.data
}

/** Changes an act. */
export async function updateBand(
  id: string,
  input: {
    name?: string
    genre?: string
    description?: string
    translations?: Record<string, Record<string, string>>
    imageUrl?: string
    spotifyUrl?: string
    bandcampUrl?: string
    websiteUrl?: string
  },
): Promise<CreatedBand> {
  const response = await apiFetch<{ data: CreatedBand }>(`/staff/bands/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  return response.data
}

/** Changes an activity. */
export async function updateActivity(
  id: string,
  input: {
    title?: string
    category?: string
    description?: string
    imageUrl?: string
  },
): Promise<CreatedActivity> {
  const response = await apiFetch<{ data: CreatedActivity }>(
    `/staff/activities/${id}`,
    {
      method: 'PATCH',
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

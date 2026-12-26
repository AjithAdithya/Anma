// Workshop class bookings, stored in the shop's Supabase project.
// The publishable key is meant to be public: visitors can only see which hours are taken and add a booking.
const URL_BASE = 'https://iwvqgejcmkemhhgzmcii.supabase.co'
const KEY = 'sb_publishable_8P-p15Zo41Phd5CtgVKj6w_lQa4cmAt'

export const FIRST_HOUR = 10 // classes start from 10 AM
export const LAST_HOUR = 16 // the last one-hour class starts at 4 PM and ends at 5 PM
export const HOURS = Array.from({ length: LAST_HOUR - FIRST_HOUR + 1 }, (_, i) => FIRST_HOUR + i)
export const DAYS_AHEAD = 90
export const NOTICE_HOURS = 3 // a class must be booked at least this far ahead

const pad = (n) => String(n).padStart(2, '0')

// Today's date in India, as YYYY-MM-DD
export function todayInIndia() {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
  return parts
}

export const addDays = (dateKey, days) => {
  const [y, m, d] = dateKey.split('-').map(Number)
  const date = new Date(Date.UTC(y, m - 1, d + days))
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`
}

export const hourLabel = (hour) => `${hour % 12 === 0 ? 12 : hour % 12}:00 ${hour < 12 ? 'AM' : 'PM'}`
export const slotLabel = (hour) => `${hourLabel(hour)} – ${hourLabel(hour + 1)}`

// Has this class already started, or is it too close to book?
export const isTooSoon = (dateKey, hour) =>
  Date.parse(`${dateKey}T${pad(hour)}:00:00+05:30`) < Date.now() + NOTICE_HOURS * 3600 * 1000

async function check(response) {
  if (response.ok) return response
  const body = await response.json().catch(() => ({}))
  if (response.status === 409 || body.code === '23505') {
    throw new Error('Sorry, someone just booked that time. Please pick another slot.')
  }
  throw new Error(body.message || `Request failed (${response.status})`)
}

// Returns a Set of "YYYY-MM-DD|hour" for every hour that is already taken
export async function fetchBookedSlots() {
  const from = todayInIndia()
  const response = await check(await fetch(`${URL_BASE}/rest/v1/rpc/booked_slots`, {
    method: 'POST',
    headers: { apikey: KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from_date: from, to_date: addDays(from, DAYS_AHEAD) }),
  }))
  return new Set((await response.json()).map((s) => `${s.class_date}|${s.class_hour}`))
}

export async function bookClass({ date, hour, name, phone, level, language, note }) {
  await check(await fetch(`${URL_BASE}/rest/v1/bookings`, {
    method: 'POST',
    headers: { apikey: KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify({
      class_date: date,
      class_hour: hour,
      name: name.trim(),
      phone: phone.trim(),
      level,
      language,
      note: note.trim() || null,
    }),
  }))
}

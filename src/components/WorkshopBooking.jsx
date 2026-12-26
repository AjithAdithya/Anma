import React, { useState, useEffect, useMemo } from 'react'
import { trackEvent } from '../analytics'
import {
  HOURS, DAYS_AHEAD, todayInIndia, addDays, slotLabel, isTooSoon, fetchBookedSlots, bookClass,
} from '../data/bookingApi'
import '../styles/WorkshopBooking.css'

const LEVELS = ['Beginner', 'Intermediate', 'Advanced']
const LANGUAGES = ['Tamil', 'Telugu', 'English', 'Hindi']
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const WHATSAPP = '918438355257'

const parts = (key) => key.split('-').map(Number) // [year, month, day]
const keyOf = (y, m, d) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
const prettyDate = (key) => {
  const [y, m, d] = parts(key)
  const day = WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]
  return `${day}, ${d} ${MONTHS[m - 1]} ${y}`
}

export default function WorkshopBooking() {
  const today = todayInIndia()
  const lastDay = addDays(today, DAYS_AHEAD)
  const [year, setYear] = useState(parts(today)[0])
  const [month, setMonth] = useState(parts(today)[1]) // 1 to 12
  const [booked, setBooked] = useState(new Set())
  const [loadError, setLoadError] = useState(false)
  const [date, setDate] = useState(null)
  const [hour, setHour] = useState(null)
  const [form, setForm] = useState({ name: '', phone: '', level: 'Beginner', language: 'English', note: '', website: '' })
  const [status, setStatus] = useState('idle') // idle | sending | done
  const [error, setError] = useState('')
  const [confirmed, setConfirmed] = useState(null)

  const loadBooked = () => fetchBookedSlots().then((s) => { setBooked(s); setLoadError(false) }).catch(() => setLoadError(true))
  useEffect(() => { loadBooked() }, [])

  const isOpen = (key, h) => !booked.has(`${key}|${h}`) && !isTooSoon(key, h)
  const openCount = (key) => HOURS.filter((h) => isOpen(key, h)).length

  // the cells of the month: blanks first, then each day
  const cells = useMemo(() => {
    const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay()
    const days = new Date(Date.UTC(year, month, 0)).getUTCDate()
    return [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => keyOf(year, month, i + 1))]
  }, [year, month])

  const [tY, tM] = parts(today)
  const [lY, lM] = parts(lastDay)
  const canGoBack = year > tY || month > tM
  const canGoForward = year < lY || (year === lY && month < lM)
  const shiftMonth = (delta) => {
    const m = month + delta
    setYear(year + Math.floor((m - 1) / 12))
    setMonth(((m - 1 + 12) % 12) + 1)
  }

  const pickDate = (key) => { setDate(key); setHour(null); setError('') }
  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    if (form.website) return // hidden field that only spam bots fill in
    setError('')
    if (!date || hour === null) return setError('Please pick a date and a time first.')
    if (!form.name.trim()) return setError('Please enter your name.')
    if (!/^[0-9+() -]{8,18}$/.test(form.phone.trim())) return setError('Please enter a valid phone number.')
    setStatus('sending')
    try {
      await bookClass({ date, hour, ...form })
      trackEvent('class_booked', { level: form.level, language: form.language })
      setConfirmed({ date, hour, ...form })
      setStatus('done')
      loadBooked()
    } catch (err) {
      setError(err.message)
      setStatus('idle')
      loadBooked() // refresh, in case that slot was just taken
    }
  }

  if (status === 'done' && confirmed) {
    const message =
      `Hi! 🧶 I just booked a crochet class on your website.\n\n` +
      `📅 ${prettyDate(confirmed.date)}\n⏰ ${slotLabel(confirmed.hour)}\n` +
      `👤 ${confirmed.name}\n📞 ${confirmed.phone}\n🌱 ${confirmed.level} · ${confirmed.language}\n\n` +
      `Please confirm my slot. Thank you! 😊`
    return (
      <div className="booking booking--done">
        <h3>You're booked! 🎉</h3>
        <p><strong>{prettyDate(confirmed.date)}</strong><br />{slotLabel(confirmed.hour)} (India time)</p>
        <p>Your slot is reserved. <strong>Please send us the details on WhatsApp</strong> so we can confirm and share the payment and class link.</p>
        <a
          className="booking__btn"
          href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Confirm on WhatsApp
        </a>
        <button type="button" className="booking__link" onClick={() => { setStatus('idle'); setDate(null); setHour(null); setConfirmed(null) }}>
          Book another class
        </button>
      </div>
    )
  }

  return (
    <div className="booking">
      <div className="booking__calendar">
        <div className="booking__month">
          <button type="button" onClick={() => shiftMonth(-1)} disabled={!canGoBack} aria-label="Previous month">‹</button>
          <strong>{MONTHS[month - 1]} {year}</strong>
          <button type="button" onClick={() => shiftMonth(1)} disabled={!canGoForward} aria-label="Next month">›</button>
        </div>
        <div className="booking__grid" role="grid">
          {WEEKDAYS.map((d) => <span key={d} className="booking__weekday">{d}</span>)}
          {cells.map((key, i) => {
            if (!key) return <span key={`b${i}`} />
            const outside = key < today || key > lastDay
            const full = !outside && openCount(key) === 0
            return (
              <button
                key={key}
                type="button"
                disabled={outside || full}
                className={`booking__day${key === date ? ' selected' : ''}${key === today ? ' today' : ''}${full ? ' full' : ''}`}
                onClick={() => pickDate(key)}
                aria-label={`${prettyDate(key)}${full ? ', fully booked' : ''}`}
              >
                {parts(key)[2]}
              </button>
            )
          })}
        </div>
        <p className="booking__legend">Classes run every day, weekdays and weekends, 10 AM to 5 PM · one hour each</p>
        {loadError && <p className="booking__error">Couldn't load the booked slots. Please refresh the page.</p>}
      </div>

      <div className="booking__side">
        {!date ? (
          <p className="booking__hint">👈 Pick a date to see the free times.</p>
        ) : (
          <>
            <h3 className="booking__title">{prettyDate(date)}</h3>
            <div className="booking__slots">
              {HOURS.map((h) => {
                const open = isOpen(date, h)
                return (
                  <button
                    key={h}
                    type="button"
                    disabled={!open}
                    className={`booking__slot${hour === h ? ' selected' : ''}`}
                    onClick={() => { setHour(h); setError('') }}
                  >
                    {slotLabel(h)}
                    {!open && <small>{booked.has(`${date}|${h}`) ? 'Booked' : 'Unavailable'}</small>}
                  </button>
                )
              })}
            </div>
          </>
        )}

        {date && hour !== null && (
          <form className="booking__form" onSubmit={submit}>
            <p className="booking__chosen">✅ {prettyDate(date)} · {slotLabel(hour)}</p>
            <label>Your name *<input value={form.name} onChange={set('name')} maxLength={60} required /></label>
            <label>Phone / WhatsApp number *<input type="tel" value={form.phone} onChange={set('phone')} maxLength={18} required /></label>
            <label>Level
              <select value={form.level} onChange={set('level')}>{LEVELS.map((l) => <option key={l}>{l}</option>)}</select>
            </label>
            <label>Language
              <select value={form.language} onChange={set('language')}>{LANGUAGES.map((l) => <option key={l}>{l}</option>)}</select>
            </label>
            <label>Anything we should know? (optional)
              <textarea value={form.note} onChange={set('note')} maxLength={300} rows={2} />
            </label>
            <input className="booking__trap" value={form.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" />
            <p className="booking__note">₹300 per class. Your number is only used to confirm your class.</p>
            {error && <p className="booking__error" role="alert">{error}</p>}
            <button type="submit" className="booking__btn" disabled={status === 'sending'}>
              {status === 'sending' ? 'Booking…' : 'Book this class'}
            </button>
          </form>
        )}
        {date && hour === null && error && <p className="booking__error">{error}</p>}
      </div>
    </div>
  )
}

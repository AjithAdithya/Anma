import React, { useState } from 'react'
import { trackEvent } from '../analytics'
import { addReview } from '../data/reviewsApi'
import { products } from '../data/products'

const productNames = [...new Set(products.map((p) => p.name))].sort((a, b) => a.localeCompare(b))
const WAIT_MS = 60 * 1000 // one review per minute from the same browser

export default function ReviewForm({ onAdded }) {
  const [name, setName] = useState('')
  const [product, setProduct] = useState('')
  const [rating, setRating] = useState(5)
  const [text, setText] = useState('')
  const [photo, setPhoto] = useState(null)
  const [website, setWebsite] = useState('') // hidden field that only spam bots fill in
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (website) return
    setError('')

    if (!name.trim() || !product.trim() || text.trim().length < 3) {
      setError('Please fill in your name, the product and your review.')
      return
    }
    let last = 0
    try { last = Number(localStorage.getItem('anma-last-review')) || 0 } catch { /* storage blocked */ }
    if (Date.now() - last < WAIT_MS) {
      setError('Please wait a minute before sending another review.')
      return
    }

    setStatus('sending')
    try {
      const review = await addReview({ name, product, rating, text, photo })
      try { localStorage.setItem('anma-last-review', String(Date.now())) } catch { /* storage blocked */ }
      trackEvent('review_submitted', { rating, has_photo: Boolean(photo) })
      onAdded(review)
      setStatus('sent')
    } catch (err) {
      setError(`Sorry, your review could not be sent. ${err.message}`)
      setStatus('idle')
    }
  }

  if (status === 'sent') {
    return <p className="review-form review-form__thanks">Thank you for your review! 💕 It is now shown below.</p>
  }

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <label className="review-form__field">
        <span>Your name *</span>
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} required />
      </label>

      <label className="review-form__field">
        <span>What did you buy? *</span>
        <input value={product} onChange={(e) => setProduct(e.target.value)} maxLength={80} list="review-products" required />
        <datalist id="review-products">
          {productNames.map((n) => <option key={n} value={n} />)}
        </datalist>
      </label>

      <div className="review-form__field">
        <span>Your rating *</span>
        <div className="review-form__stars" role="radiogroup" aria-label="Your rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={rating === n}
              aria-label={`${n} star${n > 1 ? 's' : ''}`}
              className={`review-form__star${n <= rating ? ' on' : ''}`}
              onClick={() => setRating(n)}
            >
              ★
            </button>
          ))}
        </div>
      </div>

      <label className="review-form__field">
        <span>Your review *</span>
        <textarea value={text} onChange={(e) => setText(e.target.value)} maxLength={1000} rows={4} required />
      </label>

      <label className="review-form__field">
        <span>Add a photo (optional)</span>
        <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files?.[0] || null)} />
      </label>

      <input
        className="review-form__trap"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        name="website"
      />

      <p className="review-form__note">Your name, review and photo will be visible to everyone who visits this site.</p>
      {error && <p className="review-form__error" role="alert">{error}</p>}

      <button type="submit" className="reviews__more-btn review-form__submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Post my review'}
      </button>
    </form>
  )
}

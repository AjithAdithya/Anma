import React, { useState, useEffect } from 'react'
import { reviews } from '../data/reviews'
import { fetchCustomerReviews } from '../data/reviewsApi'
import ReviewForm from './ReviewForm'
import '../styles/Reviews.css'

// Only a few cards are shown at first, so phones don't download every review photo up front
const FIRST_COUNT = 6
const MORE_COUNT = 9

// Opening this link takes a customer straight to the review form
const reviewLink = () => `${window.location.origin}/?review`

export default function Reviews() {
  const [shown, setShown] = useState(FIRST_COUNT)
  const [customerReviews, setCustomerReviews] = useState([])
  const [formOpen, setFormOpen] = useState(false)

  // If the database can't be reached, the built-in reviews still show
  useEffect(() => {
    fetchCustomerReviews().then(setCustomerReviews).catch(() => {})
  }, [])

  // the "Write a Review" button at the top of the page opens the form
  useEffect(() => {
    const open = () => setFormOpen(true)
    window.addEventListener('anma-write-review', open)
    return () => window.removeEventListener('anma-write-review', open)
  }, [])

  // someone arrived through the shareable link
  useEffect(() => {
    if (!new URLSearchParams(window.location.search).has('review')) return
    setFormOpen(true)
    // jump straight there, and again once photos above have settled
    const jump = () => document.getElementById('reviews')?.scrollIntoView({ behavior: 'instant', block: 'start' })
    const timers = [300, 1200].map((ms) => setTimeout(jump, ms))
    return () => timers.forEach(clearTimeout)
  }, [])

  const [copied, setCopied] = useState(false)
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(reviewLink())
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.prompt('Copy this link:', reviewLink())
    }
  }

  // newest customer reviews first, then the built-in ones
  const allReviews = [...customerReviews, ...reviews]
  const handleAdded = (review) => setCustomerReviews((list) => [review, ...list.filter((r) => r.id !== review.id)])

  return (
    <section id="reviews" className="reviews">
      <div className="reviews__header">
        <h2 className="section-title">Customer Reviews 💕</h2>
        <p className="section-subtitle">
          Kind words from the lovely people who bring our creations home.
        </p>
      </div>

      <div className="reviews__write">
        {!formOpen && <p className="reviews__write-prompt">Bought something from us? Tell us what you think!</p>}
        <button type="button" className="reviews__write-btn" onClick={() => setFormOpen((v) => !v)} aria-expanded={formOpen}>
          {formOpen ? 'Close' : '✍️ Write a review'}
        </button>
        <div className="reviews__share">
          <button type="button" className="reviews__share-btn" onClick={copyLink}>
            {copied ? '✅ Link copied!' : '🔗 Copy review link'}
          </button>
          <a
            className="reviews__share-btn"
            href={`https://wa.me/?text=${encodeURIComponent(`We'd love your feedback! Write a review for ANMA Crochet here: ${reviewLink()}`)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Share on WhatsApp
          </a>
        </div>
        {formOpen && <ReviewForm onAdded={handleAdded} />}
      </div>

      <div className="reviews__grid">
        {allReviews.slice(0, shown).map((r) => (
          <article key={r.id} className={`reviews__card${r.layout === 'grid' ? ' reviews__card--grid' : ''}`}>
            {(r.images || (r.image ? [r.image] : [])).length > 0 && (
              <div
                className="reviews__imgs"
                style={r.layout === 'grid' && (r.images || []).length === 5 ? { gridTemplateColumns: 'repeat(5, 1fr)' } : undefined}
              >
                {(r.images || [r.image]).map((src, i) => (
                  <img key={i} className="reviews__img" src={src} alt={r.product} loading="lazy" decoding="async" />
                ))}
              </div>
            )}
            <div className="reviews__body">
              <div className="reviews__stars" aria-label={`${r.rating} out of 5 stars`}>
                {'★'.repeat(r.rating)}
              </div>
              <p className="reviews__text">"{r.text}"</p>
              <div className="reviews__footer">
                <div className="reviews__avatar">{r.name.charAt(0)}</div>
                <div>
                  <p className="reviews__name">{r.name}</p>
                  <p className="reviews__product">Bought: {r.product}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {shown < allReviews.length && (
        <div className="reviews__more">
          <button type="button" className="reviews__more-btn" onClick={() => setShown((n) => n + MORE_COUNT)}>
            Show more reviews
          </button>
        </div>
      )}

      <p className="reviews__count">
        <strong>{allReviews.length}</strong> happy customer reviews 💕
      </p>
    </section>
  )
}

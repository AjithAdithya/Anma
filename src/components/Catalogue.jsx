import React, { useState, useEffect } from 'react'
import { trackEvent } from '../analytics'
import { products, categories, subcategoriesByCategory } from '../data/products'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'
import '../styles/Catalogue.css'

const PAGE_SIZE = 10

function sortProducts(list, sortBy) {
  const copy = [...list]
  if (sortBy === 'price-asc')  return copy.sort((a, b) => a.price - b.price)
  if (sortBy === 'price-desc') return copy.sort((a, b) => b.price - a.price)
  if (sortBy === 'category')   return copy.sort((a, b) => a.category.localeCompare(b.category))
  return copy
}

const coverOf = (product) => product?.variants?.[0]?.image || product?.image

// One picture tile per section, using the first product photo in that section
// unless a specific product is chosen here
const coverProducts = { Clips: 'Kitty Snap Clips' }
const tiles = categories.map((cat) => ({
  cat,
  label: cat === 'All' ? 'All Products' : cat,
  image: coverOf(
    products.find((p) => p.category === cat && p.name === coverProducts[cat]) ||
    products.find((p) => p.category === (cat === 'All' ? 'Flowers & Bouquets' : cat))
  ),
}))

// The open section is kept in the address (?category=Bags) so Back and shared links work
const categoryFromUrl = () => {
  const cat = new URLSearchParams(window.location.search).get('category')
  return categories.includes(cat) ? cat : null
}

const showSection = () =>
  setTimeout(() => document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0)

export default function Catalogue() {
  const [activeCategory, setActiveCategory] = useState(categoryFromUrl) // null = show the category pictures
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [sortBy, setSortBy] = useState('default')
  const [page, setPage] = useState(1)
  const [subCategory, setSubCategory] = useState('All')

  // Follow the address on first load and when the visitor presses Back or Forward
  useEffect(() => {
    const syncFromUrl = () => {
      const itemId = new URLSearchParams(window.location.search).get('item')
      setSelectedProduct(products.find((p) => p.id === Number(itemId)) || null)
      setActiveCategory(categoryFromUrl())
      setSubCategory('All')
    }
    syncFromUrl()
    if (categoryFromUrl()) showSection()
    window.addEventListener('popstate', syncFromUrl)
    return () => window.removeEventListener('popstate', syncFromUrl)
  }, [])

  // Reset to page 1 whenever filter or sort changes
  useEffect(() => { setPage(1) }, [activeCategory, sortBy, subCategory])

  const openCategory = (cat) => {
    const url = new URL(window.location)
    if (cat) url.searchParams.set('category', cat)
    else url.searchParams.delete('category')
    url.searchParams.delete('item')
    window.history.pushState({}, '', url)
    setActiveCategory(cat)
    setSubCategory('All')
    showSection()
    if (cat) trackEvent('category_filtered', { category: cat })
  }

  // The category links in the footer open a section too
  useEffect(() => {
    const open = (e) => openCategory(e.detail)
    window.addEventListener('anma-open-category', open)
    return () => window.removeEventListener('anma-open-category', open)
  }, [])

  const handleSortChange = (sort) => {
    setSortBy(sort)
    trackEvent('sort_changed', { sort })
  }

  const handleSelect = (product) => {
    setSelectedProduct(product)
    const url = new URL(window.location)
    url.searchParams.set('item', product.id)
    window.history.pushState({}, '', url)
  }

  const handleClose = () => {
    setSelectedProduct(null)
    const url = new URL(window.location)
    url.searchParams.delete('item')
    window.history.pushState({}, '', url)
  }

  const handlePageChange = (newPage) => {
    setPage(newPage)
    document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const filtered   = activeCategory === 'All'
    ? products
    : products.filter((p) =>
        p.category === activeCategory &&
        (!subcategoriesByCategory[activeCategory] || subCategory === 'All' || p.subcategory === subCategory)
      )
  const sorted    = sortProducts(filtered, sortBy)
  const totalPages = Math.ceil(sorted.length / PAGE_SIZE)
  const paginated  = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const rangeStart = (page - 1) * PAGE_SIZE + 1
  const rangeEnd   = Math.min(page * PAGE_SIZE, sorted.length)

  // Page number list with ellipsis for large sets
  const pageNumbers = () => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1)
    const pages = new Set([1, totalPages, page, page - 1, page + 1].filter(p => p >= 1 && p <= totalPages))
    return [...pages].sort((a, b) => a - b)
  }

  return (
    <section id="catalogue" className="catalogue">
      {/* Header */}
      <div className="catalogue__header">
        <h2 className="section-title">
          {!activeCategory ? 'Categories 🧶' : activeCategory === 'All' ? 'All Products' : activeCategory}
        </h2>
        <p className="section-subtitle">
          Every piece is made with patience, passion, and a whole lot of yarn love.
        </p>
      </div>

      {!activeCategory ? (
        <div className="catalogue__tiles">
          {tiles.map((tile) => (
            <button key={tile.cat} type="button" className="catalogue__tile" onClick={() => openCategory(tile.cat)}>
              <span className="catalogue__tile-frame">
                {tile.image
                  ? <img src={tile.image} alt="" loading="lazy" decoding="async" />
                  : <span aria-hidden="true">🧶</span>}
              </span>
              <span className="catalogue__tile-name">{tile.label}</span>
            </button>
          ))}
        </div>
      ) : (
        <>
      <div className="catalogue__back">
        <button type="button" className="catalogue__back-btn" onClick={() => openCategory(null)}>
          ← All categories
        </button>
      </div>

      {/* Dolls subsections */}
      {subcategoriesByCategory[activeCategory] && (
        <div className="catalogue__subfilters" role="group" aria-label="Filter by type">
          {subcategoriesByCategory[activeCategory].map((sub) => (
            <button
              key={sub}
              className={`catalogue__sub-btn${subCategory === sub ? ' active' : ''}`}
              onClick={() => { setSubCategory(sub); trackEvent('doll_subcategory_filtered', { subcategory: sub }) }}
              aria-pressed={subCategory === sub}
            >
              {sub}
            </button>
          ))}
        </div>
      )}

      {/* Controls: count + sort */}
      <div className="catalogue__controls">
        <p className="catalogue__count">
          {sorted.length > 0
            ? <>Showing <strong>{rangeStart}–{rangeEnd}</strong> of <strong>{sorted.length}</strong> {sorted.length === 1 ? 'item' : 'items'}{activeCategory !== 'All' ? ` in ${activeCategory}` : ''}</>
            : 'No items found'
          }
        </p>
        <div className="catalogue__sort">
          <label className="catalogue__sort-label" htmlFor="sort-select">Sort by</label>
          <select
            id="sort-select"
            className="catalogue__sort-select"
            value={sortBy}
            onChange={(e) => handleSortChange(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="category">Category (A–Z)</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="catalogue__grid">
        {paginated.length > 0 ? (
          paginated.map((product) => (
            <ProductCard key={product.id} product={product} onSelect={handleSelect} />
          ))
        ) : (
          <div className="catalogue__empty">
            <span className="catalogue__empty-emoji">🔍</span>
            <p className="catalogue__empty-text">No items found in this category yet!</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="catalogue__pagination">
          <button
            className="catalogue__page-btn catalogue__page-btn--nav"
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 1}
            aria-label="Previous page"
          >
            ← Prev
          </button>

          {pageNumbers().map((p, i, arr) => (
            <React.Fragment key={p}>
              {i > 0 && arr[i - 1] !== p - 1 && (
                <span className="catalogue__page-ellipsis">…</span>
              )}
              <button
                className={`catalogue__page-btn${page === p ? ' active' : ''}`}
                onClick={() => handlePageChange(p)}
                aria-label={`Page ${p}`}
                aria-current={page === p ? 'page' : undefined}
              >
                {p}
              </button>
            </React.Fragment>
          ))}

          <button
            className="catalogue__page-btn catalogue__page-btn--nav"
            onClick={() => handlePageChange(page + 1)}
            disabled={page === totalPages}
            aria-label="Next page"
          >
            Next →
          </button>
        </div>
      )}

        </>
      )}

      {/* Lightbox modal */}
      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={handleClose} />
      )}
    </section>
  )
}

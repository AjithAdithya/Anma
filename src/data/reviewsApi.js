// Reviews written by customers, stored in the shop's Supabase project.
// The publishable key is meant to be public: the database only lets visitors read and add reviews.
const URL_BASE = 'https://iwvqgejcmkemhhgzmcii.supabase.co'
const KEY = 'sb_publishable_8P-p15Zo41Phd5CtgVKj6w_lQa4cmAt'

const toCard = (row) => ({
  id: `customer-${row.id}`,
  name: row.name,
  product: row.product,
  rating: row.rating,
  text: row.text,
  image: row.photo_url || undefined,
})

async function check(response) {
  if (response.ok) return response
  const body = await response.json().catch(() => ({}))
  throw new Error(body.message || `Request failed (${response.status})`)
}

export async function fetchCustomerReviews() {
  // id 1 is the entry used to test the setup, so it is never shown
  const query = 'select=id,name,product,rating,text,photo_url&id=neq.1&order=created_at.desc&limit=200'
  const response = await check(await fetch(`${URL_BASE}/rest/v1/reviews?${query}`, { headers: { apikey: KEY } }))
  return (await response.json()).map(toCard)
}

// Shrink the customer's photo in their browser before uploading it
async function shrinkPhoto(file) {
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    const scale = Math.min(1, 900 / Math.max(img.naturalWidth, img.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(img.naturalWidth * scale)
    canvas.height = Math.round(img.naturalHeight * scale)
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    return await new Promise((resolve, reject) =>
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Could not read that photo'))), 'image/jpeg', 0.8)
    )
  } catch {
    throw new Error('Could not read that photo. Please try a JPG or PNG picture.')
  } finally {
    URL.revokeObjectURL(url)
  }
}

async function uploadPhoto(file) {
  const blob = await shrinkPhoto(file)
  const name = `${crypto.randomUUID()}.jpg`
  await check(await fetch(`${URL_BASE}/storage/v1/object/review-photos/${name}`, {
    method: 'POST',
    headers: { apikey: KEY, 'Content-Type': 'image/jpeg' },
    body: blob,
  }))
  return `${URL_BASE}/storage/v1/object/public/review-photos/${name}`
}

export async function addReview({ name, product, rating, text, photo }) {
  const photo_url = photo ? await uploadPhoto(photo) : null
  const response = await check(await fetch(`${URL_BASE}/rest/v1/reviews?select=id,name,product,rating,text,photo_url`, {
    method: 'POST',
    headers: { apikey: KEY, 'Content-Type': 'application/json', Prefer: 'return=representation' },
    body: JSON.stringify({ name: name.trim(), product: product.trim(), rating, text: text.trim(), photo_url }),
  }))
  return toCard((await response.json())[0])
}

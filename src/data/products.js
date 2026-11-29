// Glob imports — one array per category folder (HEIC excluded)
// Only the new bag-*.png photos are shown (old .jpg files are ignored)
const bagFiles = Object.entries(
  import.meta.glob('../assets/Bags/*.png', { eager: true, import: 'default' })
)
// Sling bag is one product with brown / grey colour variants
const slingColours = { brown: '#5A3A2A', blue: '#4A6078' }
const slingLabels = { brown: 'Brown', blue: 'Grey' }
const slingVariants = bagFiles
  .filter(([path]) => path.includes('-flap-crossbody'))
  .map(([path, image]) => {
    const key = Object.keys(slingColours).find((c) => path.includes(`-${c}-`))
    return { label: slingLabels[key], color: slingColours[key], image }
  })
const bagNames = {
  'brown-flower-bucket': 'Brown Motif Bucket Bag',
  'sunflower-sling': 'Sunflower Sling Bag',
  'pink-yellow-flap': 'Daisy Sling Bag',
}
const bagImages = bagFiles
  .filter(([path]) => !path.includes('-flap-crossbody'))
  .map(([path, image]) => {
    const key = Object.keys(bagNames).find((k) => path.includes(k))
    return { image, name: key ? bagNames[key] : undefined }
  })
const bangleAll = Object.entries(
  import.meta.glob('../assets/Bangles/*.{jpg,png,webp}', { eager: true, import: 'default' })
)
const bangleImageFor = (key) => bangleAll.find(([path]) => path.includes(`bangle-${key}.`))?.[1]
// Plain and multicolour bangles are sets with a colour picker
const plainBangleVariants = [['blue', 'Blue'], ['pink', 'Pink'], ['red', 'Red']]
  .map(([k, label]) => ({ label, image: bangleImageFor(k) }))
const multiBangleVariants = [['lavender-green', 'Lavender & Green'], ['pink-green', 'Pink & Green'], ['red-green', 'Red & Green']]
  .map(([k, label]) => ({ label, image: bangleImageFor(k) }))
const bangleNames = { 'sunflower-yellow': 'Sunflower Bangle', 'daisy-white': 'Daisy Bangle' }
const bangleSingles = Object.entries(bangleNames)
  .map(([k, name]) => ({ image: bangleImageFor(k), name }))
  .filter((b) => b.image)
const bangleImages = bangleSingles.map((b) => b.image)
const chainNames = {
  'pearl-blossom-set': 'Pearl Blossom Choker Set',
  'rose-pendant': 'Rose Pendant Chain',
  'rose-set': 'Rose Necklace & Earrings Set',
  'pink-pearl-blossom-set': 'Pink Pearl Blossom Necklace Set',
}
// Prices (₹) shown on the site for these chain items
const chainPrices = { 'pearl-blossom-set': 599, 'pink-pearl-blossom-set': 449, 'rose-pendant': 299, 'rose-set': 499 }
const chainFiles = Object.entries(
  import.meta.glob('../assets/Chains/*.{jpg,png,webp}', { eager: true, import: 'default' })
).map(([path, image]) => {
  const hit = Object.entries(chainNames).find(([k]) => path.includes(`chain-${k}`))
  return { image, name: hit ? hit[1] : undefined, price: hit ? chainPrices[hit[0]] : undefined }
})
const chainImages = chainFiles.map((c) => c.image)
// Only the new clip-*.png photos are shown (old .jpg files are ignored)
const clipNames = {
  'daisy-snap': 'Daisy Snap Clips',
  'kitty-snap': 'Kitty Snap Clips',
  'frog-snap': 'Froggy Snap Clips',
  'rose-snap': 'Rose Snap Clips',
  'panda-snap': 'Panda Snap Clips',
}
const clipAll = Object.entries(
  import.meta.glob('../assets/Clips/*.png', { eager: true, import: 'default' })
)
// Snap clips only; claw clips are grouped into one product below
const clipFiles = clipAll
  .filter(([path]) => !path.includes('-claw'))
  .map(([path, image]) => {
    const hit = Object.entries(clipNames).find(([k]) => path.includes(`clip-${k}`))
    return { image, name: hit ? hit[1] : undefined }
  })
const clipImages = clipFiles.map((c) => c.image)
// Claw clips: one "Daisy Claw Clips" product with colour variants
const clawColours = {
  'pink-flower-claw': { label: 'Pink', color: '#E86FC0' },
  'lavender-flower-claw': { label: 'Lavender', color: '#B58CE0' },
  'baby-pink-daisy-claw': { label: 'Baby Pink', color: '#F4B6CF' },
  'blue-flower-claw': { label: 'Blue', color: '#2A93B8' },
}
const clawVariants = Object.keys(clawColours).flatMap((k) => {
  const hit = clipAll.find(([path]) => path.includes(`clip-${k}`))
  return hit ? [{ ...clawColours[k], image: hit[1] }] : []
})
// Only the new beanie-*.png photos are shown (old .jpg files are ignored)
const beanieNames = {
  'lilac-ribbed': 'Lilac Ribbed Pom Beanie',
  'grey-braided': 'Grey Braided Pom Beanie',
  'rust-chenille': 'Rust Chenille Pom Beanie',
  'blue-pom-ribbed': 'Sky Blue Pom Beanie',
  'cream-ribbed': 'Cream Ribbed Pom Beanie',
}
const beanieFiles = Object.entries(
  import.meta.glob('../assets/Crochet Beanie/*.png', { eager: true, import: 'default' })
).map(([path, image]) => {
  const hit = Object.entries(beanieNames).find(([k]) => path.includes(`beanie-${k}`))
  return { image, name: hit ? hit[1] : undefined }
})
const beanieImages = beanieFiles.map((b) => b.image)
// Dolls: only the parrot (old photo) + the doll-129..188.png photos are shown
const dollNames = {
  '20240324_143112': 'Parrot',
  'doll-129': 'Penguin with Heart', 'doll-130': 'Pucca Doll', 'doll-132': 'Tom',
  'doll-133': 'Batman Doll', 'doll-135': 'Bunny Girl Doll', 'doll-136': 'Teddy Bear',
  'doll-137': 'Hug Doll', 'doll-138': 'Kung Fu Panda', 'doll-139': 'Squirrel',
  'doll-140': 'Mario', 'doll-141': 'Pooh & Hello Kitty Pair', 'doll-142': 'Chibi Batman',
  'doll-145': 'Harry Potter', 'doll-146': 'Shinchan Doll', 'doll-147': 'Deadpool (Back View)',
  'doll-148': 'Winnie the Pooh', 'doll-149': 'Hello Kitty', 'doll-150': 'Dora Doll',
  'doll-151': 'Blue Teddy Bear', 'doll-152': 'Blue Pikachu', 'doll-153': 'Luffy Doll',
  'doll-155': 'Captain America', 'doll-156': 'Jerry', 'doll-157': 'Love Teddy Bear',
  'doll-158': 'Jerry Keychain', 'doll-160': 'Itachi', 'doll-161': 'Blue Penguin',
  'doll-162': 'Flying Ace Snoopy', 'doll-163': 'Chhota Bheem', 'doll-164': 'Horse in Basket',
  'doll-166': 'LEEBit Doll', 'doll-167': 'Luffy Doll', 'doll-169': 'Heart Teddy',
  'doll-171': 'Deadpool', 'doll-172': 'Zoro Doll', 'doll-173': 'Pilot Doll',
  'doll-174': 'Sadness Doll', 'doll-175': 'Human Keepsake', 'doll-176': 'Itachi (Back View)',
  'doll-177': 'Gojo Satoru Doll', 'doll-178': 'Tall Tom Doll', 'doll-179': 'Joy Doll',
  'doll-180': 'Harry Potter (Back View)', 'doll-181': 'Noddy', 'doll-182': 'Purple Penguin',
  'doll-183': 'Puppy Plush', 'doll-184': 'Choro Doll', 'doll-185': 'Blue Pikachu (Back View)',
  'doll-186': 'Tom & Jerry Set', 'doll-187': 'Squirrel with Acorn', 'doll-188': 'Mini Minion', 'doll-189': 'Doraemon Straw Hat Doll', 'doll-190': 'Doraemon Yellow Hat Doll',
}
const dollAll = Object.entries(
  import.meta.glob('../assets/Dolls/*.{jpg,png}', { eager: true, import: 'default' })
)
const dollImageFor = (key) => dollAll.find(([path]) => path.includes(key + '.'))?.[1]
// Dolls with several photos are grouped into one product with a photo picker
const dollGroups = [
  {
    name: 'Marshall Fire Pup Set', sub: 'Paw Patrol',
    description: 'Handmade crochet Marshall fire pup — see the front, side and duo.',
    items: [['doll-131', 'Front'], ['doll-168', 'Side'], ['doll-134', 'Duo']],
  },
  {
    name: 'Teletubbies Set', sub: 'Teletubbies',
    description: 'Handmade crochet Teletubbies — see them standing together and stacked.',
    items: [['doll-154', 'Standing'], ['doll-144', 'Stacked']],
  },
  {
    name: 'Minion Pair Set', sub: 'Minions',
    description: 'Handmade crochet minion pair — see the pair and the stacked minions.',
    items: [['doll-165', 'Pair'], ['doll-170', 'Garden'], ['doll-143', 'Stacked']],
  },
  {
    name: 'Harry Potter Set', sub: 'Normal',
    description: 'Handmade crochet Harry Potter — see the front and back.',
    items: [['doll-145', 'Front'], ['doll-180', 'Back']],
  },
  {
    name: 'Deadpool Set', sub: 'Marvel',
    description: 'Handmade crochet Deadpool — see the front and back.',
    items: [['doll-171', 'Front'], ['doll-147', 'Back']],
  },
  {
    name: 'Blue Pikachu Set', sub: 'Normal',
    description: 'Handmade crochet blue Pikachu — see the front and back.',
    items: [['doll-152', 'Front'], ['doll-185', 'Back']],
  },
  {
    name: 'Itachi Set', sub: 'Anime',
    description: 'Handmade crochet Itachi — see the front and back.',
    items: [['doll-160', 'Front'], ['doll-176', 'Back']],
  },
]
const groupedDollKeys = dollGroups.flatMap((g) => g.items.map(([k]) => k))
const dollFiles0 = dollAll
  .map(([path, image]) => {
    const hit = Object.entries(dollNames).find(([k]) => path.includes(k + '.'))
    return hit ? { key: hit[0], image, name: hit[1] } : null
  })
  .filter((d) => d && !groupedDollKeys.includes(d.key) && !['doll-158', 'doll-153'].includes(d.key)) // Jerry Keychain + old Luffy Doll removed
// Tom & Jerry Set first among the single dolls
const dollFiles = [
  ...dollFiles0.filter((d) => d.key === 'doll-186'),
  ...dollFiles0.filter((d) => d.key !== 'doll-186'),
]
const dollImages = dollFiles.map((d) => d.image)
// Subsections inside the Dolls category (anything not listed is "Normal")
export const dollSubcategories = ['All', 'Marvel', 'DC', 'Tom & Jerry', 'Anime', 'Inside Out', 'Paw Patrol', 'Teletubbies', 'Minions', 'Normal']
const dollSubByKey = {
  'doll-155': 'Marvel', 'doll-147': 'Marvel', 'doll-171': 'Marvel',
  'doll-133': 'DC', 'doll-142': 'DC',
  'doll-132': 'Tom & Jerry', 'doll-178': 'Tom & Jerry', 'doll-156': 'Tom & Jerry', 'doll-158': 'Tom & Jerry', 'doll-186': 'Tom & Jerry',
  'doll-153': 'Anime', 'doll-167': 'Anime', 'doll-172': 'Anime', 'doll-177': 'Anime', 'doll-160': 'Anime', 'doll-176': 'Anime', 'doll-146': 'Anime', 'doll-184': 'Anime', 'doll-189': 'Anime', 'doll-190': 'Anime',
  'doll-174': 'Inside Out', 'doll-179': 'Inside Out',
  'doll-188': 'Minions',
}
const dollSubOf = (key) => dollSubByKey[key] ?? 'Normal'
const dollGroupProducts = dollGroups.map((g) => ({
  ...g,
  variants: g.items.map(([k, label]) => ({ label, image: dollImageFor(k) })),
}))
// Only the new earring-*.png photos are shown (old .jpg files are ignored)
const earringFiles = Object.entries(
  import.meta.glob('../assets/Earrings/*.png', { eager: true, import: 'default' })
)
// Earrings sold in several colours are grouped into one product with variants
const colourHex = { blue: '#6F95DD', pink: '#F58FA3', red: '#D61F3B', purple: '#B58CE0' }
const groupFiles = (marker) => earringFiles
  .filter(([path]) => path.includes(marker))
  .map(([path, image]) => {
    const key = Object.keys(colourHex).find((c) => path.includes(`-${c}-`))
    return { label: key === 'purple' ? 'Violet' : key[0].toUpperCase() + key.slice(1), color: colourHex[key], image }
  })
const heartVariants = groupFiles('-heart')
const flowerVariants = groupFiles('-puff-flower')
const pearlImg = (key) => earringFiles.find(([path]) => path.includes(key))?.[1]
const pearlVariants = [['earring-pearl-stud', 'Cream Flower', '#F3E9D8'], ['earring-pearl-pink', 'Pink Flower', '#F58FA3']]  .map(([k, label, color]) => ({ label, color, image: pearlImg(k) }))
const earringNames = {
  'earring-butterfly': 'Butterfly Earrings',
  'earring-cherry': 'Cherry Earrings',
  'earring-daisy-white-card': 'Daisy Earrings',
  'earring-granny-square': 'Granny Square Earrings',
  'earring-jhumka-flower': 'Jhumka Earrings',
  'earring-mandala': 'Mandala Earrings',
  'earring-pearl-stud': 'Pearl Earring',
  'earring-red-poppy': 'Red Poppy Earrings',
  'earring-red-puff-stud': 'Puffy Flower Stud',
  'earring-red-rose': 'Red Rose Earrings',
  'earring-rose-leaf': 'Rose Earring',
  'earring-strawberry': 'Strawberry Earrings',
  'earring-sunflower': 'Sunflower Earrings',
}
const earringSingles = earringFiles
  .filter(([path]) => !path.includes('-heart') && !path.includes('-puff-flower') && !path.includes('-pearl-'))
  .map(([path, image]) => {
    const hit = Object.entries(earringNames).find(([k]) => path.includes(k))
    return { image, name: hit ? hit[1] : undefined }
  })
const earringImages = earringSingles.map((e) => e.image)
// Flower Pots: old page-4 photos (items 31-39 of the .jpg files) + new pot-NN.png photos
const oldPotFiles = Object.entries(
  import.meta.glob('../assets/Flower Pots/*.jpg', { eager: true, import: 'default' })
).slice(30)
const oldPotImg = (key) => oldPotFiles.find(([path]) => path.includes(key))?.[1]
const potAll = Object.entries(
  import.meta.glob('../assets/Flower Pots/*.png', { eager: true, import: 'default' })
)
const potImg = (n) => potAll.find(([path]) => path.includes(`pot-${n}.`))?.[1]
const potVariants = (items) => items.map(([n, label, fit]) => ({ label, image: potImg(n), ...(fit ? { fit } : {}) }))
// Each pot card: single photo (image) or a set (variants with a picker). Array order = display order.
const potSet = (name, description, variants, variantLabel) => ({ name, description, variants, variantLabel })
const pot = (n, name, fit) => ({ name, image: potImg(n), fit })
const potCards = [
  // ---- page 1 ----
  potSet('Tulip Pot Set', 'Handmade crochet tulip pots in many colours — pick your favourite.',
    potVariants([[113, 'Pink'], [77, 'Royal Blue'], [87, 'Sky Blue'], [86, 'Yellow'], [112, 'White'], [103, 'Lavender'], [95, 'Peach'], [96, 'Light Peach']])),
  potSet('Daisy Pot Set', 'Handmade crochet daisy pots in white, red, purple and pink.',
    potVariants([[121, 'White'], [76, 'Red'], [90, 'Purple'], [101, 'Pink']])),
  potSet('Puffy Flower Pot Set', 'Puffy crochet flower pots — pick your colour.',
    potVariants([[118, 'Purple', 'contain'], [119, 'Yellow', 'contain'], [117, 'Plum', 'contain'], [115, 'Light Pink', 'contain'], [116, 'Pink', 'contain'], [120, 'Red']])),
  potSet('Smiley Sunflower & Daisy Pot', 'A cheerful smiling pot with a sunflower and a daisy.',
    potVariants([[73, 'Light Pot'], [84, 'Tan Pot']]), 'View'),
  pot(100, 'Sunflower Brown Pot'),
  pot(102, 'Red Rose Pot'),
  pot(107, 'Cactus Pot'),
  pot(280, 'Twin Heart Flower Pot'),
  pot(281, 'Sunflower Terracotta Pot'),
  { name: 'Egg Friends Pot', image: oldPotImg('IMG-20260102-WA0011') },
  pot(85, 'Red Heart Plant Pot', 'contain'),
  // ---- rest ----
  pot(74, 'Sunflower Grey Pot'), pot(110, 'Pale Sunflower Grey Pot'),
  pot(99, 'Sunflower Keychain Pots'), pot(108, 'Hanging Sunflower Pot'),
  potSet('Lily Pot Set', 'Handmade crochet lily pots in pink, yellow and red — pick your colour.',
    potVariants([[91, 'Pink'], [97, 'Light Pink'], [93, 'Yellow'], [122, 'Red']])),
  pot(82, 'Red Heart Pot with Blue Ribbon', 'contain'), pot(89, 'Blue Heart Pot'),
  pot(83, 'Rose Keychain Pots'),
  pot(104, 'Mixed Flower Bouquet Pot'), pot(88, 'Pastel Daisy Bouquet Pot'), pot(92, 'Mini Daisy Pot Set'),
  pot(78, 'Triple Tulip Pot'), pot(94, 'White & Purple Tulip Pot'), pot(114, 'Tulip Bouquet Pot with Hearts'),
  pot(80, 'Pink Petal Tulip Pot'), pot(105, 'Radish Pot with Blue Tulip'),
  potSet('Lotus Pot Set', 'Handmade crochet lotus pots — see every angle.',
    [['20260315_214117', 'Photo 1'], ['20260316_092751', 'Photo 2'], ['20260316_092829', 'Photo 3']]
      .map(([k, label]) => ({ label, image: oldPotImg(k) })), 'View'),
  { name: 'Rose Pot', image: oldPotImg('20260307_155413') },
  pot(106, 'Puffy Flower Pot Row'),
  pot(282, 'Purple Lily Pot', 'contain'),
].filter((c) => c.image || c.variants)
// Only the new bouquet-NNN.png photos are shown (older bouquet photos are hidden)
const bouquetNames = {
  247: 'Piggy Tulip & Puffy Flower Bouquet',
  189: 'Blue Teddy Heart Bouquet', 190: 'Bee & Penguin Flower Bouquet', 191: 'Sunflower Lily Heart Bouquet',
  192: 'White Tulip Bouquet', 193: 'Daisy Rose Tulip Blue Bouquet', 194: 'Pink Lotus Bouquet',
  195: 'Sunflower Rose Duo Hand Bouquet', 196: 'Red Rose Duo Bouquet', 197: 'Sunflower Rose Royal Blue Bouquet',
  198: 'Rose Tulip Daisy Bouquet', 199: 'Rainbow Tulip Rose Bouquet', 200: 'Purple Tulip & Daisy Bouquet',
  201: 'White Lily Bouquet', 202: 'Sunflower & Roses Cream Bouquet', 203: 'Five Red Roses Bouquet',
  204: 'Red Roses Black Wrap Bouquet', 205: 'Heart Petal Flower Bouquet', 206: 'Lilac & White Lily Bouquet',
  207: 'Tulip Mix Burlap Bouquet', 208: 'Black & White Rose Bouquet', 209: 'Lilac Tulip & Rose Bouquet',
  210: 'Five Sunflowers Bouquet', 211: 'Blue Bloom Bouquet', 212: 'Sunflower Lilac Tulip Bouquet',
  213: 'Red Rosebud Bouquet', 214: 'Daisy Tulip Rose Pink Bouquet', 215: 'Sunflower Purple Wrap Bouquet',
  216: 'Sunflower & Daisy Bouquet', 217: 'Black & White Glow Bouquet', 218: 'Mini Tulip & Sunflower Bouquet',
  219: 'Twin Red Hearts Bouquet', 220: 'Sunflower Rose Lilac Ribbon Bouquet', 221: 'Sunflower Pink Wrap Bouquet',
  222: 'Mauve Tulip Duo Bouquet', 223: 'Piggy Sunflower Bouquet', 224: 'Red Hearts Bouquet',
  225: 'Black & White Heart Bouquet', 226: 'Lily Garden Bouquet', 227: 'Colourful Daisy Trio Bouquet',
  228: 'Blue Lily Bouquet', 229: 'White Daisy Burlap Bouquet', 230: 'Sunflower & Pink Rose Bouquet',
  231: 'Single White Tulip', 232: 'Orange Rose Duo Bouquet', 233: 'Purple Rose Duo Bouquet',
  234: 'Nine Daisies Bouquet', 235: 'Pink & Lilac Tulip Bouquet', 236: 'White & Lilac Tulip Bouquet',
  237: 'Blue & White Hearts Bouquet', 238: 'Sunflower Duo Bouquet', 239: 'Sunflower in Glass Vase',
  240: 'White Plumeria Bouquet', 241: 'Grand Mixed Flower Bouquet', 242: 'Sunflower Rose Daisy Bouquet',
  243: 'Pink Rose & Sunflower Bouquet', 244: 'Red Rose & White Tulip Bouquet',
  245: 'Pink Rose Bouquet', 246: 'Purple Tulip & Sunflower Bouquet',
}
const bouquetFiles = Object.entries(
  import.meta.glob('../assets/Flowers & Bouquets/bouquet-*.png', { eager: true, import: 'default' })
).map(([path, image]) => {
  const n = path.match(/bouquet-(\d+)\.png/)?.[1]
  return { image, name: bouquetNames[n] }
})
const bouquetImages = bouquetFiles.map((b) => b.image)
const gajraImages = Object.values(
  import.meta.glob('../assets/Gajra/*.jpg', { eager: true, import: 'default' })
)
const keychainNames = {
  'harry-plain': 'Harry Potter Keychain', 'harry-glasses': 'Harry Potter Keychain Glasses',
  'car-front': 'Car Keychain', 'car-side': 'Car Keychain Side',
  'strawberry-flower': 'Strawberry Blossom Keychain', 'bunny': 'Bunny Keychain', 'astronaut': 'Astronaut Keychain',
  'astronaut-side': 'Astronaut Keychain (Side View)', 'turtle-orange': 'Orange Turtle Keychain',
  'rainbow-trio': 'Rainbow Keychains Set', 'dog': 'Puppy Keychain', 'sun-orange': 'Sunshine Keychain',
  'turtle-tomato': 'Tomato Turtle Keychain', 'kirby': 'Kirby Keychain', 'watermelon': 'Watermelon Keychains',
  'turtle-red': 'Red Shell Turtle Keychain',
  'earth-smiley': 'Smiley Earth Keychain', 'no-face': 'No-Face Keychain', 'turtle-kiwi': 'Kiwi Turtle Keychain',
  'octopus-purple': 'Purple Octopus Keychain', 'tulip-pair': 'Tulip Pair Keychain', 'minions': 'Minion Trio Keychains',
  'earth-ball': 'Earth Ball Keychain', 'evil-eye-tassel': 'Evil Eye Tassel Keychain', 'ball-red': 'Red Striped Ball Keychain',
  'octopus-blue': 'Blue Octopus Keychain', 'ghost': 'Ghost Keychain', 'flower-purple': 'Purple Puff Flower Keychain',
  'doctor-coat': 'Doctor Coat Keychain', 'whale-blue': 'Blue Whale Keychain', 'octopus-pink': 'Pink Octopus Keychain',
  'earth-plain': 'Globe Keychain', 'unicorn': 'Unicorn Keychain', 'turtle-rainbow': 'Rainbow Turtle Keychain',
  'sunflower-gold': 'Sunflower Keychain', 'whale-pink': 'Pink Whale Keychain', 'rainbow-single': 'Rainbow Arch Keychain',
  'sunflower-kid': 'Sunflower Kid Keychain', 'bunny-grumpy': 'Grumpy Bunny Keychain', 'turtle-star': 'Starfish Turtle Keychain',
  'turtle-watermelon': 'Watermelon Turtle Keychain', 'star-yellow': 'Yellow Star Keychain', 'army': 'BTS Army Keychain',
  'cherry': 'Cherry Keychain', 'flower-pink': 'Pink Puff Flower Keychain', 'bluebell-sprout': 'Tulip Keychain',
  'turtle-heart': 'Love Turtle Keychain', 'cloud-blue': 'Sleepy Cloud Keychain', 'daisy-white': 'Daisy Keychain',
  'earth-globe': 'World Globe Keychain', 'whale-purple': 'Purple Whale Keychain', 'soccer': 'Football Keychain',
  'strawberry-gold': 'Strawberry Keychain', 'bunny-plain': 'Bunny Face Keychain', 'lily-valley': 'Lily of the Valley Keychain',
  'turtle-navy': 'Navy Turtle Keychain', 'heart-pink': 'Pink Heart Keychain', 'jersey-rohit': 'Rohit 45 Jersey Keychain',
  'jersey-virat': 'Virat 18 Jersey Keychain', 'heart-red': 'Red Heart Keychain', 'jersey-dhoni': 'Dhoni 7 Jersey Keychain',
  'turtle-pink': 'Pink Turtle Keychain',
  'turtle-flower': 'Flower Turtle Keychain', 'turtle-strawberry': 'Strawberry Turtle Keychain',
  'hearts': 'Red Heart Keychains', 'earth': 'Earth Keychain', 'stars': 'Smiley Star Keychains',
  'star-moon': 'Star & Moon Keychains', 'sun': 'Smiley Sun Keychain',
  'turtle-dragonfruit': 'Dragon Fruit Turtle Keychain', 'turtle-pudding': 'Cherry Pudding Turtle Keychain',
  'rainbow': 'Rainbow Keychain', 'evil-eye': 'Evil Eye Keychain',
}
const keychainAll = Object.entries(
  import.meta.glob('../assets/Keychains/keychain-*.{png,webp}', { eager: true, import: 'default' })
).map(([path, image]) => {
  const hit = Object.entries(keychainNames).find(([k]) => path.includes(`keychain-${k}.`))
  return { key: hit ? hit[0] : undefined, image, name: hit ? hit[1] : undefined }
})
const keychainImg = (key) => keychainAll.find((k) => k.key === key)?.image
// Keychains with several photos are grouped into one product with a picker
const keychainGroups = [
  { name: 'Harry Potter Keychain', variantLabel: 'View', description: 'Handmade crochet Harry Potter keychain, about 1 inch tall — see it with and without glasses.',
    items: [['harry-glasses', 'With Glasses'], ['harry-plain', 'Without Glasses']] },
  { name: 'Car Keychain', variantLabel: 'View', description: 'Handmade crochet car keychain, about 1.5 inches — see the front and side view.',
    items: [['car-front', 'Front'], ['car-side', 'Side']] },
  { name: 'Astronaut Keychain', variantLabel: 'View', description: 'Handmade crochet astronaut keychain — see the front and side view.',
    items: [['astronaut', 'Front'], ['astronaut-side', 'Side']] },
  { name: 'Earth Keychains', variantLabel: 'View', description: 'Handmade crochet earth keychains — pick your view of the world.',
    items: [['earth-smiley', 'Smiley'], ['earth-plain', 'Australia'], ['earth-ball', 'Europe and Asia'], ['earth', 'North Pole'], ['earth-globe', 'North and South America']] },
  { name: 'Octopus Keychains', variantLabel: 'Colour', description: 'Cute handmade crochet octopus keychains in purple, blue and pink.',
    items: [['octopus-purple', 'Purple'], ['octopus-blue', 'Blue'], ['octopus-pink', 'Pink']] },
  { name: 'Fruit Turtle Keychains', variantLabel: 'Fruit', description: 'Handmade crochet turtles with fruit shells — strawberry, dragon fruit, orange, kiwi, watermelon and tomato.',
    items: [['turtle-strawberry', 'Strawberry'], ['turtle-dragonfruit', 'Dragon Fruit'], ['turtle-orange', 'Orange'], ['turtle-kiwi', 'Kiwi'], ['turtle-watermelon', 'Watermelon'], ['turtle-tomato', 'Tomato']] },
  { name: 'Whale Keychains', variantLabel: 'Colour', description: 'Cute handmade crochet whale keychains in blue, pink and purple.',
    items: [['whale-blue', 'Blue'], ['whale-pink', 'Pink'], ['whale-purple', 'Purple']] },
  { name: 'Turtle Keychains', variantLabel: 'Colour', description: 'Handmade crochet turtle keychains in navy, red and pink.',
    items: [['turtle-navy', 'Navy'], ['turtle-red', 'Red'], ['turtle-pink', 'Pink']] },
  { name: 'Yellow and Blue Star Pair', variantLabel: 'View', description: 'Cute smiley crochet star keychains — see the single yellow star and the yellow and blue pair.',
    items: [['star-yellow', 'Yellow Star'], ['stars', 'Star Pair']] },
  { name: 'Cricket Keychains', variantLabel: 'Jersey', description: 'Handmade crochet cricket jersey keychains with a bat and ball — Rohit 45, Virat 18 and Dhoni 7.',
    items: [['jersey-rohit', 'Rohit 45'], ['jersey-virat', 'Virat 18'], ['jersey-dhoni', 'Dhoni 7']] },
  { name: 'Puff Flower Keychains', variantLabel: 'Colour', description: 'Handmade crochet puff flower keychains in pink and purple.',
    items: [['flower-pink', 'Pink'], ['flower-purple', 'Purple']] },
  { name: 'Heart Keychains', variantLabel: 'Colour', description: 'Handmade crochet heart keychains in pink and red.',
    items: [['heart-pink', 'Pink'], ['heart-red', 'Red']] },
].map((g) => ({ ...g, variants: g.items.map(([k, label]) => ({ label, fit: 'contain', image: keychainImg(k) })).filter((v) => v.image) }))
const groupedKeychainKeys = keychainGroups.flatMap((g) => g.items.map(([k]) => k))
const keychainFiles = keychainAll.filter((k) => !groupedKeychainKeys.includes(k.key))
// Subsections inside Keychains
export const keychainSubcategories = ['All', 'Turtle Keychains', 'Solar Keychains', 'Flower Keychains']
export const subcategoriesByCategory = { Dolls: dollSubcategories, Keychains: keychainSubcategories }
const keychainFirstPage = ['Earth Keychains', 'Fruit Turtle Keychains', 'Cricket Keychains', 'Astronaut Keychain', 'Unicorn Keychain', 'Rainbow Turtle Keychain']
const keychainSolarNames = ['Earth Keychains', 'Astronaut Keychain', 'Yellow and Blue Star Pair', 'Sunshine Keychain', 'Smiley Sun Keychain', 'Star & Moon Keychains', 'Sleepy Cloud Keychain']
const keychainFlowerNames = ['Puff Flower Keychains', 'Sunflower Keychain', 'Sunflower Kid Keychain', 'Daisy Keychain', 'Tulip Pair Keychain', 'Tulip Keychain', 'Lily of the Valley Keychain']
const keychainSubOf = (name) =>
  /turtle/i.test(name) && name !== 'Strawberry Blossom Keychain' ? 'Turtle Keychains'
  : keychainSolarNames.includes(name) ? 'Solar Keychains'
  : keychainFlowerNames.includes(name) ? 'Flower Keychains'
  : undefined
const arrangeKeychains = (list) => {
  const tagged = list.map((p) => ({ ...p, subcategory: keychainSubOf(p.name) }))
  const first = keychainFirstPage.map((n) => tagged.find((p) => p.name === n)).filter(Boolean)
  return [...first, ...tagged.filter((p) => !keychainFirstPage.includes(p.name))]
}
// Only the new magnet-*.png photos are shown (old .jpg magnets are hidden)
const keychainImages = keychainFiles.map((k) => k.image)
const magnetNames = {
  'magnet-sunflower.': 'Sunflower Fridge Magnet',
  'magnet-daisy.': 'Daisy Fridge Magnet',
  'magnet-heart-lollipop': 'Heart Fridge Magnet',
  'magnet-sunflower-2': 'Classic Sunflower Fridge Magnet',
  'magnet-goddess': 'Murugar Fridge Magnet',
  'magnet-daisy-sunflower-pair': 'Daisy & Sunflower Magnet Set',
  'magnet-bee-pair': 'Bee Fridge Magnets',
}
const magnetFiles = Object.entries(
  import.meta.glob('../assets/Magnets/magnet-*.png', { eager: true, import: 'default' })
).filter(([path]) => !path.includes('magnet-sunflower.png')) // Sunflower Fridge Magnet removed
  .map(([path, image]) => {
  const hit = Object.entries(magnetNames).find(([k]) => path.includes(k))
  return { image, name: hit ? hit[1] : undefined }
})
const magnetImages = magnetFiles.map((m) => m.image)
const sweaterImages = Object.values(
  import.meta.glob('../assets/Sweater/*.{jpg,png}', { eager: true, import: 'default' })
)

const airpodImg = (key) => Object.entries(
  import.meta.glob('../assets/Airpod Cases/*.png', { eager: true, import: 'default' })
).find(([path]) => path.includes(key))?.[1]
const earthAirpodVariants = [['earth-open', 'Open'], ['earth-closed', 'Closed']]
  .map(([k, label]) => ({ label, image: airpodImg(k) }))
const appliqueNames = { starfish: 'Starfish Applique', turtle: 'Turtle Applique', 'blue-fish': 'Blue Fish Applique' }
const appliqueFiles = Object.entries(
  import.meta.glob('../assets/Appliques/*.png', { eager: true, import: 'default' })
).map(([path, image]) => {
  const hit = Object.entries(appliqueNames).find(([k]) => path.includes(`applique-${k}`))
  return { image, name: hit ? hit[1] : undefined }
})
const glassNames = {
  'orange': 'Orange Slice Glass Holder', 'rainbow-sling': 'Rainbow Sling Glass Holder',
  'sunflower-sling': 'Sunflower Sling Glass Holder', 'red-blue': 'Red & Blue Glass Holder',
  'strawberry': 'Strawberry Glass Holder', 'blue-white': 'Blue & White Glass Holder',
  'rainbow-loop': 'Rainbow Glass Holder', 'evil-eye': 'Evil Eye Glass Holder',
  'owl-cream': 'Cream Owl Glass Holder', 'kiwi': 'Kiwi Glass Holder',
  'owl-pink': 'Pink Owl Glass Holder', 'daisy-sling': 'Daisy Sling Glass Holder',
}
const glassFiles = Object.entries(
  import.meta.glob('../assets/Glass Holders/*.png', { eager: true, import: 'default' })
).filter(([path]) => !path.endsWith('glass-rainbow-sling.png') && !path.includes('glass-owl-')) // Rainbow Sling Glass Holder removed
  .map(([path, image]) => {
  const hit = Object.entries(glassNames).find(([k]) => path.endsWith(`glass-${k}.png`))
  return { image, name: hit ? hit[1] : undefined }
})
const owlGlassVariants = [['owl-cream', 'Cream'], ['owl-pink', 'Pink']].map(([k, label]) => ({  label, fit: 'contain',  image: Object.entries(import.meta.glob('../assets/Glass Holders/glass-owl-*.png', { eager: true, import: 'default' })).find(([p]) => p.includes('glass-' + k))?.[1],}))
const carNames = { 'car-spiderman': 'Spiderman Car Hanging', 'car-sunflower-pot': 'Sunflower Pot Car Hanging' }
const carFiles = Object.entries(
  import.meta.glob('../assets/Car Hangings/*.png', { eager: true, import: 'default' })
).map(([path, image]) => {
  const hit = Object.entries(carNames).find(([k]) => path.endsWith(`${k}.png`))
  return { image, name: hit ? hit[1] : undefined }
})
const coasterNames = { 'egg-pair': 'Fried Egg Coasters', 'egg-toast': 'Egg & Toast Coaster Set', lotus: 'Pink Lotus Coaster' }
const coasterFiles = Object.entries(
  import.meta.glob('../assets/Coasters/*.png', { eager: true, import: 'default' })
).map(([path, image]) => {
  const hit = Object.entries(coasterNames).find(([k]) => path.endsWith(`coaster-${k}.png`))
  return { image, name: hit ? hit[1] : undefined }
})
const curtainNames = { 'daisy': 'Daisy Curtain Hanging', 'sunflower-tie': 'Sunflower Tie-Back Curtain Hanging', 'sunflower': 'Sunflower Curtain Hanging' }
const curtainFiles = Object.entries(
  import.meta.glob('../assets/Curtain Hangings/*.png', { eager: true, import: 'default' })
).map(([path, image]) => {
  const hit = Object.entries(curtainNames).find(([k]) => path.endsWith(`curtain-${k}.png`))
  return { image, name: hit ? hit[1] : undefined }
})
const godAll = Object.entries(
  import.meta.glob('../assets/God Dolls/*.png', { eager: true, import: 'default' })
)
const godImg = (k) => godAll.find(([p]) => p.endsWith(`god-${k}.png`))?.[1]
const godNames = {

  'hanuman': 'Hanuman Doll', 'shiva': 'Baby Shiva Doll', 'krishna': 'Baby Krishna Doll',
}
const godSingles = Object.entries(godNames).map(([k, name]) => ({ name, image: godImg(k) })).filter((g) => g.image)
const murugarVariants = [['green-murugar', 'Green'], ['red-murugar-front', 'Red (Front)'], ['red-murugar-back', 'Red (Back)'], ['murugar-pair', 'Pair']].map(([k, label]) => ({ label, fit: 'contain', image: godImg(k) }))
const pouchNames = {
  'mickey': 'Mickey Pouch', 'tulip-drawstring': 'Tulip Drawstring Pouch', 'pooh': 'Pooh Pouch',
  'panda': 'Panda Pouch', 'cat': 'Black Cat Pouch', 'polar-bear': 'Polar Bear Pouch',
  'magnetic-flap': 'Magnetic Flap Pouch', 'striped-panda': 'Striped Panda Pouch',
  'sunflower-drawstring': 'Sunflower Drawstring Pouch', 'toast': 'Toast Pouch', 'teddy': 'Teddy Bear Pouch',
}
const pouchFiles = Object.entries(
  import.meta.glob('../assets/Pouches/*.png', { eager: true, import: 'default' })
).filter(([path]) => !path.endsWith('pouch-toast.png') && !path.endsWith('pouch-magnetic-flap.png')) // grouped into Bread Pouch set
  .map(([path, image]) => {
  const hit = Object.entries(pouchNames).find(([k]) => path.endsWith(`pouch-${k}.png`))
  return { image, name: hit ? hit[1] : undefined }
})
const breadPouchVariants = [['toast', 'Front'], ['magnetic-flap', 'Back']].map(([k, label]) => ({ label, fit: 'contain', image: Object.entries(import.meta.glob('../assets/Pouches/*.png', { eager: true, import: 'default' })).find(([p]) => p.endsWith('pouch-' + k + '.png'))?.[1] }))
const bandNames = { 'cherry-bow': 'Cherry Bow Rubber Band' }
const bandFiles = Object.entries(
  import.meta.glob('../assets/Rubber Bands/*.png', { eager: true, import: 'default' })
).map(([path, image]) => {
  const hit = Object.entries(bandNames).find(([k]) => path.endsWith(`band-${k}.png`))
  return { image, name: hit ? hit[1] : undefined }
})
const heartNames = {
  'pink-bubble': 'Pink Heart Plushie', 'cream-popcorn': 'Cream Popcorn Heart Plushie',
  'polka-bow': 'Magenta Heart Plushie', 'pastel-pink': 'Pastel Pink Heart Plushie',
  'white-pair': 'White Heart Plushie Pair',
}
const heartFiles = Object.entries(
  import.meta.glob('../assets/Heart Plushies/*.png', { eager: true, import: 'default' })
).map(([path, image]) => {
  const hit = Object.entries(heartNames).find(([k]) => path.endsWith(`heart-${k}.png`))
  return { image, name: hit ? hit[1] : undefined }
})
const charmNames = { 'sunflower': 'Sunflower Bag Charm', 'cherry-blue-pink': 'Blue & Pink Cherry Bag Charm', 'cherry-red': 'Red Cherry Bag Charm' }
const charmFiles = Object.entries(
  import.meta.glob('../assets/Bag Charms/*.png', { eager: true, import: 'default' })
).map(([path, image]) => {
  const hit = Object.entries(charmNames).find(([k]) => path.endsWith(`charm-${k}.png`))
  return { image, name: hit ? hit[1] : undefined }
})
const babyNames = { 'red-dress': 'Red Baby Frock', 'sneaker-single': 'Black Baby Sneaker', 'sneaker-pair': 'Black Baby Sneakers Pair' }
const babyFiles = Object.entries(
  import.meta.glob('../assets/Baby Essentials/*.png', { eager: true, import: 'default' })
).map(([path, image]) => {
  const hit = Object.entries(babyNames).find(([k]) => path.endsWith(`baby-${k}.png`))
  return { image, name: hit ? hit[1] : undefined }
})
// Expand an image array into individual product entries
let _id = 1
function expand(category, images, price, description, bgColor, accentColor) {
  return images.map((image) => ({
    id: _id++,
    name: category,
    category,
    price,
    description,
    bgColor,
    accentColor,
    image,
  }))
}

export const products = [
  ...expand('Bags',               bagImages.map((b) => b.image),     800,  'Handcrafted crochet bag. Sturdy, stylish, and made with love.',                       '#FFE8E8', '#FF6B6B')
    .map((p, i) => ({ ...p, name: bagImages[i].name ?? p.name })),
  {
    id: _id++,
    name: 'Sling Bag',
    category: 'Bags',
    price: 800,
    description: 'Chunky ribbed crochet sling bag with a flap and long strap, available in brown and grey.',
    bgColor: '#FFE8E8',
    accentColor: '#FF6B6B',
    image: slingVariants[0]?.image,
    variants: slingVariants,
  },
  ...expand('Bangles',           bangleImages,    300,  'Handmade crochet bangles — colourful, comfy, and perfect for stacking.',                '#FFE8F4', '#FF6BA8')
    .map((p, i) => ({ ...p, name: bangleSingles[i].name })),
  {
    id: _id++,
    name: 'Plain Bangle Set',
    category: 'Bangles',
    price: 300,
    description: 'Plain crochet bangles in blue, pink and red — sold as a set.',
    bgColor: '#FFE8F4',
    accentColor: '#FF6BA8',
    image: plainBangleVariants[0].image,
    variants: plainBangleVariants,
  },
  {
    id: _id++,
    name: 'Multicolour Bangle Set',
    category: 'Bangles',
    price: 300,
    description: 'Two-tone crochet bangles in lavender & green, pink & green and red & green — sold as a set.',
    bgColor: '#FFE8F4',
    accentColor: '#FF6BA8',
    image: multiBangleVariants[0].image,
    variants: multiBangleVariants,
  },
  ...expand('Chains',             chainImages,     350,  'Delicate handmade crochet chain — a unique accessory to dress up any outfit.',          '#FFF8DC', '#FFD93D')
    .map((p, i) => chainFiles[i].price ? { ...p, name: chainFiles[i].name ?? p.name, price: chainFiles[i].price, showPrice: true } : { ...p, name: chainFiles[i].name ?? p.name }),
  ...expand('Clips',             clipImages,      200,  'Adorable crochet hair clip to add a handmade charm to any hairstyle.',                '#F5E8FF', '#C77DFF')
    .map((p, i) => ({ ...p, name: clipFiles[i].name ?? p.name })),
  {
    id: _id++,
    name: 'Daisy Claw Clips',
    category: 'Clips',
    price: 250,
    description: 'Handmade crochet daisy claw clips, available in pink, lavender, baby pink and blue.',
    bgColor: '#F5E8FF',
    accentColor: '#C77DFF',
    image: clawVariants[0]?.image,
    variants: clawVariants,
  },
  ...expand('Crochet Beanie',     beanieImages,    500,  'Cosy handmade beanie in a range of colours. Warm, soft, and made with love.',          '#E8F4FF', '#4D96FF')
    .map((p, i) => ({ ...p, name: beanieFiles[i].name ?? p.name })),
  // Sets first (Marshall, Teletubbies, Minion), then Tom & Jerry Set, then the rest
  ...dollGroupProducts.map((g) => ({
    id: _id++,
    name: g.name,
    category: 'Dolls',
    price: 450,
    description: g.description,
    bgColor: '#FFF8DC',
    accentColor: '#FFD93D',
    image: g.variants[0].image,
    variants: g.variants,
    variantLabel: 'View',
    subcategory: g.sub,
  })),
  ...expand('Dolls',              dollImages,      450,  'Charming hand-crocheted doll. A perfect gift or keepsake.',                            '#FFF8DC', '#FFD93D')
    .map((p, i) => ({ ...p, name: dollFiles[i].name ?? p.name, subcategory: dollSubOf(dollFiles[i].key) })),
  ...expand('Earrings',           earringImages,   250,  'Lightweight crochet earrings — a unique handmade accessory for every outfit.',         '#FFE8E8', '#FF6B6B')
    .map((p, i) => ({ ...p, name: earringSingles[i].name ?? p.name })),
  {
    id: _id++,
    name: 'Heart Earrings',
    category: 'Earrings',
    price: 250,
    description: 'Sweet crochet heart earrings, available in blue, pink and red.',
    bgColor: '#FFE8E8',
    accentColor: '#FF6B6B',
    image: heartVariants[0]?.image,
    variants: heartVariants,
  },
  {
    id: _id++,
    name: 'Puffy Flower Earring',
    category: 'Earrings',
    price: 250,
    description: 'Puffy crochet flower earrings with a golden bead, available in violet and pink.',
    bgColor: '#FFE8E8',
    accentColor: '#FF6B6B',
    image: flowerVariants[0]?.image,
    variants: flowerVariants,
  },
  {
    id: _id++,
    name: 'Pearl Earring',
    category: 'Earrings',
    price: 250,
    description: 'Crochet flower studs with a pearl centre, available in cream and pink.',
    bgColor: '#FFE8E8',
    accentColor: '#FF6B6B',
    image: pearlVariants[0]?.image,
    variants: pearlVariants,
  },
  ...potCards.map((c) => ({
    id: _id++,
    name: c.name,
    category: 'Flower Pots',
    price: 700,
    description: c.description || 'Handmade crochet flower pot. Adds a cosy, handmade touch to your space.',
    bgColor: '#E8FFE8',
    accentColor: '#6BCB77',
    image: c.variants ? c.variants[0].image : c.image,
    imageFit: c.variants ? c.variants[0].fit : c.fit,
    ...(c.variants ? { variants: c.variants } : {}),
    ...(c.variantLabel ? { variantLabel: c.variantLabel } : {}),
  })),
  ...expand('Flowers & Bouquets', bouquetImages,   600,  'Everlasting crochet flower. Never wilts — a perfect gift that lasts forever.',         '#FFE8F4', '#FF6BA8')
    .map((p, i) => ({ ...p, name: bouquetFiles[i].name ?? p.name })),
  ...expand('Gajra',              gajraImages,     300,  'Traditional gajra recreated in crochet. Wear it all day without any wilting.',         '#FFF8DC', '#FFD93D'),
  ...arrangeKeychains([...expand('Keychains',          keychainImages,  200,  'Cute crochet keychain in various shapes and colours. A fun little accessory!',         '#F5E8FF', '#C77DFF')
    .map((p, i) => ({ ...p, name: keychainFiles[i].name ?? p.name, imageFit: 'contain' })),
  ...keychainGroups.map((g) => ({ id: _id++, name: g.name, category: 'Keychains', price: 200, description: g.description, bgColor: '#F5E8FF', accentColor: '#C77DFF', image: g.variants[0].image, imageFit: 'contain', variants: g.variants, variantLabel: g.variantLabel }))]),
  ...expand('Fridge Magnets',          magnetImages,    150,  'Tiny crochet fridge magnet. An adorable little décor piece.',                          '#E8F4FF', '#4D96FF')
    .map((p, i) => ({ ...p, name: magnetFiles[i].name ?? p.name })),
  {
    id: _id++,
    name: 'Earth Airpod Case',
    category: 'Airpod Cases',
    price: 400,
    description: 'Handmade crochet earth-pattern airpod case — see it open and closed.',
    bgColor: '#E8F4FF',
    accentColor: '#4D96FF',
    image: earthAirpodVariants[0].image,
    variants: earthAirpodVariants,
    variantLabel: 'View',
  },
  ...expand('Appliques', appliqueFiles.map((a) => a.image), 100, 'Handmade crochet applique — sew or stick it on to add a cute touch.', '#FFF8DC', '#FFD93D')
    .map((p, i) => ({ ...p, name: appliqueFiles[i].name ?? p.name })),
  ...expand('Glass Holders', glassFiles.map((g) => g.image), 350, 'Handmade crochet glass holder — keeps your spectacles safe in style.', '#E8F4FF', '#4D96FF')
    .map((p, i) => ({ ...p, name: glassFiles[i].name ?? p.name })),
  { id: _id++, name: 'Owl Glass Holder', category: 'Glass Holders', price: 350, description: 'Handmade crochet owl glass holder, available in cream and pink.', bgColor: '#E8F4FF', accentColor: '#4D96FF', image: owlGlassVariants[0].image, imageFit: 'contain', variants: owlGlassVariants },
  ...expand('Car Hangings', carFiles.map((c) => c.image), 300, 'Handmade crochet car hanging — a cute charm for your rear-view mirror.', '#FFE8E8', '#FF6B6B')
    .map((p, i) => ({ ...p, name: carFiles[i].name ?? p.name })),
  ...expand('Coasters', coasterFiles.map((c) => c.image), 250, 'Handmade crochet coaster — a cute, cosy touch for your table.', '#FFF8DC', '#FFD93D')
    .map((p, i) => ({ ...p, name: coasterFiles[i].name ?? p.name })),
  ...expand('Curtain Hangings', curtainFiles.map((c) => c.image), 300, 'Handmade crochet curtain hanging — a cheerful tie-back for your curtains.', '#E8FFE8', '#6BCB77')
    .map((p, i) => ({ ...p, name: curtainFiles[i].name ?? p.name })),
  { id: _id++, name: 'Murugar Set', category: 'God Dolls', price: 600, description: 'Handmade crochet Murugar set.', bgColor: '#FFF8DC', accentColor: '#FFD93D', image: murugarVariants[0].image, imageFit: 'contain', variants: murugarVariants, variantLabel: 'View' },
  ...godSingles.map((g) => ({ id: _id++, name: g.name, category: 'God Dolls', price: 600, description: 'Handmade crochet god doll — a lovely keepsake for your home.', bgColor: '#FFF8DC', accentColor: '#FFD93D', image: g.image, imageFit: 'contain' })),
  ...expand('Pouches', pouchFiles.map((p) => p.image), 250, 'Handmade crochet pouch — a cute little carry-all for your essentials.', '#F5E8FF', '#C77DFF')
    .map((p, i) => ({ ...p, name: pouchFiles[i].name ?? p.name, imageFit: 'contain' })),
  { id: _id++, name: 'Bread Pouch', category: 'Pouches', price: 250, description: 'Handmade crochet bread pouch — see the front and back.', bgColor: '#F5E8FF', accentColor: '#C77DFF', image: breadPouchVariants[0].image, imageFit: 'contain', variants: breadPouchVariants, variantLabel: 'View' },
  ...expand('Rubber Bands', bandFiles.map((b) => b.image), 150, 'Handmade crochet hair rubber band — a sweet accessory for any hairstyle.', '#FFE8E8', '#FF6B6B')
    .map((p, i) => ({ ...p, name: bandFiles[i].name ?? p.name, imageFit: 'contain' })),
  ...expand('Heart Plushies', heartFiles.map((h) => h.image), 500, 'Soft handmade crochet heart plushie — a cuddly gift full of love.', '#FFE8F4', '#FF6BA8')
    .map((p, i) => ({ ...p, name: heartFiles[i].name ?? p.name, imageFit: 'contain' })),
  ...expand('Bag Charms', charmFiles.map((c) => c.image), 150, 'Handmade crochet bag charm — clip it on to add a cute touch to any bag.', '#FFF8DC', '#FFD93D')
    .map((p, i) => ({ ...p, name: charmFiles[i].name ?? p.name, imageFit: 'contain' })),
  ...expand('Baby Essentials', babyFiles.map((b) => b.image), 400, 'Soft handmade crochet baby wear — made with love for little ones.', '#FFE8F4', '#FF6BA8')
    .map((p, i) => ({ ...p, name: babyFiles[i].name ?? p.name, imageFit: 'contain' })),
  ...expand('Sweater',            sweaterImages,  1200,  'Handmade crochet sweater crafted with premium yarn. Warm, stylish, and totally unique.','#E8FFE8', '#6BCB77'),
  ...expand('Keepsakes', Object.values(import.meta.glob('../assets/Keepsakes/*.png', { eager: true, import: 'default' })), 500, 'Handmade crochet coffee cup keepsake, 6.5 inches tall, with a note that reads "Words cannot espresso how much you mean to me".', '#FFF8DC', '#FFD93D')
    .map((p) => ({ ...p, showPrice: true, imageFit: 'contain', ...(p.image.includes('keepsake-coffee-cup')
      ? { name: 'Coffee Cup Keepsake', price: 549, description: 'Handmade crochet coffee cup keepsake, about 6 inches tall.' }
      : { name: 'Espresso Keepsake', price: 599 }) })),
]

// Garlands
products.push({
  id: _id++, name: 'Mallipoo Garland', category: 'Garlands', price: 1299, showPrice: true,
  description: 'Handmade crochet mallipoo (jasmine) garland with pink flowers and a lotus end, 12 inches on each side.',
  bgColor: '#FFE8F4', accentColor: '#FF6BA8', imageFit: 'contain',
  image: Object.values(import.meta.glob('../assets/Garlands/garland-mallipoo.png', { eager: true, import: 'default' }))[0],
})

// Bracelets (price stays hidden until one is given)
products.push({
  id: _id++, name: 'Spider-Man Bracelets', category: 'Bracelets', price: 199,
  description: 'Handmade crochet Spider-Man inspired bracelets in black and red.',
  bgColor: '#FFE8E8', accentColor: '#FF6B6B', imageFit: 'contain',
  image: Object.values(import.meta.glob('../assets/Bracelets/bracelet-spiderman.png', { eager: true, import: 'default' }))[0],
})

// 'All' first, then every section in alphabetical order
export const categories = [
  'All',
  ...[
    'Airpod Cases', 'Appliques', 'Baby Essentials', 'Bag Charms', 'Bags', 'Bangles', 'Bracelets', 'Car Hangings', 'Chains',
    'Clips', 'Coasters', 'Crochet Beanie', 'Curtain Hangings', 'Dolls', 'Earrings', 'Flower Pots',
    'Flowers & Bouquets', 'Fridge Magnets', 'Gajra', 'Garlands', 'Glass Holders', 'God Dolls', 'Heart Plushies', 'Keepsakes',
    'Keychains', 'Pouches', 'Rubber Bands', 'Sweater',
  ].sort((a, b) => a.localeCompare(b)),
]

// Keychain prices (₹) shown on the site, by product name
const keychainPrices = {
  'Harry Potter Keychain': 299,
  'Car Keychain': 249,
  'Earth Keychains': 199, 'Fruit Turtle Keychains': 249, 'Cricket Keychains': 249, 'Astronaut Keychain': 249,
  'Unicorn Keychain': 249, 'Rainbow Turtle Keychain': 249, 'BTS Army Keychain': 229, 'Red Striped Ball Keychain': 179,
  'Tulip Keychain': 179, 'Grumpy Bunny Keychain': 249, 'Bunny Face Keychain': 179, 'Bunny Keychain': 229,
  'Cherry Keychain': 149, 'Sleepy Cloud Keychain': 179, 'Daisy Keychain': 149, 'Doctor Coat Keychain': 249,
  'Puppy Keychain': 249, 'Evil Eye Tassel Keychain': 199, 'Evil Eye Keychain': 149, 'Ghost Keychain': 179,
  'Red Heart Keychains': 149, 'Kirby Keychain': 249, 'Lily of the Valley Keychain': 199, 'Minion Trio Keychains': 599,
  'No-Face Keychain': 249, 'Rainbow Arch Keychain': 199, 'Rainbow Keychains Set': 349, 'Rainbow Keychain': 179,
  'Football Keychain': 199, 'Star & Moon Keychains': 299, 'Strawberry Blossom Keychain': 199, 'Strawberry Keychain': 179,
  'Sunshine Keychain': 179, 'Smiley Sun Keychain': 199, 'Sunflower Keychain': 199, 'Sunflower Kid Keychain': 249,
  'Tulip Pair Keychain': 299, 'Flower Turtle Keychain': 249, 'Love Turtle Keychain': 249, 'Cherry Pudding Turtle Keychain': 249,
  'Starfish Turtle Keychain': 249, 'Watermelon Keychains': 179, 'Octopus Keychains': 199, 'Whale Keychains': 229,
  'Turtle Keychains': 229, 'Yellow and Blue Star Pair': 249, 'Puff Flower Keychains': 179, 'Heart Keychains': 149,
}
const keychainPriceNotes = { 'Minion Trio Keychains': 'set of 3', 'Star & Moon Keychains': 'pair' }
products
  .filter((p) => p.category === 'Keychains' && keychainPrices[p.name])
  .forEach((p) => {
    p.price = keychainPrices[p.name]
    p.priceNote = keychainPriceNotes[p.name]
    p.showPrice = true
  })

// Flower pot prices (₹) shown on the site, by product name
const potPrices = {
  'Purple Lily Pot': 1199,
  'Tulip Pot Set': 399, 'Daisy Pot Set': 349, 'Puffy Flower Pot Set': 399, 'Smiley Sunflower & Daisy Pot': 399,
  'Sunflower Brown Pot': 399, 'Red Rose Pot': 349, 'Cactus Pot': 299, 'Twin Heart Flower Pot': 750,
  'Sunflower Terracotta Pot': 399, 'Egg Friends Pot': 1250, 'Red Heart Plant Pot': 399, 'Sunflower Grey Pot': 399,
  'Pale Sunflower Grey Pot': 399, 'Sunflower Keychain Pots': 299, 'Hanging Sunflower Pot': 950, 'Lily Pot Set': 449,
  'Red Heart Pot with Blue Ribbon': 1250, 'Blue Heart Pot': 399, 'Rose Keychain Pots': 120, 'Mixed Flower Bouquet Pot': 1250,
  'Pastel Daisy Bouquet Pot': 1250, 'Mini Daisy Pot Set': 499, 'Triple Tulip Pot': 499, 'White & Purple Tulip Pot': 449,
  'Tulip Bouquet Pot with Hearts': 699, 'Pink Petal Tulip Pot': 449, 'Radish Pot with Blue Tulip': 399, 'Lotus Pot Set': 650,
  'Rose Pot': 349, 'Puffy Flower Pot Row': 399,
}
products
  .filter((p) => p.category === 'Flower Pots' && potPrices[p.name])
  .forEach((p) => {
    p.price = potPrices[p.name]
    p.showPrice = true
  })

// Flower bouquet prices (₹) shown on the site, by product name
const bouquetPrices = {
  'Piggy Tulip & Puffy Flower Bouquet': 1650,
  'Blue Teddy Heart Bouquet': 1350, 'Bee & Penguin Flower Bouquet': 1250, 'Sunflower Lily Heart Bouquet': 1250,
  'White Tulip Bouquet': 1350, 'Daisy Rose Tulip Blue Bouquet': 999, 'Pink Lotus Bouquet': 1099,
  'Sunflower Rose Duo Hand Bouquet': 999, 'Red Rose Duo Bouquet': 499, 'Sunflower Rose Royal Blue Bouquet': 999,
  'Rose Tulip Daisy Bouquet': 999, 'Rainbow Tulip Rose Bouquet': 1350, 'Purple Tulip & Daisy Bouquet': 1950,
  'White Lily Bouquet': 799, 'Sunflower & Roses Cream Bouquet': 999, 'Five Red Roses Bouquet': 1250,
  'Red Roses Black Wrap Bouquet': 850, 'Heart Petal Flower Bouquet': 799, 'Lilac & White Lily Bouquet': 899,
  'Tulip Mix Burlap Bouquet': 2499, 'Black & White Rose Bouquet': 1299, 'Lilac Tulip & Rose Bouquet': 899,
  'Five Sunflowers Bouquet': 1250, 'Blue Bloom Bouquet': 799, 'Sunflower Lilac Tulip Bouquet': 1250,
  'Red Rosebud Bouquet': 1750, 'Daisy Tulip Rose Pink Bouquet': 999, 'Sunflower Purple Wrap Bouquet': 1750,
  'Sunflower & Daisy Bouquet': 1650, 'Black & White Glow Bouquet': 1450, 'Mini Tulip & Sunflower Bouquet': 499,
  'Twin Red Hearts Bouquet': 599, 'Sunflower Rose Lilac Ribbon Bouquet': 899, 'Sunflower Pink Wrap Bouquet': 1199,
  'Mauve Tulip Duo Bouquet': 499, 'Piggy Sunflower Bouquet': 799, 'Red Hearts Bouquet': 2250,
  'Black & White Heart Bouquet': 699, 'Lily Garden Bouquet': 1499, 'Colourful Daisy Trio Bouquet': 750,
  'Blue Lily Bouquet': 1950, 'White Daisy Burlap Bouquet': 699, 'Sunflower & Pink Rose Bouquet': 899,
  'Single White Tulip': 199, 'Orange Rose Duo Bouquet': 499, 'Purple Rose Duo Bouquet': 499,
  'Nine Daisies Bouquet': 1250, 'Pink & Lilac Tulip Bouquet': 1250, 'White & Lilac Tulip Bouquet': 1199,
  'Blue & White Hearts Bouquet': 699, 'Sunflower Duo Bouquet': 599, 'Sunflower in Glass Vase': 599,
  'White Plumeria Bouquet': 699, 'Grand Mixed Flower Bouquet': 3950, 'Sunflower Rose Daisy Bouquet': 3099,
  'Pink Rose & Sunflower Bouquet': 799, 'Red Rose & White Tulip Bouquet': 899, 'Pink Rose Bouquet': 1199,
  'Purple Tulip & Sunflower Bouquet': 899,
}
products
  .filter((p) => p.category === 'Flowers & Bouquets' && bouquetPrices[p.name])
  .forEach((p) => {
    p.price = bouquetPrices[p.name]
    p.showPrice = true
  })

// Airpod case price (₹) shown on the site
products
  .filter((p) => p.category === 'Airpod Cases')
  .forEach((p) => {
    p.price = 399
    p.showPrice = true
  })

// Applique price (₹) shown on the site
products
  .filter((p) => p.category === 'Appliques')
  .forEach((p) => {
    p.price = 129
    p.showPrice = true
  })

// Baby essentials prices (₹) shown on the site, by product name
const babyPrices = { 'Red Baby Frock': 1499, 'Black Baby Sneakers Pair': 750, 'Black Baby Sneaker': 325 }
products
  .filter((p) => p.category === 'Baby Essentials' && babyPrices[p.name])
  .forEach((p) => {
    p.price = babyPrices[p.name]
    p.showPrice = true
  })

// Bag charm prices (₹) shown on the site, by product name
const charmPrices = { 'Sunflower Bag Charm': 199, 'Blue & Pink Cherry Bag Charm': 179, 'Red Cherry Bag Charm': 179 }
products
  .filter((p) => p.category === 'Bag Charms' && charmPrices[p.name])
  .forEach((p) => {
    p.price = charmPrices[p.name]
    p.showPrice = true
  })

// Bag prices (₹) shown on the site, by product name
const bagPrices = { 'Brown Motif Bucket Bag': 1350, 'Daisy Sling Bag': 1099, 'Sunflower Sling Bag': 1099, 'Sling Bag': 750 }
products
  .filter((p) => p.category === 'Bags' && bagPrices[p.name])
  .forEach((p) => {
    p.price = bagPrices[p.name]
    p.showPrice = true
  })

// Bangle prices (₹) shown on the site, by product name
const banglePrices = { 'Daisy Bangle': 499, 'Sunflower Bangle': 499, 'Multicolour Bangle Set': 499, 'Plain Bangle Set': 275 }
products
  .filter((p) => p.category === 'Bangles' && banglePrices[p.name])
  .forEach((p) => {
    p.price = banglePrices[p.name]
    p.showPrice = true
  })

// Car hanging prices (₹) shown on the site, by product name
const carPrices = { 'Spiderman Car Hanging': 349, 'Sunflower Pot Car Hanging': 750 }
products
  .filter((p) => p.category === 'Car Hangings' && carPrices[p.name])
  .forEach((p) => {
    p.price = carPrices[p.name]
    p.showPrice = true
  })

// Clip prices (₹) shown on the site, by product name
const clipPrices = {
  'Daisy Snap Clips': 199, 'Froggy Snap Clips': 249, 'Kitty Snap Clips': 229, 'Panda Snap Clips': 219,
  'Rose Snap Clips': 279, 'Daisy Claw Clips': 199,
}
products
  .filter((p) => p.category === 'Clips' && clipPrices[p.name])
  .forEach((p) => {
    p.price = clipPrices[p.name]
    p.showPrice = true
  })

// Coaster prices (₹) shown on the site, by product name
const coasterPrices = { 'Fried Egg Coasters': 220, 'Egg & Toast Coaster Set': 329, 'Pink Lotus Coaster': 299 }
products
  .filter((p) => p.category === 'Coasters' && coasterPrices[p.name])
  .forEach((p) => {
    p.price = coasterPrices[p.name]
    p.showPrice = true
  })

// Beanie prices (₹) shown on the site, by product name
const beaniePrices = {
  'Sky Blue Pom Beanie': 499, 'Cream Ribbed Pom Beanie': 499, 'Grey Braided Pom Beanie': 799,
  'Lilac Ribbed Pom Beanie': 799, 'Rust Chenille Pom Beanie': 799,
}
products
  .filter((p) => p.category === 'Crochet Beanie' && beaniePrices[p.name])
  .forEach((p) => {
    p.price = beaniePrices[p.name]
    p.showPrice = true
  })

// Curtain hanging prices (₹) shown on the site, by product name
const curtainPrices = { 'Daisy Curtain Hanging': 499, 'Sunflower Tie-Back Curtain Hanging': 299, 'Sunflower Curtain Hanging': 699 }
products
  .filter((p) => p.category === 'Curtain Hangings' && curtainPrices[p.name])
  .forEach((p) => {
    p.price = curtainPrices[p.name]
    p.showPrice = true
  })

// Doll prices (₹) shown on the site, by product name
const dollPrices = {
  'Marshall Fire Pup Set': 599, 'Teletubbies Set': 1999, 'Minion Pair Set': 999, 'Harry Potter Set': 999,
  'Deadpool Set': 399, 'Blue Pikachu Set': 899, 'Itachi Set': 1199, 'Tom & Jerry Set': 1299, 'Parrot': 699,
  'Penguin with Heart': 399, 'Pucca Doll': 699, 'Tom': 699, 'Batman Doll': 999, 'Bunny Girl Doll': 899,
  'Teddy Bear': 599, 'Hug Doll': 599, 'Kung Fu Panda': 1299, 'Squirrel': 799, 'Mario': 1499,
  'Pooh & Hello Kitty Pair': 999, 'Chibi Batman': 799, 'Shinchan Doll': 1199, 'Winnie the Pooh': 599,
  'Hello Kitty': 499, 'Dora Doll': 1199, 'Blue Teddy Bear': 699, 'Captain America': 999, 'Jerry': 499,
  'Love Teddy Bear': 499, 'Blue Penguin': 399, 'Flying Ace Snoopy': 999, 'Chhota Bheem': 1299,
  'Horse in Basket': 1199, 'LEEBit Doll': 899, 'Luffy Doll': 1299, 'Heart Teddy': 399, 'Zoro Doll': 449,
  'Pilot Doll': 999, 'Sadness Doll': 799, 'Human Keepsake': 1599, 'Gojo Satoru Doll': 1599,
  'Tall Tom Doll': 1199, 'Joy Doll': 899, 'Noddy': 999, 'Purple Penguin': 399, 'Puppy Plush': 1299,
  'Choro Doll': 999, 'Squirrel with Acorn': 899, 'Mini Minion': 349, 'Doraemon Straw Hat Doll': 1299,
  'Doraemon Yellow Hat Doll': 1299,
}
products
  .filter((p) => p.category === 'Dolls' && dollPrices[p.name])
  .forEach((p) => {
    p.price = dollPrices[p.name]
    p.showPrice = true
  })

// Earring prices (₹) shown on the site, by product name
const earringPrices = {
  'Butterfly Earrings': 179, 'Cherry Earrings': 149, 'Daisy Earrings': 149, 'Granny Square Earrings': 199,
  'Jhumka Earrings': 299, 'Mandala Earrings': 199, 'Red Poppy Earrings': 179, 'Puffy Flower Stud': 129,
  'Red Rose Earrings': 179, 'Rose Earring': 179, 'Strawberry Earrings': 149, 'Sunflower Earrings': 179,
  'Heart Earrings': 149, 'Puffy Flower Earring': 149, 'Pearl Earring': 199,
}
products
  .filter((p) => p.category === 'Earrings' && earringPrices[p.name])
  .forEach((p) => {
    p.price = earringPrices[p.name]
    p.showPrice = true
  })

// Fridge magnet prices (₹) shown on the site, by product name
const magnetPrices = {
  'Bee Fridge Magnets': 249, 'Daisy & Sunflower Magnet Set': 299, 'Daisy Fridge Magnet': 149,
  'Murugar Fridge Magnet': 349, 'Heart Fridge Magnet': 129, 'Classic Sunflower Fridge Magnet': 179,
}
products
  .filter((p) => p.category === 'Fridge Magnets' && magnetPrices[p.name])
  .forEach((p) => {
    p.price = magnetPrices[p.name]
    p.showPrice = true
  })

// God doll prices (₹) shown on the site, by product name
const godPrices = { 'Murugar Set': 1699, 'Hanuman Doll': 1099, 'Baby Shiva Doll': 1199, 'Baby Krishna Doll': 599 }
products
  .filter((p) => p.category === 'God Dolls' && godPrices[p.name])
  .forEach((p) => {
    p.price = godPrices[p.name]
    p.showPrice = true
  })

// Gajra price and description: all are 16 inches; the red & white one is dual colour
products
  .filter((p) => p.category === 'Gajra')
  .forEach((p) => {
    const dualColour = p.image.includes('20250721_112224')
    p.price = 399
    p.showPrice = true
    p.description = dualColour
      ? 'Handmade crochet dual colour gajra in red and white, 16 inches long.'
      : 'Handmade crochet gajra, 16 inches long.'
  })

// Glass holder prices (₹) shown on the site, by product name
const glassPrices = {
  'Blue & White Glass Holder': 399, 'Daisy Sling Glass Holder': 499, 'Evil Eye Glass Holder': 399,
  'Kiwi Glass Holder': 399, 'Orange Slice Glass Holder': 399, 'Rainbow Glass Holder': 399,
  'Red & Blue Glass Holder': 399, 'Strawberry Glass Holder': 399, 'Sunflower Sling Glass Holder': 499,
  'Owl Glass Holder': 599,
}
products
  .filter((p) => p.category === 'Glass Holders' && glassPrices[p.name])
  .forEach((p) => {
    p.price = glassPrices[p.name]
    p.showPrice = true
  })

// God doll descriptions with their heights
const godDescriptions = {
  'Murugar Set': 'Handmade crochet Murugar set, about 10 inches tall.',
  'Hanuman Doll': 'Handmade crochet Hanuman doll, about 6 inches tall — a lovely keepsake for your home.',
  'Baby Shiva Doll': 'Handmade crochet Baby Shiva doll, about 7 inches tall — a lovely keepsake for your home.',
  'Baby Krishna Doll': 'Handmade crochet Baby Krishna doll, about 3 inches tall — a lovely keepsake for your home.',
}
products
  .filter((p) => p.category === 'God Dolls' && godDescriptions[p.name])
  .forEach((p) => { p.description = godDescriptions[p.name] })

// Heart plushie descriptions with their heights
const heartDescriptions = {
  'Cream Popcorn Heart Plushie': 'Handmade crochet cream popcorn heart plushie, about 7 inches tall.',
  'Pastel Pink Heart Plushie': 'Handmade crochet pastel pink heart plushie, about 5 inches tall.',
  'Pink Heart Plushie': 'Handmade crochet pink heart plushie, about 15 inches tall.',
  'Magenta Heart Plushie': 'Handmade crochet magenta heart plushie, about 15 inches tall. The polka bow in the photo is not for sale.',
  'White Heart Plushie Pair': 'Handmade crochet white heart plushie set, about 7 inches.',
}
products
  .filter((p) => p.category === 'Heart Plushies' && heartDescriptions[p.name])
  .forEach((p) => { p.description = heartDescriptions[p.name] })

// Heart plushie prices (₹) shown on the site, by product name
const heartPrices = { 'Pink Heart Plushie': 1499, 'Magenta Heart Plushie': 1499 }
products
  .filter((p) => p.category === 'Heart Plushies' && heartPrices[p.name])
  .forEach((p) => {
    p.price = heartPrices[p.name]
    p.showPrice = true
  })

// Pouch prices (₹) and details shown on the site; all pouches are 3 x 3 inches
const pouchPrices = {
  'Black Cat Pouch': 249, 'Mickey Pouch': 249, 'Panda Pouch': 249, 'Polar Bear Pouch': 249, 'Pooh Pouch': 249,
  'Striped Panda Pouch': 249, 'Sunflower Drawstring Pouch': 199, 'Tulip Drawstring Pouch': 199,
  'Teddy Bear Pouch': 249, 'Bread Pouch': 249,
}
products
  .filter((p) => p.category === 'Pouches')
  .forEach((p) => {
    p.description = p.name === 'Bread Pouch'
      ? 'Handmade crochet bread pouch, 3 x 3 inches — see the front and back.'
      : `${p.name}, handmade in crochet. Size: 3 x 3 inches.`
    if (pouchPrices[p.name]) {
      p.price = pouchPrices[p.name]
      p.showPrice = true
    }
  })

// Rubber band prices (₹) shown on the site, by product name
const bandPrices = { 'Cherry Bow Rubber Band': 149 }
products
  .filter((p) => p.category === 'Rubber Bands' && bandPrices[p.name])
  .forEach((p) => {
    p.price = bandPrices[p.name]
    p.showPrice = true
  })

// Sweater names, descriptions and prices (₹), matched by photo
const sweaterDetails = {
  '20231221_163222': { name: 'Blue & Grey Sweater', price: 999, description: 'Handmade crochet blue and grey sweater, made for a 1 year old.' },
  'IMG_20240130_143616_699': { name: 'Maroon & Cream Sweater', price: 999, description: 'Handmade crochet maroon and cream sweater, made for a 1 year old.' },
  'Brown': { name: 'Hoodie Sweater', price: 1299, description: 'Handmade crochet sleeveless hoodie sweater with zip, about 37 inches in height, made for a 9 year old.' },
}
products
  .filter((p) => p.category === 'Sweater')
  .forEach((p) => {
    const key = Object.keys(sweaterDetails).find((k) => p.image.includes(k))
    if (key) Object.assign(p, sweaterDetails[key], { showPrice: true })
  })

// Spider-Man bracelets: set of two ₹499, single ₹249
products
  .filter((p) => p.name === 'Spider-Man Bracelets')
  .forEach((p) => {
    p.price = 499
    p.priceNote = 'set of 2'
    p.showPrice = true
    p.description = 'Handmade crochet Spider-Man inspired bracelets in black and red. Set of 2 for ₹499, or a single one for ₹249 (black or red).'
    p.variantLabel = 'Option'
    p.variants = [
      { label: 'Set of 2', image: p.image, fit: 'contain', price: 499, priceNote: 'set of 2' },
      { label: 'Single', image: p.image, fit: 'contain', price: 249, priceNote: 'single' },
    ]
  })

// Pearl flower bracelet
products.push({
  id: products.reduce((max, p) => Math.max(max, p.id), 0) + 1,
  name: 'Pearl Flower Bracelet', category: 'Bracelets', price: 249, showPrice: true,
  description: 'Handmade crochet bracelet with cream flowers and pearl centres.',
  bgColor: '#FFF8DC', accentColor: '#C98B5E', imageFit: 'contain',
  image: Object.values(import.meta.glob('../assets/Bracelets/bracelet-pearl-flower.png', { eager: true, import: 'default' }))[0],
})

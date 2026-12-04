// Every photo on the site, in one place.
//
//   key:    a short nickname used in pages and stories ({% figure "spin" %})
//   src:    path inside src/assets/images/
//   alt:    what's in the picture, for screen readers and Google. Describe it plainly.
//   medium: "35mm", "Super 8" or "Digital" (shown in the caption)
//   place:  where it was taken, if you want it in the caption
//
// NOTE: everything below is placeholder work (fashion, travel, commercial) standing in
// until real weddings are photographed. Check usage rights on client images before launch.

export default {
  // — Emilio, founder (About section): the photo booth picture. —
  me: {
    src: "me/emilio-photobooth.webp",
    alt: "Black and white photo booth picture of Emilio Dümar smiling behind a Canon film camera.",
    medium: "",
  },

  // — James & Isabella (our first wedding, 2026). Resized to 2400px from 2026/James & Isabella/EDITS.
  //   All 27 edits are in images/james-isabella/; only the ones below are on the site. —
  // Tagged Green + Purple in Finder: the top photo on the home page and the link preview.
  "ji-veilcar": {
    src: "james-isabella/ji-film-21.jpg",
    ogY: 0.4, // link-preview crop: both faces, the veil and the car
    alt: "A bride holds her long lace veil out in the breeze while the groom leans on a black vintage Rolls-Royce with his arms flung wide, on a brick drive.",
    medium: "35mm",
  },
  "ji-lawn": {
    src: "james-isabella/ji-film-10.jpg",
    ogY: 0.6, // link-preview crop: the band with the couple and the bridesmaid
    alt: "A bride and groom stand close on a sunlit lawn under a tall tree, her long veil spread over the grass, a bridesmaid in plum and groomsmen nearby.",
    medium: "35mm",
  },
  "ji-portrait": {
    src: "james-isabella/ji-film.jpg",
    alt: "A smiling bride with long dark curls and a lace-edged veil holds a bouquet of white roses among green leaves.",
    medium: "35mm",
  },
  "ji-rolls": {
    src: "james-isabella/ji-film-17.jpg",
    alt: "A bride and groom stand beside a black vintage Rolls-Royce trimmed with white ribbon, outside a verandah house with tall cypress trees.",
    medium: "35mm",
  },
  "ji-cheek": {
    src: "james-isabella/ji-film-5.jpg",
    alt: "Close up, a bride with her eyes closed rests her head against the groom's cheek, white roses in her arms.",
    medium: "35mm",
  },
  "ji-underveil": {
    src: "james-isabella/ji-film-7.jpg",
    alt: "Black and white. Under her veil, a bride and groom rest their foreheads together, smiling.",
    medium: "35mm",
  },
  "ji-veilglow": {
    src: "james-isabella/ji-film-8.jpg",
    alt: "Black and white. Seen through the sheer veil, the bride and groom face each other, their faces soft shapes in the light.",
    medium: "35mm",
  },
  "ji-veillook": {
    src: "james-isabella/ji-film-9.jpg",
    alt: "Black and white. The groom gazes at the bride, her long lace veil falling over her shoulder, white roses in her arms.",
    medium: "35mm",
  },
  "ji-statue": {
    src: "james-isabella/ji-film-11.jpg",
    alt: "Through an open door with a red etched-glass panel, a marble statue stands among tropical plants in a courtyard.",
    medium: "35mm",
  },
  "ji-groomsmen": {
    src: "james-isabella/ji-film-4.jpg",
    alt: "The groom laughs between two groomsmen in black tuxedos in front of tall carved timber doors.",
    medium: "35mm",
  },
  "ji-candles": {
    src: "james-isabella/ji-film-14.jpg",
    alt: "Tall white candles in silver candlesticks among yellow roses on a long reception table, more candlelight glowing behind.",
    medium: "35mm",
  },
  "ji-steps": {
    src: "james-isabella/ji-film-2.jpg",
    alt: "A bride in a long cathedral veil on wide stone steps between grand columns, the groom a few steps above her.",
    medium: "35mm",
  },
  "ji-poppies": {
    src: "james-isabella/ji-film-12.jpg",
    alt: "Close up of white poppies with yellow centres against a soft, warm background.",
    medium: "35mm",
  },
  "ji-kiss": {
    src: "james-isabella/ji-digital-3.jpg",
    alt: "Sepia toned. A bride and groom kiss beneath her veil, her lace sleeve at his collar.",
    medium: "Digital",
  },
  "ji-bwcar": {
    src: "james-isabella/ji-film-18.jpg",
    alt: "Black and white. The groom holds the bride close beside a vintage car on a brick driveway, her veil trailing behind.",
    medium: "35mm",
  },
  "ji-bench": {
    src: "james-isabella/ji-film-22.jpg",
    alt: "A bride and groom kiss on a white bench at the end of a stone path, framed by an ivy wall and hedges.",
    medium: "35mm",
  },

  // — CHULLE (fashion, 35mm) —
  spin: {
    src: "chulle/CHULLE_10.jpg",
    alt: "A woman in a white dress spins with her arms above her head in a pale room with tall panelled doors.",
    medium: "35mm",
  },
  doorway: {
    src: "chulle/CHULLE_11.jpg",
    alt: "A woman in a white pleated dress stands between two open white doors, resting a hand on each.",
    medium: "35mm",
  },
  wardrobe: {
    src: "chulle/CHULLE_2.jpg",
    alt: "A woman in a long white slip dress leans against white wardrobe doors beside a made bed.",
    medium: "35mm",
  },

  // — Mudgee (35mm) —
  dock: {
    src: "mudgee/MUDGEE_FILM_-19.jpg",
    alt: "A picnic laid out on a timber jetty over still water, with flowers, cushions and hills behind under a blue sky.",
    medium: "35mm",
    place: "Mudgee, NSW",
  },
  picnic: {
    src: "mudgee/MUDGEE_FILM_-18.jpg",
    alt: "Close view of a picnic on a tartan rug: champagne on ice, bread, small plates and a vase of white lilies by the water.",
    medium: "35mm",
    place: "Mudgee, NSW",
  },
  chapel: {
    src: "mudgee/MUDGEE_FILM_-20.jpg",
    alt: "A small tin shed made of old leadlight doors and windows, standing on green grass under a deep blue sky.",
    medium: "35mm",
    place: "Mudgee, NSW",
  },

  // — Saudade (Portugal, personal work) —
  azulejo: {
    src: "saudade/saudade-final--53-full.webp",
    alt: "A woman in a white top and skirt stands in a yellow courtyard beside blue and white tiled walls and a stone fountain.",
    medium: "", // TODO: 35mm, Super 8 or Digital?
    place: "Portugal",
  },
  bluedoor: {
    src: "saudade/saudade-final--27-full.webp",
    alt: "A whitewashed house with a blue painted base, a dark timber door and a terracotta pot of flowers on the step.",
    medium: "", // TODO: 35mm, Super 8 or Digital?
    place: "Portugal",
  },
  palmchapel: {
    src: "saudade/saudade-final--42-full.webp",
    alt: "A small white chapel with a yellow-trimmed door beside a single tall palm tree and a cobbled square.",
    medium: "", // TODO: 35mm, Super 8 or Digital?
    place: "Portugal",
  },
  aqueduct: {
    src: "saudade/saudade-final--67-full.webp",
    alt: "The arches of an old aqueduct in silhouette with the sun flaring through clouds behind them.",
    medium: "", // TODO: 35mm, Super 8 or Digital?
    place: "Portugal",
  },
  bridge: {
    src: "archive/vympclhw-full.webp",
    alt: "An old stone bridge arching over clear green water, with a white tower behind it.",
    medium: "", // TODO: 35mm, Super 8 or Digital?
    place: "Portugal",
  },

  // — Archive (commercial & personal) —
  veil: {
    src: "archive/emiliodumar_makerslane_backstage_-137-full.webp",
    alt: "Black and white. Backstage, a woman wears lace draped over her face while someone adjusts the ruffles of her white dress.",
    medium: "", // TODO: 35mm, Super 8 or Digital?
  },
  lipstick: {
    src: "archive/emiliodumar_makerslane_backstage_-48-full.webp",
    alt: "Black and white. A makeup artist paints the lips of a woman in a white dress with a fringe, backstage.",
    medium: "", // TODO: 35mm, Super 8 or Digital?
  },
  hands: {
    src: "archive/emiliodumar_lc_film_-7-full.webp",
    alt: "Black and white. Two cupped hands holding a small tangle of silver chains.",
    medium: "35mm",
  },
  fatherson: {
    src: "archive/emiliodumar_utopia_-75-full.webp",
    alt: "A smiling man rests his hand on a young boy's shoulder against a bright blue sky.",
    medium: "35mm",
  },
  cards: {
    src: "archive/emiliodumar_utopia_-63-full.webp",
    alt: "A family plays cards on the floor around a low table by the fire, the father laughing.",
    medium: "35mm",
  },
  window: {
    src: "archive/000006-full.webp",
    alt: "A woman in a slip dress stands in silhouette at a tall window, blossom trees glowing pink outside.",
    medium: "", // TODO: 35mm, Super 8 or Digital?
  },
  flowers: {
    src: "archive/nyc-knick-knacks-1-full.webp",
    alt: "Buckets of roses and lilies glowing in a florist's window at night.",
    medium: "", // TODO: 35mm, Super 8 or Digital?
  },
  earrings: {
    src: "archive/emiliodumar_lc_film_-full.webp",
    alt: "A pair of small gold wave-shaped earrings on dark blue paper.",
    medium: "", // TODO: 35mm, Super 8 or Digital?
  },
  bracelet: {
    src: "archive/emiliodumar_lc_film_-23-full.webp",
    alt: "A gold bracelet with sculpted links resting on pale blue paper.",
    medium: "", // TODO: 35mm, Super 8 or Digital?
  },
  palms: {
    src: "archive/000024-5-full.webp",
    alt: "Tall palm trees silhouetted against a pink and lilac dusk sky.",
    medium: "", // TODO: 35mm, Super 8 or Digital?
  },
  palmsprings: {
    src: "archive/000028-2-full.webp",
    alt: "A silver vintage convertible parked outside a white mid-century house with palm trees overhead.",
    medium: "", // TODO: 35mm, Super 8 or Digital?
  },
  backstage: {
    src: "archive/000053-2-full.webp",
    alt: "A young woman with long hair looks straight at the camera while someone adjusts her black blazer.",
    medium: "", // TODO: 35mm, Super 8 or Digital?
  },
  brickwall: {
    src: "archive/emiliodumar_enapelly_blackfriday_-240-full.webp",
    alt: "A woman in sunglasses and a denim dress leans against a red brick wall in the sun.",
    medium: "35mm",
  },
};

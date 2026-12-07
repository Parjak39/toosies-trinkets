/* =====================================================================
   TOOSIE'S TRINKETS: the only file you need to edit to update the site.
   ---------------------------------------------------------------------
   • SITE        → your name, tagline, story, email
   • COLLECTIONS → holidays & seasons (add a new one any time)
   • TRINKETS    → the decorations themselves

   Tip: keep the commas between items! Each { ... } block ends with "},"
   ===================================================================== */

window.SITE = {
  name: "Toosie's Trinkets",
  headline: "Little trinkets for every season",
  tagline:
    "Handmade holiday decorations, built one at a time at our family workbench.",

  // Which collection sets the colors & falling sparkles on the home page.
  // Change this when the season changes (e.g. "halloween", "easter").
  currentSeason: "christmas",

  aboutTitle: "Made at the workbench, together",
  // Each line in this list becomes its own paragraph.
  about: [
    "Toosie's Trinkets started as a project between me and my dad: a few scraps of wood, some paint, and an idea for a Halloween decoration.",
    "One trinket turned into a whole shelf of them. Now we make little decorations for every holiday and season, each one cut, sanded, painted and finished by hand.",
    "No two are exactly alike, and that's the way we like it.",
  ],

  contactText:
    "Have a question about a trinket, or an idea for one we should make? We'd love to hear from you.",
  email: "hello@example.com", // ← put your real email here
};

/* ---------------------------------------------------------------------
   COLLECTIONS
   id      : short lowercase name, no spaces (used to link trinkets)
   color   : main color: keep it fairly dark, white text sits on it
   color2  : second, decorative color
   sparkle : little symbols that drift down the top of the page
   A collection with no trinkets yet shows up under "Coming soon".
   --------------------------------------------------------------------- */
window.COLLECTIONS = [
  {
    id: "christmas",
    name: "Christmas",
    emoji: "🎄",
    color: "#b3261e",
    color2: "#2f7d4f",
    sparkle: ["❄", "✦", "❅", "·"],
    blurb: "Ornaments, gnomes and cozy shelf sitters for the most wonderful time of the year.",
  },
  {
    id: "halloween",
    name: "Halloween",
    emoji: "🎃",
    color: "#b54708",
    color2: "#5b3480",
    sparkle: ["🍂", "✦", "·", "🦇"],
    blurb: "Pumpkins, ghosts and friendly little frights for spooky season.",
  },
  {
    id: "valentines",
    name: "Valentine's Day",
    emoji: "💝",
    color: "#c2255c",
    color2: "#f3a6c0",
    sparkle: ["♥", "✦", "·"],
    blurb: "Sweet little somethings for the ones you love.",
  },
  {
    id: "easter",
    name: "Easter & Spring",
    emoji: "🐣",
    color: "#2f7d5b",
    color2: "#f2c14e",
    sparkle: ["✿", "✦", "·"],
    blurb: "Bunnies, blooms and springtime cheer.",
  },
  {
    id: "july4",
    name: "Fourth of July",
    emoji: "🎆",
    color: "#2b4c9b",
    color2: "#c8102e",
    sparkle: ["★", "✦", "·"],
    blurb: "Stars, stripes and summer celebrations.",
  },
  {
    id: "thanksgiving",
    name: "Thanksgiving & Fall",
    emoji: "🍁",
    color: "#9a4a1c",
    color2: "#d9a441",
    sparkle: ["🍁", "✦", "·"],
    blurb: "Harvest decorations for a cozy autumn table.",
  },
];

/* ---------------------------------------------------------------------
   TRINKETS
   Required: id (unique, no spaces), name, collection (a collection id)
   Optional:
     images      : list of photo paths, e.g. ["images/trinkets/gnome-1.jpg"]
                   (until you add photos, a colorful placeholder is shown)
     emoji       : shown on the placeholder when there's no photo
     description : a sentence or two
     price       : e.g. "$15": leave it out to hide prices
     status      : "available", "sold", "made-to-order" or "one-of-a-kind"
     size, materials, year : shown in the details list
     featured    : true puts it at the front of the list

   ⚠ These are EXAMPLE trinkets. Replace them with your real ones!
   --------------------------------------------------------------------- */
window.TRINKETS = [
  // ── Christmas ────────────────────────────────────────────────
  {
    id: "pinecone-gnome",
    name: "Snowy Pinecone Gnome",
    collection: "christmas",
    emoji: "🎅",
    description:
      "A chubby little gnome with a real pinecone body and a fluffy felt hat dusted with snow.",
    price: "$14",
    status: "available",
    size: "5 in tall",
    materials: "Pinecone, felt, wood bead",
    year: 2026,
    featured: true,
  },
  {
    id: "wooden-star",
    name: "Hand-Painted Wooden Star",
    collection: "christmas",
    emoji: "⭐",
    description:
      "A five-point star cut from pine and painted gold with a hand-lettered message on the back.",
    price: "$10",
    status: "available",
    size: "4 in across",
    materials: "Pine, acrylic paint, twine",
    year: 2026,
  },
  {
    id: "mini-sled",
    name: "Mini Sled Shelf Sitter",
    collection: "christmas",
    emoji: "🛷",
    description:
      "A tiny wooden sled with red runners, just right for a mantel or bookshelf.",
    price: "$18",
    status: "one-of-a-kind",
    size: "7 × 3 in",
    materials: "Basswood, paint, ribbon",
    year: 2026,
  },
  {
    id: "peppermint-wreath",
    name: "Peppermint Wreath",
    collection: "christmas",
    emoji: "🍬",
    description:
      "Swirly peppermint candies arranged in a cheerful wreath with a red satin bow.",
    price: "$22",
    status: "made-to-order",
    size: "8 in across",
    materials: "Wood rounds, paint, satin ribbon",
    year: 2026,
  },
  {
    id: "reindeer-trio",
    name: "Reindeer Block Trio",
    collection: "christmas",
    emoji: "🦌",
    description:
      "Three stacked-block reindeer in different heights. Rudolph is the little one.",
    price: "$25",
    status: "sold",
    size: "3–6 in tall",
    materials: "Pine blocks, twigs, paint",
    year: 2026,
  },
  {
    id: "felt-stocking",
    name: "Felt Stocking Ornament",
    collection: "christmas",
    emoji: "🧦",
    description:
      "A hand-stitched mini stocking ornament. Ask about adding a name!",
    price: "$8",
    status: "made-to-order",
    size: "4 in tall",
    materials: "Wool felt, embroidery thread",
    year: 2026,
  },

  // ── Halloween ────────────────────────────────────────────────
  {
    id: "pumpkin-stack",
    name: "Spooky Pumpkin Stack",
    collection: "halloween",
    emoji: "🎃",
    description:
      "Three wooden pumpkins stacked tall, each with its own goofy jack-o'-lantern face.",
    price: "$20",
    status: "available",
    size: "9 in tall",
    materials: "Pine, acrylic paint, twine",
    year: 2026,
    featured: true,
  },
  {
    id: "bat-garland",
    name: "Little Bat Garland",
    collection: "halloween",
    emoji: "🦇",
    description:
      "A string of tiny wooden bats to hang across a doorway or mantel.",
    price: "$16",
    status: "available",
    size: "4 ft long",
    materials: "Plywood, paint, jute string",
    year: 2026,
  },
  {
    id: "ghost-lantern",
    name: "Friendly Ghost Lantern",
    collection: "halloween",
    emoji: "👻",
    description:
      "A cheerful ghost that glows when you pop a battery tea light inside.",
    price: "$18",
    status: "sold",
    size: "6 in tall",
    materials: "Wood, frosted acrylic",
    year: 2026,
  },
  {
    id: "black-cat",
    name: "Black Cat Shelf Sitter",
    collection: "halloween",
    emoji: "🐈‍⬛",
    description:
      "A sleek black cat with glowing yellow eyes and a curly tail that hangs off the shelf.",
    price: "$12",
    status: "one-of-a-kind",
    size: "5 in tall",
    materials: "Basswood, paint, wire",
    year: 2026,
  },
  {
    id: "witch-hat",
    name: "Witch Hat Candle Holder",
    collection: "halloween",
    emoji: "🧙",
    description:
      "A crooked little witch hat with a buckle band that holds a taper candle.",
    price: "$15",
    status: "available",
    size: "6 in tall",
    materials: "Wood, paint, brass cup",
    year: 2026,
  },
];

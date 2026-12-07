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
  headline: "Trinkets for every season",
  tagline:
    "Handmade wooden holiday decorations, cut, sanded and painted one at a time at our family workbench.",

  // Which collection sets the colors & background effects on the home page.
  // Change this when the season changes (e.g. "halloween", "easter").
  currentSeason: "christmas",

  aboutTitle: "Made at the workbench, together",
  // Each line in this list becomes its own paragraph.
  about: [
    "Toosie's Trinkets started as a project between me and my dad: a pile of scrap wood, a saw, some paint, and an idea for a Halloween decoration.",
    "One trinket turned into a whole shelf of them. Now we make wooden decorations for every holiday and season, each one cut, sanded, painted and finished by hand.",
    "No two are exactly alike, and that's the way we like it.",
  ],

  contactText:
    "Have a question about a trinket, or an idea for one we should build? We'd love to hear from you.",
  email: "toosiestrinkets@gmail.com",
};

/* ---------------------------------------------------------------------
   COLLECTIONS
   id     : short lowercase name, no spaces (used to link trinkets)
   color  : main color: keep it fairly dark, white text sits on it
   color2 : second color, used in the background glow
   scene  : the background effect at the top of the page. Choose from:
            "christmas"  snowflakes, snow drift, string of lights
            "halloween"  moon, bats, cobweb, fog, dangling spider
            "hearts"     hearts floating up
            "spring"     falling blossoms
            "stars"      twinkling stars
            "leaves"     falling leaves
            "plain"      a few quiet sparkles
   A collection with no trinkets yet shows up under "Coming soon".
   --------------------------------------------------------------------- */
window.COLLECTIONS = [
  {
    id: "christmas",
    name: "Christmas",
    emoji: "🎄",
    color: "#b3261e",
    color2: "#1f6b3e",
    scene: "christmas",
    blurb: "Ornaments, gnomes and shelf sitters, all cut from wood for the most wonderful time of the year.",
  },
  {
    id: "halloween",
    name: "Halloween",
    emoji: "🎃",
    color: "#c2410c",
    color2: "#6b3fa0",
    scene: "halloween",
    blurb: "Wooden pumpkins, ghosts and friendly frights for spooky season.",
  },
  {
    id: "valentines",
    name: "Valentine's Day",
    emoji: "💝",
    color: "#b4234f",
    color2: "#e67a9b",
    scene: "hearts",
    blurb: "Wooden hearts and sweet little somethings for the ones you love.",
  },
  {
    id: "easter",
    name: "Easter & Spring",
    emoji: "🐣",
    color: "#2f7d5b",
    color2: "#e0b23a",
    scene: "spring",
    blurb: "Wooden bunnies, blooms and springtime cheer.",
  },
  {
    id: "july4",
    name: "Fourth of July",
    emoji: "🎆",
    color: "#2b4c9b",
    color2: "#c8102e",
    scene: "stars",
    blurb: "Stars, stripes and rustic wooden flags.",
  },
  {
    id: "thanksgiving",
    name: "Thanksgiving & Fall",
    emoji: "🍁",
    color: "#9a4a1c",
    color2: "#d9a441",
    scene: "leaves",
    blurb: "Harvest decorations for a cozy autumn table.",
  },
  {
    id: "home",
    name: "Misc.",
    emoji: "🏠",
    color: "#6b4423",
    color2: "#c8a07a",
    scene: "plain",
    blurb: "Wooden pieces for every day of the year, no holiday required.",
  },
];

/* ---------------------------------------------------------------------
   TRINKETS
   Required: id (unique, no spaces), name, collection (a collection id)
   Optional:
     images      : list of photo paths, e.g. ["images/trinkets/gnome-1.jpg"]
                   (until you add photos, a wood placeholder is shown)
     emoji       : shown on the placeholder when there's no photo
     description : a sentence or two
     price       : e.g. "$15": leave it out to hide prices
     status      : "available", "sold", "made-to-order" or "one-of-a-kind"
     size        : e.g. "5 in tall"
     materials   : the wood & finish, e.g. "Pine, acrylic paint"
     year        : year it was made
     featured    : true puts it at the front of the list
     hidden      : true keeps it in this file but off the site

   The made-up example trinkets are kept below with hidden: true.
   --------------------------------------------------------------------- */
window.TRINKETS = [
  // ── Christmas ────────────────────────────────────────────────
  {
    id: "snowman-and-tree",
    name: "Small Snowman & Christmas Tree",
    collection: "christmas",
    images: ["images/trinkets/snowman-and-tree.jpg"],
    description:
      "A white wooden snowman with a stained top hat and a red-and-white twine scarf, beside a tall green tree on a dark stained base.",
    price: "$25",
    size: "Tree 15 in tall, snowman 8 in tall",
  },
  {
    id: "large-snowman-and-tree",
    name: "Large Snowman & Christmas Tree",
    collection: "christmas",
    images: ["images/trinkets/large-snowman-and-tree.jpg"],
    description:
      "A big white wooden snowman with a black top hat, a carrot nose and a red-striped ribbon scarf, standing beside a tall green tree on a frosted base.",
    price: "$28",
    size: "Tree 15 in tall, snowman 10 in tall",
  },
  {
    id: "small-christmas-tree-set",
    name: "Small Christmas Tree Set",
    collection: "christmas",
    images: ["images/trinkets/small-christmas-tree-set.jpg"],
    description:
      "A set of three wooden trees in green, red and white on a dark stained base.",
    price: "$22",
    size: "8 in tall (tallest tree)",
  },
  {
    id: "medium-christmas-tree-set",
    name: "Medium Christmas Tree Set",
    collection: "christmas",
    images: ["images/trinkets/medium-christmas-tree-set.jpg"],
    description:
      "A set of three wooden trees in red, white and green on a dark stained base.",
    price: "$24",
    size: "9 in tall (tallest tree)",
  },
  {
    id: "tall-christmas-tree-set",
    name: "Tall Christmas Tree Set",
    collection: "christmas",
    images: ["images/trinkets/tall-christmas-tree-set.jpg"],
    description:
      "A set of three tall, slender wooden trees in green, red and white on a green stained base.",
    price: "$26",
    size: "15 in tall (tallest tree)",
  },
  {
    id: "wooden-gnome",
    hidden: true, // example placeholder
    name: "Block Gnome",
    collection: "christmas",
    emoji: "🎅",
    description:
      "A chunky gnome cut from a 4×4 post, with a tall red hat and a sanded-smooth beard.",
    price: "$16",
    status: "available",
    size: "8 in tall",
    materials: "Pine post, acrylic paint, matte sealer",
    year: 2026,
  },
  {
    id: "wooden-star",
    hidden: true, // example placeholder
    name: "Barn Star",
    collection: "christmas",
    emoji: "⭐",
    description:
      "A five-point star cut from reclaimed pine, painted with a rustic, weathered finish.",
    price: "$12",
    status: "available",
    size: "6 in across",
    materials: "Reclaimed pine, chalk paint, twine",
    year: 2026,
  },
  {
    id: "mini-sled",
    hidden: true, // example placeholder
    name: "Mini Wooden Sled",
    collection: "christmas",
    emoji: "🛷",
    description:
      "A small slatted sled with curled runners, just right for a mantel or porch step.",
    price: "$22",
    status: "one-of-a-kind",
    size: "12 × 5 in",
    materials: "Cedar slats, stain, jute rope",
    year: 2026,
  },
  {
    id: "wood-slice-ornaments",
    hidden: true, // example placeholder
    name: "Wood Slice Ornament Set",
    collection: "christmas",
    emoji: "🎄",
    description:
      "Four bark-edged wood slices, each hand-painted with a different winter scene.",
    price: "$18",
    status: "made-to-order",
    size: "3 in each",
    materials: "Birch slices, acrylic paint, gloss finish",
    year: 2026,
  },
  {
    id: "reindeer-trio",
    hidden: true, // example placeholder
    name: "Log Reindeer Trio",
    collection: "christmas",
    emoji: "🦌",
    description:
      "Three reindeer made from branch logs with twig antlers. The little one has a red nose.",
    price: "$30",
    status: "sold",
    size: "6–10 in tall",
    materials: "Birch logs, twigs, paint",
    year: 2026,
  },
  {
    id: "tree-cutout",
    hidden: true, // example placeholder
    name: "Stacked Pallet Tree",
    collection: "christmas",
    emoji: "🌲",
    description:
      "A tabletop Christmas tree made from stacked pallet boards, sanded and stained deep green.",
    price: "$28",
    status: "made-to-order",
    size: "14 in tall",
    materials: "Pallet wood, stain, wood star topper",
    year: 2026,
  },

  // ── Halloween ────────────────────────────────────────────────
  {
    id: "black-stitched-pumpkin",
    name: "Black Stitched Pumpkin",
    collection: "halloween",
    images: ["images/trinkets/black-stitched-pumpkin.jpg"],
    description:
      "Three boards laced together with twine, burned and stained nearly black so the grain shows through.",
    price: "$25",
    featured: true,
  },
  {
    id: "orange-black-stitched-pumpkin",
    name: "Orange & Black Stitched Pumpkin",
    collection: "halloween",
    images: ["images/trinkets/orange-black-stitched-pumpkin.jpg"],
    description:
      "Three boards laced together with twine, painted orange and scorched black along the grain, with a masonry nail stem and a twine curl.",
    price: "$25",
  },
  {
    id: "dark-brown-stitched-pumpkin",
    name: "Dark Brown Stitched Pumpkin",
    collection: "halloween",
    images: ["images/trinkets/dark-brown-stitched-pumpkin.jpg"],
    description:
      "Three boards laced together with twine and finished in a deep brown stain that brings out the wood grain.",
    price: "$25",
  },
  {
    id: "red-stitched-pumpkin",
    name: "Red Stitched Pumpkin",
    collection: "halloween",
    images: ["images/trinkets/red-stitched-pumpkin.jpg"],
    description:
      "Three boards laced together with twine and painted a bold barn red.",
    price: "$25",
  },
  {
    id: "blue-pumpkin",
    name: "Blue Pumpkin",
    collection: "halloween",
    images: ["images/trinkets/blue-pumpkin.jpg"],
    description:
      "Upright boards painted bright blue and lightly distressed, with a masonry nail stem.",
    price: "$25",
  },
  {
    id: "orange-twine-bow-pumpkin",
    name: "Orange Twine Bow Pumpkin",
    collection: "halloween",
    images: ["images/trinkets/orange-twine-bow-pumpkin.jpg"],
    description:
      "Scorched orange boards wrapped with a big twine bow and a frayed twine top.",
    price: "$25",
  },
  {
    id: "orange-horizontal-board-pumpkin",
    name: "Orange Horizontal Board Pumpkin",
    collection: "halloween",
    images: ["images/trinkets/orange-horizontal-board-pumpkin.jpg"],
    description:
      "Horizontal boards painted orange and scorched along the grain, with a masonry nail stem.",
    price: "$25",
  },
  {
    id: "green-pumpkin",
    name: "Green Pumpkin",
    collection: "halloween",
    images: ["images/trinkets/green-pumpkin.jpg"],
    description:
      "Upright boards in a deep green stain with dark grain showing through and a masonry nail stem.",
    price: "$25",
  },
  {
    id: "teal-orange-pumpkin-pair",
    name: "Teal & Orange Pumpkin Pair",
    collection: "halloween",
    images: ["images/trinkets/teal-orange-pumpkin-pair.jpg"],
    description:
      "A short teal pumpkin and a tall orange one, both made from upright boards with masonry nail stems.",
    price: "$25",
  },
  {
    id: "white-orange-pumpkin-pair",
    name: "White & Orange Pumpkin Pair",
    collection: "halloween",
    images: ["images/trinkets/white-orange-pumpkin-pair.jpg"],
    description:
      "A distressed white pumpkin and a scorched orange one, both made from upright boards with masonry nail stems.",
    price: "$25",
  },
  {
    id: "yellow-red-pumpkin-pair",
    name: "Yellow & Red Pumpkin Pair",
    collection: "halloween",
    images: ["images/trinkets/yellow-red-pumpkin-pair.jpg"],
    description:
      "A scorched yellow pumpkin and a scorched red one, both made from upright boards with masonry nail stems.",
    price: "$25",
  },
  {
    id: "green-yellow-pumpkin-pair",
    name: "Green & Yellow Pumpkin Pair",
    collection: "halloween",
    images: ["images/trinkets/green-yellow-pumpkin-pair.jpg"],
    description:
      "A tall deep-green pumpkin and a short bright yellow one, both made from upright boards with masonry nail stems.",
    price: "$25",
  },
  {
    id: "brown-light-blue-pumpkin-pair",
    name: "Brown & Light Blue Pumpkin Pair",
    collection: "halloween",
    images: ["images/trinkets/brown-light-blue-pumpkin-pair.jpg"],
    description:
      "A tall brown-stained pumpkin and a short distressed light blue one, both made from upright boards with masonry nail stems.",
    price: "$25",
  },
  {
    id: "pumpkin-stack",
    hidden: true, // example placeholder
    name: "Stacked Pumpkin Post",
    collection: "halloween",
    emoji: "🎃",
    description:
      "Three wooden pumpkins stacked on a post, each with its own carved jack-o'-lantern face.",
    price: "$24",
    status: "available",
    size: "14 in tall",
    materials: "Pine, acrylic paint, outdoor sealer",
    year: 2026,
  },
  {
    id: "bat-garland",
    hidden: true, // example placeholder
    name: "Wooden Bat Garland",
    collection: "halloween",
    emoji: "🦇",
    description:
      "A string of scroll-saw cut bats to hang across a doorway or mantel.",
    price: "$16",
    status: "available",
    size: "4 ft long",
    materials: "Birch plywood, black paint, jute",
    year: 2026,
  },
  {
    id: "ghost-cutout",
    hidden: true, // example placeholder
    name: "Porch Ghost Cutout",
    collection: "halloween",
    emoji: "👻",
    description:
      "A friendly wooden ghost that stands on a porch or leans by the front door.",
    price: "$20",
    status: "sold",
    size: "18 in tall",
    materials: "Pine board, white paint, outdoor sealer",
    year: 2026,
  },
  {
    id: "black-cat",
    hidden: true, // example placeholder
    name: "Black Cat Shelf Sitter",
    collection: "halloween",
    emoji: "🐈‍⬛",
    description:
      "A sleek black cat with glowing yellow eyes and a tail that hangs off the shelf.",
    price: "$14",
    status: "one-of-a-kind",
    size: "6 in tall",
    materials: "Basswood, paint",
    year: 2026,
  },
  {
    id: "tombstone",
    hidden: true, // example placeholder
    name: "Mini Tombstone Set",
    collection: "halloween",
    emoji: "🪦",
    description:
      "Three little wooden tombstones with silly hand-lettered epitaphs.",
    price: "$15",
    status: "available",
    size: "4–6 in tall",
    materials: "Pine, gray stone-effect paint",
    year: 2026,
  },

  // ── Misc. ────────────────────────────────────────────────────
  {
    id: "black-natural-countertop-riser",
    name: "Black & Natural Countertop Riser",
    collection: "home",
    images: ["images/trinkets/black-natural-countertop-riser.jpg"],
    description:
      "A thick, scorched black top with a glossy finish that shows off the grain, set on natural pine legs.",
    price: "$40",
  },
  {
    id: "white-countertop-riser",
    name: "White Countertop Riser",
    collection: "home",
    images: ["images/trinkets/white-countertop-riser.jpg"],
    description:
      "A chunky riser painted white from top to legs, for a clean farmhouse look.",
    price: "$40",
  },
  {
    id: "dark-brown-countertop-riser",
    name: "Dark Brown Countertop Riser",
    collection: "home",
    images: ["images/trinkets/dark-brown-countertop-riser.jpg"],
    description:
      "A thick top and legs in a deep brown stain, with the wood grain still showing through.",
    price: "$40",
  },
  {
    id: "brown-countertop-riser",
    name: "Brown Countertop Riser",
    collection: "home",
    images: ["images/trinkets/brown-countertop-riser.jpg"],
    description:
      "A thick top and legs in a warm brown stain with a strong grain pattern.",
    price: "$40",
  },
];

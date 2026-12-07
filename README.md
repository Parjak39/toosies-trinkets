# Toosie's Trinkets

A small website showing our handmade holiday trinkets and decorations.
It's plain HTML, CSS and JavaScript: no build step and nothing to install.

```
index.html          the page
css/styles.css      the look
js/app.js           filters, search and the pop-up details
data/trinkets.js    ← YOUR CONTENT LIVES HERE
images/             logo (logo.svg) + your trinket photos
```

## Updating the site

Almost everything is in **`data/trinkets.js`**. Open it in any text editor
(or edit it right on GitHub with the ✏️ pencil button).

### Add a trinket

Copy one of the `{ ... },` blocks in the `TRINKETS` list, paste it, and change the details:

```js
{
  id: "snowman-ornament",          // unique, lowercase, no spaces
  name: "Snowman Ornament",
  collection: "christmas",         // must match a collection id
  images: ["images/trinkets/snowman-1.jpg", "images/trinkets/snowman-2.jpg"],
  description: "A cheerful snowman with a striped scarf.",
  price: "$12",                    // delete this line to hide the price
  status: "available",             // available | sold | made-to-order | one-of-a-kind
  size: "4 in tall",
  materials: "Wood, paint",
  year: 2026,
  featured: true,                  // optional: shows it first
  // hidden: true,                 // optional: keeps it in the file but off the site
},
```

### Add photos

1. Put photos in `images/trinkets/` (on GitHub: **Add file → Upload files**).
2. List them in the trinket's `images: [...]`. The first photo is the main one.
3. Square photos look best, about 1200×1200 px, saved as `.jpg`.

Until a trinket has photos, it shows a colorful placeholder with its `emoji`.

### Start a new holiday or season

The `COLLECTIONS` list already includes Valentine's Day, Easter & Spring, the Fourth of July
and Thanksgiving & Fall. Collections with no trinkets yet show under **Coming soon**. Once you
add a trinket with that `collection` id, it gets its own filter button automatically.

To add a brand-new one, copy a collection block and give it a new `id`, `name`, `emoji` and colors.

Each collection also has a `scene`, which sets the background effect at the top of the page:

| scene | what it shows |
|---|---|
| `christmas` | falling snowflakes, a snow drift, a string of twinkling lights under the menu |
| `halloween` | moon, flying bats, a cobweb, drifting fog, a dangling spider |
| `hearts` | hearts floating up |
| `spring` | falling blossoms |
| `stars` | twinkling stars |
| `leaves` | falling autumn leaves |
| `plain` | a few quiet sparkles |

### Change the season

Set `currentSeason` in `SITE` (for example `"halloween"`) to change the home page's colors
and background scene. Visitors can switch to any collection with the dropdown in the top menu.

### Your email

The contact email is set in `SITE` (`email`). The "Email us" and
"Ask about this trinket" buttons open a new Gmail message to it in a new tab.

## Preview on your computer

Double-click `index.html` to open it in your browser. That's it.

## Put it online with GitHub Pages

1. Create a new repository on GitHub (for example `toosies-trinkets`). Leave it empty.
2. Push this folder to it:
   ```
   git remote add origin https://github.com/YOUR-USERNAME/toosies-trinkets.git
   git branch -M main
   git push -u origin main
   ```
   (Or, without git: on the empty repo page, click **uploading an existing file** and drag
   in everything in this folder.)
3. In the repo, go to **Settings → Pages**. Under **Build and deployment**, pick
   **Deploy from a branch**, then branch **main** and folder **/ (root)**. Click **Save**.
4. After a minute or two, the site will be live at
   `https://YOUR-USERNAME.github.io/toosies-trinkets/`.

Every change you push (or edit on GitHub) updates the live site within a minute or two.

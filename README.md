# BookTown

**Live Demo:** https://shanki68.github.io/BookTown/  
**GitHub:** https://github.com/shanki68/BookTown



A fully functional book-purchasing website built with  HTML, CSS, and JavaScript.

**Author:** Sumit Chhichholia

## Screenshots

### Desktop (all book covers visible)
![BookTown desktop view](screenshots/home-desktop.png)

### Mobile
![BookTown mobile view](screenshots/home-mobile-top.png)

## Features

- **Product listings** — Browse 12 books across Fiction, Non-Fiction, Sci-Fi, and Mystery
- **Dynamic search** — Search by title, author, or genre in real time
- **Shopping cart** — Add/remove items, adjust quantities, persistent cart (localStorage)
- **Filters & sorting** — Genre filters, sort by price, rating, or title
- **Book details** — Modal view with full description
- **Responsive design** — Works on desktop, tablet, and mobile
- **Accessible** — ARIA labels, keyboard navigation, semantic HTML

## Getting Started

1. Open `index.html` in any modern browser, or
2. Use a local server for best results:

```bash
# Python
python -m http.server 8080

# Node.js (npx)
npx serve .
```

Then visit `http://localhost:8080`

## Project Structure

```
BookTown/
├── index.html          # Main page structure
├── styles.css          # Responsive styling
├── script.js           # Cart, search, and UI logic
├── images/             # Local book cover SVGs (Indian titles)
│   ├── the-guide.svg
│   ├── five-point-someone.svg
│   └── immortals-meluha.svg
├── screenshots/        # Project preview images for README
│   ├── home-desktop.png
│   └── home-mobile-top.png
└── README.md
```

> **Note:** Most book covers are loaded from [Open Library](https://openlibrary.org/). The `images/` folder stores custom SVG covers for titles that do not have reliable external cover images.

## Tech Stack

- HTML5
- CSS3 (Grid, Flexbox, CSS Variables)
- JavaScript
- Google Fonts (DM Serif Display, Inter)

## Author

**Sumit Chhichholia**

Built as a personal portfolio project to practice front-end fundamentals and e-commerce UI patterns.

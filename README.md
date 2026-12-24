# React JS — Grocify homepage (course project)

The React course's final project: recreate the **Grocify** grocery homepage with
**React + Tailwind CSS + Framer Motion**. This is a UI-recreation exercise about
component design, responsive layout, and animation.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build (verified to compile)
```

## What's built (to the brief)

- **`Navbar.jsx`** — sticky, responsive navbar: logo "Grocify Website", menu
  (Home / About Us / Process / Contact Us), a search bar that `console.log()`s
  the query, wishlist + cart icons, a **light/dark theme switch**, and a
  **mobile hamburger menu** (bonus) that animates open with Framer Motion.
- **`Hero.jsx`** — two-column hero: left is the badge + heading
  ("Tasty Organic Fruits & Veggies In Your City") + tagline + a "Shop Now"
  button with an orange gradient and hover animation; right is the basket image
  with a **floating keyframe animation**. Stacks to one column on mobile.
- **Theme** — white background, orange accent `#F97316` (Tailwind `brand`
  color), Poppins/Inter font, smooth scrolling for the nav links.

Folder structure matches the brief: `src/components/{Navbar,Hero}.jsx`,
`src/assets/`, `src/App.jsx`, `src/main.jsx`.

## About the basket image

The brief ships a `basket.png` in its assignment resources. This repo uses a
hand-drawn **SVG placeholder** (`src/assets/basket.svg`) so the project builds
without that download — drop the real PNG into `src/assets/` and point `Hero.jsx`
at it to match the video exactly.

## The 8 warm-up assignments

Assignments 1–8 are smaller React exercises that build up to this project. The
concepts, and where you can see each one working in this code:

| Concept | Where it shows up |
|---|---|
| Components & props | `<Navbar dark=… onToggleTheme=… />`, `<Hero />` |
| `useState` | theme toggle in `App.jsx`, search text + menu open in `Navbar` |
| Event handling | `onSubmit`, `onChange`, `onClick` across the components |
| Conditional rendering | the mobile menu only renders when `open` is true |
| Lists & keys | the nav links `.map(...)` with a `key` |
| Styling & responsiveness | Tailwind utility classes + `md:` breakpoints |
| Animation | Framer Motion (`motion.div`, `whileHover`) + CSS keyframes |

Nothing is submitted anywhere; this is a study build.

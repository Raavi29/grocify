# Grocify

The homepage of a grocery shop, built with **React, Tailwind CSS and Framer
Motion**. It follows a design set by the course, so this is practice in
components, responsive layout and animation, not an original design.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build (verified to compile)
```

## What's built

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

The code is in `src/components/{Navbar,Hero}.jsx`,
`src/App.jsx` and `src/main.jsx`, with images in `src/assets/`.

## About the basket image

The course's photo is not mine to share, so the basket is a simple drawn **SVG
placeholder** (`src/assets/basket.svg`).

## React ideas, and where to see them in this code

| Concept | Where it shows up |
|---|---|
| Components & props | `<Navbar dark=… onToggleTheme=… />`, `<Hero />` |
| `useState` | theme toggle in `App.jsx`, search text + menu open in `Navbar` |
| Event handling | `onSubmit`, `onChange`, `onClick` across the components |
| Conditional rendering | the mobile menu only renders when `open` is true |
| Lists & keys | the nav links `.map(...)` with a `key` |
| Styling & responsiveness | Tailwind utility classes + `md:` breakpoints |
| Animation | Framer Motion (`motion.div`, `whileHover`) + CSS keyframes |

## About this repo

This is a worked project based on a Tutedude course, and I am still studying it. It is coursework, not original research, and nothing here was submitted to the course.

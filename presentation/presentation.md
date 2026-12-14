---
title: GET OUT! festival
subtitle: Parco Lambro, Milan · September 2027
author: Martina Faccio
---

# Web Presentation

- **What project did I do?** The website for **GET OUT! festival**, a free music and cultural festival at Parco Lambro in Milan (September 2027), organized by **GazaFreestyle**.
- **Why did I choose this?** A friend of mine is planning this festival, which will probably take place in September 2027. I took the opportunity to build its website as my final work for this class.

---

# STEP 1 · Creating the repository

- Created the **GitHub** repository `Get-Out-Festival` to track my work step by step through commits.

---

# STEP 2 · Preparing the landing page

- Created `index.html` for the landing page and divided it by topic.
- Created `mystyle.css` to style the page (colors and fonts chosen inspired by the logo).
- I already had the festival logo, designed by a friend of mine: I used an app to make the background transparent and placed it on the page, just like I did with *Minerva* in the *MACOM* project.
- I had already created the `imgs` folder, where I put all the images, the logo, and the video I used for this project.

---

# STEP 3 · Dropdown menu and new files

- Wrote `script.js` for the dropdown menu, which served as the base for the next files.
- Created the other HTML files of the website.
- Fixed and adjusted the landing page layout.

---

# STEP 4 · Internal pages

- Built the internal pages and connected them to `mystyle.css`.

---

# STEP 5 · Line-up and landing page

- Created the **Line-up** page `program.html`.
- Fixed the landing page (including the blurred background video `festival.mp4` behind the logo).

---

# STEP 6 · About page

- Created the **About** page `about.html` about GazaFreestyle and the spaces involved in Milan.

---

# STEP 7 · Registration page

- Created the **Registration** page `registration.html` with a demo form.

---

# Landing Page (`index.html`): header and hero

- **Header & Navigation**: built with a yellow `<header>` containing the transparent logo and a dropdown `<nav>` controlled by `script.js` to link all pages.
- **Hero Section**: used a `<video>` tag (`festival.mp4`, set to `autoplay loop muted`) positioned in the background (`position: absolute`, `z-index: 0`) with `filter: blur()` and `transform: scale()` in CSS so the logo and call-to-action button stay sharp on top.

---

# Landing Page (`index.html`): content

- **Structure**: the sections are inside `<main>` and separated by `2px solid` borders.
- **Where**: a two-column `display: grid` with the text on one side and the map on the other.
- **Program**: two columns, day and night, with different background colors.
- **Focus**: three cards with the main points of the festival.

---

# Line-up (`program.html`)

- **Structure**: reused the same `<header>`, `<footer>`, and `mystyle.css` to keep the layout consistent with the homepage.
- **Line-up Poster**: inserted the fake line-up image inside a styled container with rounded corners and a `2px` border.
- **Info Cards**: built a three-card section below the poster to explain how the festival works, matching the color palette (`#ffff00`, `#ff00a9`, `#3300d1`).

---

# About us (`about.html`)

- **Layout**: structured with clean text blocks and framed images on a light background (`#fffdf7`) to keep longer paragraphs easy to read.
- **Links & Typography**: paired `Permanent Marker` for section headings with `Space Grotesk` for body text, adding external `<a>` links styled with the festival colors.

---

# Where to register (`registration.html`)

- **Background Effect**: applied a `::before` pseudo-element on `<main class="registration-page">` with a blurred background image (`filter: blur()`), keeping the form container above it via `z-index: 1`.
- **Form Structure**: built a vertical `<form>` inside a centered container (`.registration-content`, `max-width: 32.5rem`) with a pink box (`.registration-box`), setting `label` and `input` to `display: block; width: 100%` so the fields stack cleanly above the yellow submit `<button>`.
- **Demo form**: the form does not send data. JavaScript shows a confirmation message and no information is saved.

---

# JavaScript (`script.js`)

- **Dropdown menu**: `document.querySelector()` finds the Menu button, `addEventListener('click', ...)` listens for the click, and `classList.toggle('open')` adds or removes the class `open`. The CSS rule `.dropdown.open .dropdown-menu` then shows or hides the menu.
- **Demo form**: on `submit`, `event.preventDefault()` stops the page from reloading, the hidden message appears (`hidden = false`) and `form.reset()` clears the fields.
- **Safety checks**: `if (dropBtn)` and `if (form)` stop the script from failing on pages that do not have those elements.

---

# Responsive design

- `<meta name="viewport">` makes phones use their real screen width.
- Images are fluid: `max-width: 100%; height: auto;`.
- Sizes use `rem` and `%` instead of fixed pixels, and `box-sizing: border-box` is applied to all elements.
- A media query at `820px` turns the grids into one column on phones.

---

# AI Use

- Used AI to help extract the colors from the festival logo and build the site's color palette.
- Used AI to help spot and fix bugs, syntax issues, and layout mistakes in the code.
- Used AI to help set up the **Pandoc** (`slidy`) presentation and style it with `presentation.css`.
- Used AI to help implement the cookie functionality across the website.

---

# Links

- Website: <https://martinafaccio.github.io/Get-Out-Festival/>
- Repository: <https://github.com/martinafaccio/Get-Out-Festival>

---

# Thank you


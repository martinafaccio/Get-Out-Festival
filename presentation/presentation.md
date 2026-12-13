---
title: GET OUT! festival
subtitle: Parco Lambro, Milan · September 2027
author: Martina
---

# Web Presentation

- **What project did I do?** The website for **GET OUT! festival**, a free music and cultural festival at Parco Lambro in Milan (September 2027), organized by **GazaFreestyle**.
- **Why did I choose this?** A friend of mine made up this project that will probably be realised by September 2027. That's why I took the opportunity to make her project my final work for this class.

---

# STEP 1 · Creating the repository

- Created the **GitHub** repository Get-Out-Festival to track my work step by step through commits.

---

# STEP 2 · Preparing the landing page

- Created **index.html** for the landing page and divided it by topic.
- Created **mystyle.css** to style the page (colors and fonts chosen inspired by the logo).
- I already had the festival logo, designed by a friend of mine: I used an app to make the background transparent and placed it on the page, just like I did with *Minerva* in the *MACOM* project.
- I had already created the imgs folder, where I put all the images, the logo, and the video I used for this project.

---

# STEP 3 · Dropdown menu and new files

- Created the dropdown menu **script.js**, which served as the base for the next files.
- Created the other HTML files of the website.
- Fixed and adjusted the landing page layout.

---

# STEP 4 · Internal pages

- Built the internal pages and connected them to **mystyle.css**.

---

# STEP 5 · Line-up and landing page

- Created the **Line-up** page **program.html**.
- Fixed the landing page (including the blurred background video **festival.mp4** behind the logo).

---

# STEP 6 · About page

- Created the **About** page **about.html** about GazaFreestyle and the spaces involved in Milan.

---

# STEP 7 · Registration page

- Created the **Registration** page **registration.html** with the form.

---

# Landing Page **index.html**

- **Header & Navigation**: built with a yellow **header** containing the transparent logo and a dropdown <nav> controlled by **script.js** to link all pages.
- **Hero Section**: used a video tag festival.mp4, set to autoplay loop muted, positioned in the background (position: absolute, z-index: 0) with filter: blur() and transform: scale() in CSS so the logo and call-to-action button stay sharp on top.
- **Content Sections**: divided the page into <section> blocks separated by 2px solid borders, using a three-card layout (display: flex / grid) to present the festival overview and location.

---

# Line-up **program.html**

- **Structure**: reused the same <header>, <footer>, and mystyle.css` to keep the layout consistent with the homepage.
- **Line-up Poster**: inserted the fake line-up image inside a styled container with sharp borders (border-radius and 2px outline).
- **Info Cards**: built a three-card section below the poster to explain how the festival works, matching the color palette (#ffff00, #ff00a9, #3300d1).

---

# About us **about.html**

- **Layout**: structured with clean text blocks and framed images on a light background (#fffdf7) to keep longer paragraphs easy to read.
- **Links & Typography**: paired Permanent Marker for section headings with Space Grotesk for body text, adding external <a> links styled with the festival colors.

---

# Where to register **registration.html**

- **Background Effect**: applied a ::before pseudo-element on <main class="registration-page"> with palco.jpeg and filter: blur(), keeping the form container above it via z-index: 1.
- **Form Structure**: built a vertical <form> inside a centered pink box (registration-box, max-width: 520px), setting label and input to display: block; width: 100% so the fields stack cleanly above the yellow submit <button>.
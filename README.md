# Interactive Portfolio Website

## Project Overview

This is a beginner-friendly interactive portfolio website built with plain HTML, CSS, and JavaScript. It demonstrates common front-end concepts such as DOM manipulation, event handling, responsive styling, and use of localStorage.

## Features
- Responsive layout using Flexbox and CSS Grid
- Dark / Light mode toggle with preference saved in `localStorage`
- Image gallery slider with previous/next buttons
- To-Do list: add/remove tasks persisted to `localStorage`
- Contact form with client-side validation and inline error messages
- Show/Hide About section

## Setup Instructions
1. Clone or download this folder.
2. Open `index.html` in your browser (double-click or use `file://` URL).

There is no build step; the project runs by opening `index.html`.

## Folder Structure

- portfolio-project/
  - index.html
  - style.css
  - script.js
  - images/ (contains small SVG placeholders)

## JavaScript Concepts Used
- Variables: storing DOM references and state
- Functions: reusable pieces of logic (e.g., `showImage`, `addTask`)
- Arrays: storing the to-do `tasks` and the `images` list
- DOM manipulation: `document.getElementById`, `createElement`, `classList`
- Event listeners: `addEventListener` for clicks, submit, and keypress
- Local Storage: persisting dark mode preference and tasks

## Screenshots

Add screenshots here after opening the project in your browser.

## Testing Examples

- Toggle dark mode and refresh to confirm preference persists.
- Add tasks to the To-Do and refresh to see them remain.
- Try submitting the contact form with invalid inputs to see inline errors.

---

This project is intentionally simple for learning purposes. Feel free to extend it!

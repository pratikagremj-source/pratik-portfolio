# Pratik Agre — Creator portfolio

A 4-page portfolio website: Home, About, Work and Contact.

## What's inside

- `index.html`, `about.html`, `work.html`, `contact.html`: the four pages
- `css/style.css`: all the design (dark theme, Playfair Display and Inter fonts)
- `js/main.js`: the scroll film, animations, project list, project pop-ups and contact form
- `frames/`: the 238 frames of the opening scroll film (frame_001.jpg to frame_238.jpg)
- `img/`: project thumbnails (wedding film, reels, Mata Anusaya, Anulee Organics)

## Editing projects

All projects are in `js/main.js`, in the list that starts with `const P = [`.
Each project has a title (`t`), image (`img`), video link (`url`), category (`c`),
year (`y`), tile size (`s`), description (`d`), role (`r`) and tools (`tools`).

## Running it

Plain HTML, CSS and JavaScript. Nothing needs installing or building.
Open `index.html` in a browser, or upload the whole folder to any static host
(GitHub Pages, Netlify, Vercel, Firebase Hosting).

## Contact form

The form checks what's typed and shows a thank-you message, but it isn't connected
to an inbox yet. Connect it to a service like Formspree or Netlify Forms to receive messages.

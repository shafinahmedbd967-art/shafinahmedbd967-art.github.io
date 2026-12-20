# Shafin Ahmed · Portfolio

Personal portfolio: projects, skills, the learning journey, certificates and events.

**Live:** https://shafinahmedbd967-art.github.io

## Updating it

All content lives in **`js/data.js`**. You don't need to touch the HTML, CSS or the rest of the JavaScript.

| To add… | Do this in `js/data.js` |
|---|---|
| A project | Copy an entry in `projects`, change it. Put a screenshot in `img/projects/` and set `image`. `featured: true` makes it a large card. |
| A certificate | Save the image as `img/certs/<name>.webp` (and a small `<name>-sm.webp`), then add an entry in `certificates` with `kind: "course"` and `image: "<name>"`. |
| An event or contest | Same as a certificate, with `kind: "event"` and a `type` such as `"Hackathon"`. |
| A skill | Add to `skills` with `level` 1 (learning), 2 (comfortable) or 3 (confident). |
| A new area (e.g. Cybersecurity) | Add it to `areas`, then use its key in the `areas` list of any item. A filter chip appears automatically. |
| Your email, CV or Instagram | Fill in `email`, `cv`, or uncomment the Instagram line under `links`. |

Empty sections are hidden automatically, and the journey timeline is built from projects, certificates, events and `milestones`.

## Running locally

Open `index.html` in a browser, or use the VS Code **Live Server** extension. No build step.

## Built with

HTML, CSS and vanilla JavaScript. Fonts: Fraunces, Figtree and JetBrains Mono (SIL Open Font License, bundled in `fonts/`).

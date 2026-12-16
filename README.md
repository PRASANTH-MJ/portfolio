# Prasanth J, cinematic portfolio

Plain HTML, CSS and JavaScript. No build step: open `index.html`, or upload the folder to any web host.

- **Edit text, links, projects, years, tools:** `js/content.js`
- **Contact heading and the line on the first screen:** `index.html`
- **Colours:** the `:root` line in `css/style.css`; the light in each scene is `MIX` in `js/main.js`
- **Change the photos:** run `swift tools/matte.swift photo.png matte.png` on each photo, then `python tools/build_people.py`
  (usage is at the top of the script; needs Pillow and numpy). The crop and wall values suit the current photos.

Upload `index.html`, `css`, `js` and `assets`. `tools` is not needed online.

Fonts: Anton, Barlow Condensed, Bodoni Moda (SIL Open Font License). Icons: Simple Icons (CC0).
Visual style inspired by github.com/gireeshkumarreddy/cinematic-portofilo; code and artwork here are original.

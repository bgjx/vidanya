# Quick deploy: Anya proposal site

Open `index.html` in a browser or run a simple static server:

```bash
# from the project folder
python3 -m http.server 8000
# then open http://localhost:8000
```

To deploy on GitHub Pages, push this repository's contents to a branch (e.g. `main`) and enable Pages from the repository settings.

Files:
- `index.html` — main page
- `styles.css` — styling and animations
- `script.js` — balloons and modal interactions
- `assets/placeholder.svg` — replace with the photo you want shown in the modal
- `assets/prince-the-most-beautiful-girl-in-the-world-placeholder.mp3` — placeholder audio file for background music

Notes:
- Balloons labeled NO will jump away on hover and float up when clicked.
- Click YES to reveal the congratulatory modal with falling flowers.

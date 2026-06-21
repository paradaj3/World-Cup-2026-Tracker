# 2026 FIFA World Cup Tracker

Static World Cup 2026 prediction tracker based on the attached PDF style.

## Files

- `index.html` - page structure
- `styles.css` - PDF-inspired visual design and print layout
- `script.js` - score entry, standings, tiebreakers, bracket, local saving

## Use Locally

Open `index.html` in your browser, or serve this folder with any static web server.

Progress is saved in your browser's local storage, so predictions stay on the same device and browser until you reset them or clear site data.

## GitHub Pages Hosting

1. Create a new GitHub repository.
2. Upload `index.html`, `styles.css`, `script.js`, and this `README.md` to the root of the repository.
3. In GitHub, open the repository settings.
4. Go to **Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the `main` branch and `/root` folder.
7. Save.
8. GitHub will publish the site at a URL like `https://your-username.github.io/your-repo-name/`.

## Notes

- The Group K final matches use the corrected tournament schedule: Colombia vs Portugal and DR Congo vs Uzbekistan.
- Fair play deductions are optional because card data cannot be calculated from match scores alone.
- If a knockout match ends tied, choose the penalty winner from the selector that appears.
- The tracker uses emoji flags so it remains a simple static site with no image hosting requirements.

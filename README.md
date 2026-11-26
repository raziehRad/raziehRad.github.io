# Razie Rad | Unity Game Developer Portfolio

A static portfolio built with HTML, CSS, and vanilla JavaScript. Featured projects are Lumina Grove and Never Stop.

## Preview locally

1. Open PowerShell in the project folder.
2. Start a local server with Python 3.

   ```powershell
   python -m http.server 8000 --bind 127.0.0.1
   ```

   On Windows, `py -3 -m http.server 8000 --bind 127.0.0.1` also works if the Python launcher is available.

3. Open [the homepage](http://127.0.0.1:8000/) or [the Lumina Grove page](http://127.0.0.1:8000/projects/lumina-grove/).
4. Refresh after editing files. Press `Ctrl+C` in PowerShell to stop the server.

The project uses relative URLs, which work from a GitHub Pages repository subpath. It requires no build step.

## Add a game project

1. Add an entry to `data/projects.js`. Choose a unique lowercase slug with hyphens and set `featured: true` to show its card on the homepage.
2. Copy `projects/lumina-grove/index.html` to `projects/<project-slug>/index.html`. Update the HTML title, description, `data-project-detail` slug, and fallback source link.
3. Put the original icon and gameplay screenshots in `assets/images/projects/<project-slug>/`. Set `icon` to the site-relative path to `icon.png` and add each screenshot as a `{ path, alt }` object in `screenshots`. Leave the array empty until authentic gameplay screenshots are available.
4. Set `githubUrl` to the source repository. Set `storeUrl`, `playUrl`, and `videoUrl` when official destinations are available. A `null` value keeps that button hidden.
5. Open the homepage and follow the new card to verify the project page and fullscreen screenshot previews.

## Replace portfolio placeholders

- To update the profile avatar, replace the image in `assets/images/profile/` and update its path, dimensions, and alt text in `index.html`.
- To update the English CV, replace `assets/documents/cv.pdf`. Both download buttons point to that file.
- Store favicon and interface icons in `assets/icons/`.

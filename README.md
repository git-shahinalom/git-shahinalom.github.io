# Md. Shahin — Advanced Tech Portfolio

## Files
- `index.html` — page content, SEO metadata and structured data
- `style.css` — responsive dark/light theme and visual styling
- `script.js` — navigation, theme switch, reveal animation, project filters and email-compose form
- `profile.jpg` — copy your existing profile photo into this folder
- `cv.pdf` — copy your latest CV into this folder (or update the download link in `index.html`)

## Deploy to GitHub Pages
1. Download and extract this ZIP.
2. Copy your existing `profile.jpg` into the project root.
3. Copy your latest CV PDF as `cv.pdf`.
4. Review the content and links in `index.html`.
5. Upload/replace `index.html`, `style.css`, and `script.js` in the repository:
   `https://github.com/git-shahinalom/git-shahinalom.github.io`
6. Commit the changes to the publishing branch (usually `main`).
7. Open `https://git-shahinalom.github.io/` and hard-refresh with `Ctrl + F5`.

## Important configuration
- The contact form uses `mailto:`. It opens the visitor's email app; it does not silently submit to a server. To receive messages through a hosted form endpoint, connect a provider such as Formspree and replace the form handler.
- Google Analytics is not enabled by default. If you use GA4, add your own Measurement ID and its official script. Do not use a placeholder ID.
- The CV download expects `cv.pdf` in the project root.
- The hero photo expects `profile.jpg` in the project root.
- GitHub links are real links to the known repositories/profile. The UniFiControl and VM Hosting cards currently link to the GitHub profile because a dedicated public repository URL was not supplied.
- The Proxmox topology uses the IP addresses and VM roles supplied for the lab. The app's web workload is VM 101 and its MySQL database is VM 103; the other VMs are separate lab services.

## Before publishing
Check spelling, confirm the experience dates and project status, test every link, and ensure the public CV does not expose information you do not want public.

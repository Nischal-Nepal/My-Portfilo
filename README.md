# Nischal Nepal — Cybersecurity Portfolio

A responsive, single-page portfolio built with semantic HTML, CSS, and vanilla JavaScript. The site uses Font Awesome and Google Fonts from their CDNs; it does not use a JavaScript or CSS framework.

## Project files

```text
index.html
style.css
script.js
My-Pic.png
assets/
  icons/
    favicon.svg
  resume.txt
```

## Run locally

You can open `index.html` directly in a browser. For a local HTTP server, open PowerShell in the project folder and run:

```powershell
python -m http.server 8000
```

Then visit <http://localhost:8000>. Press `Ctrl+C` in PowerShell to stop the server.

## Personalize before publishing

- Replace `My-Pic.png` with a profile image you are comfortable publishing. Update its `alt` text and the Open Graph image in `index.html` if you change the filename.
- Edit `assets/resume.txt` with verified dates, institutions, course details, and project links. It is a plain-text CV download; replace it with a PDF and update the link in `index.html` if preferred.
- Add the OSINT website's confirmed features, technology stack, repository URL, and live demo URL to its project card.
- Add a repository URL to the keylogger study only if it is your verified project and its public content is safe. Keep it explicitly limited to authorized educational labs and defensive learning.
- Add tools to Hands-on Experience or Currently Learning only when that status is accurate. The current tool list is presented as areas of interest, not a proficiency claim.
- Add certificate details only when you can verify the official credential and date. The Deerwalk Institution cybersecurity course is listed as a completed course, not an additional certification.
- Public social profiles are included. No phone number, home address, or email address is published.

## Contact form setup (Formspree)

The form is intentionally not connected until you configure your own endpoint:

1. Create a form with [Formspree](https://formspree.io/) and complete its verification steps.
2. Copy the HTTPS endpoint assigned to your form, such as `https://formspree.io/f/your-form-id`.
3. In `index.html`, add the endpoint to the contact form's `data-endpoint` attribute:

   ```html
   <form class="contact-form" data-endpoint="https://formspree.io/f/your-form-id" data-reveal>
   ```

4. Submit a test message and verify it arrives through your Formspree account.

The form posts the visitor's name, email, and message to that endpoint. Until configured, it explains that it is not connected and points visitors to LinkedIn. Never put private keys or secret tokens in this public repository.

## GitHub repository setup

1. Create a new empty repository on GitHub (or use your existing portfolio repository).
2. From this project folder, initialize Git if needed and add the remote:

   ```powershell
   git init
   git add index.html style.css script.js README.md My-Pic.png assets
   git commit -m "Build cybersecurity portfolio"
   git branch -M main
   git remote add origin https://github.com/Nischal-Nepal/REPOSITORY-NAME.git
   git push -u origin main
   ```

3. Replace `REPOSITORY-NAME` with the actual repository name. If this folder is already connected to GitHub, verify the remote with `git remote -v` instead of adding another one.

## GitHub Pages deployment

1. Push the site files to the repository's `main` branch.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and the repository root (`/`), then save.
5. Wait for the Pages deployment to finish and open the published URL shown in the Pages settings.
6. Test navigation, theme persistence, filtering, image loading, CV download, social links, and the configured contact form on the deployed site.

Google Fonts and Font Awesome require a network connection. The core page remains readable without the optional scroll animations; the contact form requires a configured Formspree endpoint to deliver messages.

# Nischal Nepal — Cybersecurity Portfolio

A responsive, single-page cybersecurity researcher portfolio built with semantic HTML, modern CSS, and vanilla JavaScript. Designed with a dark hacker-inspired aesthetic, authentic official technology logos stored locally, and zero build-step frameworks.

## Project Structure

```text
.
├── .gitignore
├── index.html
├── resume.html
├── README.md
└── assets/
    ├── css/
    │   ├── style.css
    │   └── resume.css
    ├── js/
    │   └── script.js
    ├── images/
    │   └── profile.png
    ├── icons/
    │   ├── favicon.svg
    │   └── tools/          # Authentic SVG logos (Devicon, Simple Icons, Kali Linux Tools)
    └── docs/
        └── resume.txt
```

## Run Locally

Open a terminal in the project folder and start a simple local HTTP server:

```powershell
python -m http.server 8000
```

Then visit <http://localhost:8000>. Press `Ctrl+C` to stop the server.

## Customization Checklist

- **Profile photo:** Replace `assets/images/profile.png` with a new transparent or studio portrait if desired. Update `alt` text and Open Graph image URLs in `index.html` if you rename it.
- **Resume / CV:** Update `assets/docs/resume.txt` with verified details or replace it with a PDF.
- **Projects:** Add confirmed tech stacks, verified repository URLs, or live demo links to the project cards in `index.html` as you complete them. Keep authorized-lab disclaimers on educational security projects.
- **Tools & skills:** Move tools between *Currently Learning*, *Explored in Labs*, and *Core Foundation* honestly as your hands-on experience grows.

## Contact Form Setup (Formspree)

The contact form stays safely disconnected until you configure your own Formspree endpoint:

1. Create a form on [Formspree](https://formspree.io/).
2. Copy the HTTPS endpoint URL (e.g., `https://formspree.io/f/your-form-id`).
3. Add it to the `data-endpoint` attribute on `<form class="contact-form">` in `index.html`.
4. Submit a test message to verify delivery.

Never commit private API keys or secrets to a public repository.

## GitHub Pages Deployment

1. Push the repository to the `main` branch on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch** → `main` / `/ (root)`.
4. Save and verify the published site, navigation, theme toggle, project filters, tool logos, and mobile menu.

## Attribution & Icon Usage

Technology and security-tool logos are authentic SVGs sourced from [Devicon](https://devicon.dev/), [Simple Icons](https://simpleicons.org/), and [Kali Linux Tools](https://www.kali.org/tools/). Logos are used solely to identify technologies, environments, and tools referenced in learning—no official affiliation, sponsorship, or certification is implied.

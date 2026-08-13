# DevOps Engineer CV Template - Project Context

## Project Overview

This is a professional, responsive CV website built for **Rafael Guzmán**, hosted at `rafagval.es` and deployed via GitHub Pages (CNAME). The site is generated as static HTML from JSON data using a Python/Jinja2 build pipeline, and includes downloadable PDF versions of the CV in Spanish and English.

## Architecture & Technologies

- **Python + Jinja2**: Static HTML generation (`generate_static.py`)
- **JSON data files**: `data/cv-data.json` (content) and `data/translations.json` (i18n labels)
- **Bootstrap 5**: Responsive framework
- **Font Awesome**: Icons
- **CSS3**: Custom properties (`colors.css`), Flexbox, Grid
- **Chromium headless**: PDF generation (`build-pdfs.sh`)
- **Minimal JavaScript** on generated pages: content is rendered at build time and Bootstrap JS only controls the responsive menu

## Project Structure

```
├── index.html              # Bilingual language landing page
├── pdf-template.html       # PDF view shell (fetches JSON via HTTP)
├── templates/              # Jinja2 templates (main.j2 + section partials)
│   ├── main.j2             # Main layout (head, meta/OG tags, includes)
│   └── partials/
│       ├── navbar.html     # Navigation bar
│       ├── hero.html       # Hero section with social buttons
│       ├── about.html      # Summary
│       ├── skills.html     # Skills grouped by category (chips)
│       ├── experience.html # Experience timeline
│       ├── projects.html   # Projects
│       ├── education.html  # Education
│       ├── certifications.html # Certifications
│       ├── contact.html    # Contact section
│       └── footer.html     # Footer with dynamic year
├── generate_static.py      # Build script: JSON data -> static HTML
├── build-static.sh         # Wrapper around generate_static.py
├── build-pdfs.sh           # Renders pdf-template.html -> data/*.pdf
├── serve.sh                # Local development server script
├── en/ es/                 # Generated output (html + assets copies)
└── assets/
    ├── css/
    │   ├── style.css        # Custom DevOps-themed styles
    │   ├── colors.css       # Color palette variables
    │   ├── landing.css      # Language landing page styles
    │   └── pdf.css          # PDF screen and print styles
    └── js/
        └── pdf/
            ├── model.js     # PDF data loading and language selection
            ├── view.js      # PDF DOM rendering
            └── controller.js # PDF application bootstrap
```

## Key Features

- **Internationalization**: Full English and Spanish support generated from one data file
- **Senior-oriented content**: bullets with professional icons, no "learner" language, no skill proficiency colors
- **Tech stack chips**: skills grouped by category (Systems, Infrastructure, Programming Languages, Version Control)
- **Projects**: technical project cards with highlights, technologies and external links
- **SEO ready**: canonical, Open Graph and Twitter meta tags
- **PDF export**: `build-pdfs.sh` renders `pdf-template.html` for each language with Chromium headless
- **PDF MVC**: JSON model, modular DOM view and controller with loading/error state

## Data Structure

```json
{
  "shared": {
    "personal": { "name", "email", "phone", "linkedin", "github", "website", "profileImage" },
    "skills": [{ "name", "category" }, ...],
    "certifications": [{ "name", "issuer", "date", "credentialId", "logo" }, ...]
  },
  "en": { "personal", "summary", "experience", "education", "projects" },
  "es": { "personal", "summary", "experience", "education", "projects" }
}
```

Experience bullets follow the schema `{"icon": "<font-awesome-name>", "text": "..."}` (e.g. `fa-server`, `fa-code-branch`, `fa-robot`), rendered by `templates/partials/experience.html` and `assets/js/pdf/view.js`.

## Building and Running

### Local Development
```bash
./serve.sh            # Default port 8000
./serve.sh 3000       # Custom port
```

### Regenerate the static site
```bash
./build-static.sh     # Runs python3 generate_static.py
```

### Regenerate the PDFs
Requires a local server (the PDF template fetches JSON via HTTP) and Chromium:
```bash
./build-pdfs.sh       # Serves on port 8765 if needed, then renders data/CV-rafael-guzman-{es,en}.pdf
```

### Deployment
- **GitHub Pages**: push to the repository; Pages serves `en/` (`es/`) at `https://www.rafagval.es/{lang}/`
- Custom domain via `CNAME`

## Development Conventions

- Content only goes in `data/*.json`; templates and `generate_static.py` handle rendering
- Category icons for skills are defined in `SKILL_CATEGORY_ICONS` in `generate_static.py`
- Footer year is generated dynamically (`footer_year`), never hardcoded
- After editing data or templates, run `./build-static.sh` and commit the generated `en/`/`es/` output

## Special Files

- **CNAME**: Configured for custom domain `rafagval.es`
- **pdf-template.html**: PDF rendering view (requires HTTP, not file://)
- **assets/js/pdf/**: PDF model, view and controller modules
- **README-PDF-TEMPLATE.md**: Documentation for the PDF template features

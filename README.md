# Ankit Thakur · Developer Portfolio

**A static site showcasing my applied AI, Python, and software development work.**

[Visit the live portfolio](https://thakur-ankit-portfolio.netlify.app/) · [Selected projects](https://thakur-ankit-portfolio.netlify.app/#work) · [Run locally](#run-locally)

## Project gallery

| Explainable AI for Healthcare | SwasthyaSathi |
| --- | --- |
| ![Streamlit healthcare prototype home screen](./assets/images/projects/XAI.png) | ![SwasthyaSathi Flask app symptom input screen](./assets/images/projects/Swasthyasathi.png) |
| Streamlit research app with per-prediction SHAP explanations. | Flask prototype that runs a selected classifier on sample symptom inputs. |

*Screenshots of the projects featured on the site.*

## How the site works

```mermaid
flowchart LR
    A["projects.json"] --> B["projects.js renders the cards"] --> C["Visitors open a demo or source repo"]
```

The homepage starts with selected work and internship experience. JavaScript loads the project list from `projects/projects.json` and builds the project cards. Each card links to the demo or source code when available. The site is served as static HTML, CSS, and JavaScript on Netlify.

## Run locally

From the repository root, start a local web server (Python 3):

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). Serve the site rather than opening `index.html` directly: the project cards load their data over HTTP.

## Repository structure

- `index.html`: homepage and section layout
- `projects/projects.json`: project descriptions, images, and links
- `skills.json`: skills displayed on the homepage
- `assets/css/` and `assets/js/`: styling and client-side interactions
- `projects/` and `experience/`: dedicated pages

The site uses HTML, CSS, and JavaScript with no required build step. The live deployment is hosted on Netlify.

# Ankit Thakur · Developer Portfolio

A static portfolio for my applied AI, Python, and software development work. It includes selected projects, internship experience, skills, education, and certifications.

**Live site:** [thakur-ankit-portfolio.netlify.app](https://thakur-ankit-portfolio.netlify.app/)

## Quick tour

Start at **Selected Projects** for examples of model evaluation and Python application work. Then open **Experience** for the C#, ASP.NET Web Forms, and SQL Server work from my internship. The resume and contact links are available on the homepage.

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

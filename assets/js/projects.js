/* Shared by the home and projects pages. */
async function renderPortfolioProjects(container, limit = Infinity) {
    try {
        const response = await fetch('/projects/projects.json');
        if (!response.ok) throw new Error('Project data unavailable');
        const projects = await response.json();

        container.replaceChildren(...projects.slice(0, limit).map(project => {
            const card = document.createElement('article');
            card.className = 'portfolio-project';
            if (project.image) {
                const image = document.createElement('img');
                image.src = '/assets/images/projects/' + encodeURIComponent(project.image) + '.png';
                image.alt = '';
                image.loading = 'lazy';
                card.append(image);
            }
            const body = document.createElement('div');
            body.className = 'project-body';
            const title = document.createElement('h3');
            title.textContent = project.name;
            const description = document.createElement('p');
            description.textContent = project.desc;
            body.append(title, description);
            const links = document.createElement('div');
            links.className = 'project-links';
            for (const [key, label] of [['view', 'View project'], ['code', 'Source code']]) {
                if (!project.links?.[key]) continue;
                const url = new URL(project.links[key]);
                if (url.protocol !== 'https:') continue;
                const link = document.createElement('a');
                link.href = url.href;
                link.textContent = label;
                link.setAttribute('aria-label', label + ': ' + project.name);
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                links.append(link);
            }
            if (links.childElementCount) body.append(links);
            card.append(body);
            return card;
        }));
    } catch {
        const message = document.createElement('p');
        message.className = 'project-fallback';
        message.textContent = 'Projects could not load. ';
        const github = document.createElement('a');
        github.href = 'https://github.com/Ankitthakur2025';
        github.textContent = 'Browse Ankit’s GitHub profile';
        message.append(github);
        container.replaceChildren(message);
    }
}

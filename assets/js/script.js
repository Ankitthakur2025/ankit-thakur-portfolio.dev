const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    const button = contactForm.querySelector('button[type="submit"]');
    const status = document.getElementById('contact-status');
    button.disabled = true;
    status.textContent = 'Sending…';
    try {
        const formData = new FormData(contactForm);
        formData.append('access_key', '42242b86-83af-44f0-bcf7-f889dd88e300');
        const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData });
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error('Message not sent');
        contactForm.reset();
        status.textContent = 'Message sent.';
    } catch {
        status.textContent = 'Could not send the message. Please email me directly.';
    } finally {
        button.disabled = false;
    }
});

function showSkills(skills) {
    let skillsContainer = document.getElementById("skillsContainer");
    let skillHTML = "";
    skills.forEach(skill => {
        skillHTML += `
        <div class="bar">
              <div class="info">
                <img src="${skill.icon}" alt="" />
                <span>${skill.name}</span>
              </div>
            </div>`
    });
    skillsContainer.innerHTML = skillHTML;
}

fetch('/skills.json')
    .then(response => {
        if (!response.ok) throw new Error('Skills unavailable');
        return response.json();
    })
    .then(showSkills)
    .catch(() => {
        document.getElementById('skillsContainer').textContent = 'C#, ASP.NET Web Forms, SQL Server, Python, TensorFlow, OpenCV, Flask and Git';
    });
renderPortfolioProjects(document.querySelector('#work .box-container'), 4);

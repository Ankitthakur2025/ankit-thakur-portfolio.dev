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

// <!-- tilt js effect starts -->
window.VanillaTilt?.init(document.querySelectorAll(".tilt"), {
    max: 15,
});
// <!-- tilt js effect ends -->


// pre loader start
// function loader() {
//     document.querySelector('.loader-container').classList.add('fade-out');
// }
// function fadeOut() {
//     setInterval(loader, 500);
// }
// window.onload = fadeOut;
// pre loader end

/* ===== SCROLL REVEAL ANIMATION ===== */
const srtop = window.ScrollReveal?.({
    origin: 'top',
    distance: '80px',
    duration: 1000,
    reset: true
});

/* SCROLL HOME */
srtop?.reveal('.home .content h3', { delay: 200 });
srtop?.reveal('.home .content p', { delay: 200 });
srtop?.reveal('.home .content .btn', { delay: 200 });

srtop?.reveal('.home .image', { delay: 400 });
srtop?.reveal('.home .linkedin', { interval: 600 });
srtop?.reveal('.home .github', { interval: 800 });
srtop?.reveal('.home .twitter', { interval: 1000 });


/* SCROLL ABOUT */
srtop?.reveal('.about .content h3', { delay: 200 });
srtop?.reveal('.about .content .tag', { delay: 200 });
srtop?.reveal('.about .content p', { delay: 200 });
srtop?.reveal('.about .content .box-container', { delay: 200 });
srtop?.reveal('.about .content .resumebtn', { delay: 200 });


/* SCROLL SKILLS */
srtop?.reveal('.skills .container', { interval: 200 });
srtop?.reveal('.skills .container .bar', { delay: 400 });

/* SCROLL EDUCATION */
srtop?.reveal('.education .box', { interval: 200 });

/* SCROLL PROJECTS */
srtop?.reveal('.work .box', { interval: 200 });

/* SCROLL EXPERIENCE */
srtop?.reveal('.experience .timeline', { delay: 400 });
srtop?.reveal('.experience .timeline .container', { interval: 400 });

/* SCROLL CONTACT */
srtop?.reveal('.contact .container', { delay: 400 });
srtop?.reveal('.contact .container .form-group', { delay: 400 });

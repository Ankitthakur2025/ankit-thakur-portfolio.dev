/* ===== SCROLL REVEAL ANIMATION ===== */
const srtop = window.ScrollReveal?.({
    origin: 'top',
    distance: '80px',
    duration: 1000,
    reset: true
});

/* SCROLL EXPERIENCE */
srtop?.reveal('.experience .timeline',{delay: 400});
srtop?.reveal('.experience .timeline .container',{interval: 400});

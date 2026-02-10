// Lottie placeholders
const buds = lottie.loadAnimation({
    container: document.getElementById('buds'),
    renderer: 'svg',
    loop: false,
    autoplay: false,
    path: 'animations/buds.json'
});

const blooms = lottie.loadAnimation({
    container: document.getElementById('blooms'),
    renderer: 'svg',
    loop: false,
    autoplay: false,
    path: 'animations/blooms.json'
});

const petals = lottie.loadAnimation({
    container: document.getElementById('petals'),
    renderer: 'svg',
    loop: false,
    autoplay: false,
    path: 'animations/petals.json'
});

// Scroll-triggered animation
window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + window.innerHeight;
    const scrollHeight = document.body.scrollHeight;

    // Trigger buds at 10% scroll
    if(scrollPos > scrollHeight * 0.1) buds.play();
    // Trigger blooms at 50% scroll
    if(scrollPos > scrollHeight * 0.5) blooms.play();
    // Trigger petals at 90% scroll
    if(scrollPos > scrollHeight * 0.9) petals.play();
});

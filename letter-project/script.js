const lottieConfig = {
    renderer: 'svg',
    loop: false,
    autoplay: false
};

const buds = lottie.loadAnimation({
    ...lottieConfig,
    container: document.getElementById('buds'),
    path: 'animations/buds.json'
});

const blooms = lottie.loadAnimation({
    ...lottieConfig,
    container: document.getElementById('blooms'),
    path: 'animations/blooms2.json'
});

const petals = lottie.loadAnimation({
    ...lottieConfig,
    container: document.getElementById('petals'),
    path: 'animations/petals.json'
});

const bouquet = lottie.loadAnimation({
    renderer: 'svg',
    loop: true,
    autoplay: false,
    container: document.getElementById('bouquet'),
    path: 'animations/blooms3.json'
});

function createFlowerBeds() {
    document.querySelectorAll('.flower-garden').forEach((garden, gardenIndex) => {
        const count = 8 + gardenIndex * 2;
        for (let i = 0; i < count; i += 1) {
            const flower = document.createElement('div');
            flower.className = 'flower';
            flower.style.transitionDelay = `${i * 0.08}s`;
            garden.appendChild(flower);
        }
    });
}

function bloomVisibleFlowers() {
    document.querySelectorAll('.chapter').forEach((chapter) => {
        const rect = chapter.getBoundingClientRect();
        const entersView = rect.top < window.innerHeight * 0.85;
        if (entersView) {
            chapter.querySelectorAll('.flower').forEach((flower) => {
                flower.classList.add('bloom');
            });
        }
    });
}

function playScrollAnimations(progress) {
    if (progress > 0.2) buds.play();
    if (progress > 0.5) blooms.play();
    if (progress > 0.75) petals.play();
}

const modal = document.getElementById('valentine-modal');
const response = document.getElementById('response');
let modalShown = false;

function maybeShowModal(progress) {
    if (progress > 0.92 && !modalShown) {
        modalShown = true;
        modal.classList.add('show');
        modal.setAttribute('aria-hidden', 'false');
        bouquet.play();
    }
}

window.addEventListener('scroll', () => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

    bloomVisibleFlowers();
    playScrollAnimations(progress);
    maybeShowModal(progress);
});

document.getElementById('yes-btn').addEventListener('click', () => {
    response.textContent = 'Best answer ever. I cannot wait for our Valentine date! 💘';
});

document.getElementById('sweet-btn').addEventListener('click', () => {
    response.textContent = 'Another flower just bloomed for you… now say yes? 🌸';
});

createFlowerBeds();
bloomVisibleFlowers();

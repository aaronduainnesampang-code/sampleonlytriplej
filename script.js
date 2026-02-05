/* ================= IMAGE ZOOM & PREVIEW ================= */
document.querySelectorAll('.product-card img').forEach(img => {
    img.addEventListener('click', () => {
        const overlay = document.createElement('div');
        overlay.className = 'img-preview-overlay';

        const previewImg = document.createElement('img');
        previewImg.src = img.src;

        overlay.appendChild(previewImg);
        document.body.appendChild(overlay);

        setTimeout(() => overlay.classList.add('active'), 10);

        // Close on click
        overlay.addEventListener('click', () => closePreview(overlay));

        // Close on ESC
        document.addEventListener('keydown', function escClose(e) {
            if (e.key === 'Escape') {
                closePreview(overlay);
                document.removeEventListener('keydown', escClose);
            }
        });

        // Double click / tap zoom
        previewImg.addEventListener('dblclick', e => {
            e.stopPropagation();
            previewImg.classList.toggle('zoomed');
        });
    });
});

function closePreview(overlay) {
    overlay.classList.remove('active');
    setTimeout(() => overlay.remove(), 300);
}

/* ================= SCROLL ANIMATIONS ================= */
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.product-card, .about h2, .about p').forEach(el => {
    observer.observe(el);
});

/* ================= HEADER HIDE / SHOW ON SCROLL ================= */
let lastScroll = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll && currentScroll > 120) {
        header.style.transform = 'translateY(-100%)';
    } else {
        header.style.transform = 'translateY(0)';
    }

    lastScroll = currentScroll;
});

/* ================= SMOOTH HORIZONTAL SCROLL (MOUSE + TOUCH) ================= */
const productGrid = document.querySelector('.product-grid');

let isDown = false;
let startX;
let scrollLeft;

productGrid.style.cursor = 'grab';

productGrid.addEventListener('mousedown', e => {
    isDown = true;
    productGrid.style.cursor = 'grabbing';
    startX = e.pageX - productGrid.offsetLeft;
    scrollLeft = productGrid.scrollLeft;
});

productGrid.addEventListener('mouseleave', stopDrag);
productGrid.addEventListener('mouseup', stopDrag);

function stopDrag() {
    isDown = false;
    productGrid.style.cursor = 'grab';
}

productGrid.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - productGrid.offsetLeft;
    const walk = (x - startX) * 1.5;
    productGrid.scrollLeft = scrollLeft - walk;
});

/* Touch support */
let touchStartX = 0;
let touchScrollLeft = 0;

productGrid.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].pageX;
    touchScrollLeft = productGrid.scrollLeft;
});

productGrid.addEventListener('touchmove', e => {
    const x = e.touches[0].pageX;
    const walk = (x - touchStartX) * 1.2;
    productGrid.scrollLeft = touchScrollLeft - walk;
});

/* ================= SCROLL PROGRESS BAR ================= */
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / height) * 100;
    progressBar.style.width = progress + '%';
});

/* ================= IMAGE LOAD FADE-IN ================= */
document.querySelectorAll('img').forEach(img => {
    img.style.opacity = '0';
    img.addEventListener('load', () => {
        img.style.transition = 'opacity 0.6s ease';
        img.style.opacity = '1';
    });
});

/* ================= EXTRA STYLES ADDED VIA JS ================= */
const style = document.createElement('style');
style.innerHTML = `
/* Image preview */
.img-preview-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.85);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    opacity: 0;
    transition: opacity 0.3s ease;
}

.img-preview-overlay.active {
    opacity: 1;
}

.img-preview-overlay img {
    max-width: 90%;
    max-height: 90%;
    border-radius: 14px;
    box-shadow: 0 25px 60px rgba(0,0,0,0.6);
    animation: zoomIn 0.3s ease;
    transition: transform 0.3s ease;
    cursor: zoom-in;
}

.img-preview-overlay img.zoomed {
    transform: scale(1.4);
    cursor: zoom-out;
}

@keyframes zoomIn {
    from { transform: scale(0.85); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
}

/* Scroll reveal */
.product-card,
.about h2,
.about p {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.7s ease;
}

.show {
    opacity: 1;
    transform: translateY(0);
}

/* Header smooth hide */
header {
    transition: transform 0.4s ease;
}

/* Scroll progress bar */
.scroll-progress {
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(to right, #3498db, #2ecc71);
    width: 0%;
    z-index: 10000;
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
    * {
        animation: none !important;
        transition: none !important;
    }
}
`;
document.head.appendChild(style);

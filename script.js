document.addEventListener("DOMContentLoaded", () => {
    // 1. Scroll Animation (Intersection Observer)
    const faders = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            entry.target.classList.add('appear');
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // 2. Modal Toggle Logic
    const modal = document.getElementById("certModal");
    const openThumbnail = document.getElementById("openCcnaModal");
    const openBtn = document.getElementById("btnCcnaModal");
    const closeBtn = document.querySelector(".close-modal");

    const openModal = () => {
        modal.style.display = "flex";
        resetZoom();
    };

    const closeModal = () => {
        modal.style.display = "none";
    };

    if (openThumbnail) openThumbnail.addEventListener("click", openModal);
    if (openBtn) openBtn.addEventListener("click", openModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    window.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });

    // 3. Interactive Zoom Feature
    let currentScale = 1;
    const zoomContainer = document.querySelector(".img-zoom-container");
    const zoomInBtn = document.getElementById("zoomInBtn");
    const zoomOutBtn = document.getElementById("zoomOutBtn");
    const resetBtn = document.getElementById("resetZoomBtn");

    const updateZoom = () => {
        zoomContainer.style.transform = `scale(${currentScale})`;
    };

    const resetZoom = () => {
        currentScale = 1;
        updateZoom();
    };

    if (zoomInBtn) {
        zoomInBtn.addEventListener("click", () => {
            if (currentScale < 2.5) {
                currentScale += 0.25;
                updateZoom();
            }
        });
    }

    if (zoomOutBtn) {
        zoomOutBtn.addEventListener("click", () => {
            if (currentScale > 0.6) {
                currentScale -= 0.2;
                updateZoom();
            }
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener("click", resetZoom);
    }
});
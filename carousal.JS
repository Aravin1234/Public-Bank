// Image Carousel Functionality
class CarouselManager {
    constructor() {
        this.currentSlide = 0;
        this.slides = [];
        this.indicators = [];
        this.autoPlayInterval = null;
        this.isInitialized = false;
        this.init();
    }

    init() {
        const slidesContainer = document.getElementById('carouselSlides');
        if (!slidesContainer) {
            // Retry after a short delay if element not found
            setTimeout(() => this.init(), 100);
            return;
        }

        this.slides = Array.from(slidesContainer.querySelectorAll('.carousel-slide'));
        if (this.slides.length === 0) {
            setTimeout(() => this.init(), 100);
            return;
        }

        this.setupIndicators();
        this.setupControls();
        this.isInitialized = true;
        
        // Only start autoplay if home page is visible
        const homePage = document.getElementById('home');
        if (homePage && homePage.classList.contains('active')) {
            this.startAutoPlay();
        }
    }

    reinit() {
        // Reinitialize when home page becomes visible
        if (!this.isInitialized) {
            this.init();
        } else {
            // Ensure first slide is active
            if (this.slides.length > 0) {
                this.slides.forEach((slide, index) => {
                    slide.classList.toggle('active', index === this.currentSlide);
                });
            }
            // Restart autoplay
            this.startAutoPlay();
        }
    }

    setupIndicators() {
        const indicatorsContainer = document.getElementById('carouselIndicators');
        if (!indicatorsContainer) return;

        indicatorsContainer.innerHTML = '';
        this.indicators = [];

        this.slides.forEach((_, index) => {
            const indicator = document.createElement('button');
            indicator.className = `carousel-indicator ${index === 0 ? 'active' : ''}`;
            indicator.setAttribute('data-slide', index);
            indicator.addEventListener('click', () => this.goToSlide(index));
            indicatorsContainer.appendChild(indicator);
            this.indicators.push(indicator);
        });
    }

    setupControls() {
        const prevBtn = document.getElementById('carouselPrev');
        const nextBtn = document.getElementById('carouselNext');

        // Only add listeners if not already added
        if (prevBtn && !prevBtn.dataset.listenerAdded) {
            prevBtn.addEventListener('click', () => this.prevSlide());
            prevBtn.dataset.listenerAdded = 'true';
        }

        if (nextBtn && !nextBtn.dataset.listenerAdded) {
            nextBtn.addEventListener('click', () => this.nextSlide());
            nextBtn.dataset.listenerAdded = 'true';
        }

        // Pause on hover
        const carouselWrapper = document.querySelector('.carousel-wrapper');
        if (carouselWrapper && !carouselWrapper.dataset.listenerAdded) {
            carouselWrapper.addEventListener('mouseenter', () => this.stopAutoPlay());
            carouselWrapper.addEventListener('mouseleave', () => {
                const homePage = document.getElementById('home');
                if (homePage && homePage.classList.contains('active')) {
                    this.startAutoPlay();
                }
            });
            carouselWrapper.dataset.listenerAdded = 'true';
        }
    }

    goToSlide(index) {
        if (index < 0 || index >= this.slides.length || this.slides.length === 0) return;

        // Remove active class from current slide
        if (this.slides[this.currentSlide]) {
            this.slides[this.currentSlide].classList.remove('active');
        }
        if (this.indicators[this.currentSlide]) {
            this.indicators[this.currentSlide].classList.remove('active');
        }

        // Update current slide
        this.currentSlide = index;

        // Add active class to new slide
        if (this.slides[this.currentSlide]) {
            this.slides[this.currentSlide].classList.add('active');
        }
        if (this.indicators[this.currentSlide]) {
            this.indicators[this.currentSlide].classList.add('active');
        }

        // Reset auto-play timer
        this.resetAutoPlay();
    }

    nextSlide() {
        const next = (this.currentSlide + 1) % this.slides.length;
        this.goToSlide(next);
    }

    prevSlide() {
        const prev = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.goToSlide(prev);
    }

    startAutoPlay() {
        this.stopAutoPlay();
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, 5000); // Change slide every 5 seconds
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    resetAutoPlay() {
        this.stopAutoPlay();
        this.startAutoPlay();
    }
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.carouselManager = new CarouselManager();
});



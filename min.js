document.addEventListener("DOMContentLoaded", () => {
    const carousel = document.getElementById("homeCarousel");
    if (!carousel) return;

    const slides = carousel.querySelectorAll(".carousel-item");
    const indicators = carousel.querySelectorAll(".carousel-indicators button");
    const prevBtn = carousel.querySelector(".carousel-control-prev");
    const nextBtn = carousel.querySelector(".carousel-control-next");

    let currentIndex = 0;
    const intervalTime = 5000; // Change slide every 5 seconds
    let slideTimer;

    function showSlide(index) {
        // Wrap around if out of bounds
        if (index >= slides.length) {
            currentIndex = 0;
        } else if (index < 0) {
            currentIndex = slides.length - 1;
        } else {
            currentIndex = index;
        }

        // Update slides
        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentIndex);
        });

        // Update indicator buttons
        indicators.forEach((btn, i) => {
            btn.classList.toggle("active", i === currentIndex);
        });
    }

    function nextSlide() {
        showSlide(currentIndex + 1);
    }

    function prevSlide() {
        showSlide(currentIndex - 1);
    }

    function startAutoPlay() {
        stopAutoPlay();
        slideTimer = setInterval(nextSlide, intervalTime);
    }

    function stopAutoPlay() {
        clearInterval(slideTimer);
    }

    // Previous and Next button events
    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            nextSlide();
            startAutoPlay();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            prevSlide();
            startAutoPlay();
        });
    }

    // Indicator dot events
    indicators.forEach((btn, index) => {
        btn.addEventListener("click", () => {
            showSlide(index);
            startAutoPlay();
        });
    });

    // Pause auto-slide when hovering over the carousel
    carousel.addEventListener("mouseenter", stopAutoPlay);
    carousel.addEventListener("mouseleave", startAutoPlay);

    // Initialize
    showSlide(currentIndex);
    startAutoPlay();

    // Select all carousel images
let images = document.querySelectorAll(".carousel-item img");

// Apply styles
images.forEach(function(image) {
    image.style.margin ="5px"
    image.style.height = "550px";
    image.style.width = "100%";
    image.style.objectFit = "cover";
});
// Handle contact form submission without reloading the page
        document.getElementById('contactForm').addEventListener('submit', function(event) {
            event.preventDefault();
            document.getElementById('form-success').classList.remove('d-none');
            this.reset();
        });

})

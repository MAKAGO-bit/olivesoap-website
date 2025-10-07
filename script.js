document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            // Optional: Add a class to mobileMenu to animate the icon (e.g., hamburger to 'x')
            mobileMenu.classList.toggle('is-active'); 
        });

        // Close mobile menu when a navigation link is clicked
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    mobileMenu.classList.remove('is-active');
                }
            });
        });
    }

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });


    // Testimonial Carousel
    const testimonials = document.querySelectorAll('.testimonial-item');
    const dots = document.querySelectorAll('.carousel-nav .dot');
    let currentTestimonial = 0;
    let testimonialInterval; // To store the interval ID

    function showTestimonial(index) {
        if (testimonials.length === 0) return; // Exit if no testimonials

        testimonials.forEach((item, i) => {
            item.classList.remove('active');
            // Reset position to prepare for next slide's transition
            item.style.transform = `translateX(${100 * (i - index)}%)`; 
        });
        testimonials[index].classList.add('active');
        testimonials[index].style.transform = `translateX(0)`; // Bring active to center

        dots.forEach((dot, i) => {
            dot.classList.remove('active');
            if (i === index) {
                dot.classList.add('active');
            }
        });
        currentTestimonial = index;
    }

    function nextTestimonial() {
        if (testimonials.length === 0) return;
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    }

    function startCarousel() {
        if (testimonials.length > 1) { // Only start if there's more than one testimonial
            testimonialInterval = setInterval(nextTestimonial, 7000); // Change testimonial every 7 seconds
        }
    }

    function resetCarouselInterval() {
        clearInterval(testimonialInterval);
        startCarousel();
    }

    // Initialize carousel
    if (testimonials.length > 0) {
        showTestimonial(currentTestimonial);
        startCarousel();
    }

    // Dot navigation click handler
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showTestimonial(index);
            resetCarouselInterval(); // Reset interval on manual navigation
        });
    });

    // Optional: Add an active class to nav links based on scroll position (for better UX)
    const sections = document.querySelectorAll('section');
    const navLi = document.querySelectorAll('.nav-links li a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - sectionHeight / 3) { // Adjust offset as needed
                current = section.getAttribute('id');
            }
        });

        navLi.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active');
            }
        });
    });
});
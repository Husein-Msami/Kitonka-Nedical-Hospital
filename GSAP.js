// Register GSAP Plugins
// gsap.registerPlugin(ScrollTrigger);

// // Initialize Lenis for smooth scrolling
// const lenis = new Lenis({
//     duration: 3,
//     easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4xou
//     direction: 'vertical',
//     gestureDirection: 'vertical',
//     smooth: true,
//     mouseMultiplier: 1,
//     smoothTouch: false,
//     touchMultiplier: 2,
//     infinite: false,
// });

// Synchronize Lenis scrolling with GSAP ScrollTrigger
// lenis.on('scroll', ScrollTrigger.update);

// gsap.ticker.add((time) => {
//     lenis.raf(time * 800);
// });

// gsap.ticker.lagSmoothing(0);


// let tl = gsap.timeline();

// tl.to('.header', {
//     x:1000,
// })


// card slide



document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('hc-slider');
    const wrapper = document.querySelector('.hc-slider-wrapper');
    const prevBtn = document.getElementById('hc-prev');
    const nextBtn = document.getElementById('hc-next');
    
    let isDown = false;
    let startX;
    let scrollLeft;

    // Mouse Events for Dragging
    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        slider.style.cursor = 'grabbing';
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = wrapper.scrollLeft;
    });

    slider.addEventListener('mouseleave', () => {
        isDown = false;
        slider.style.cursor = 'grab';
    });

    slider.addEventListener('mouseup', () => {
        isDown = false;
        slider.style.cursor = 'grab';
    });

    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2; // scroll-fast
        wrapper.scrollLeft = scrollLeft - walk;
    });

    // Touch Events for Mobile
    slider.addEventListener('touchstart', (e) => {
        isDown = true;
        startX = e.touches[0].pageX - slider.offsetLeft;
        scrollLeft = wrapper.scrollLeft;
    }, { passive: true });

    slider.addEventListener('touchend', () => {
        isDown = false;
    });

    slider.addEventListener('touchmove', (e) => {
        if (!isDown) return;
        const x = e.touches[0].pageX - slider.offsetLeft;
        const walk = (x - startX) * 2;
        wrapper.scrollLeft = scrollLeft - walk;
    }, { passive: true });

    // Buttons
    const scrollAmount = 400; // Adjust based on card width + gap

    nextBtn.addEventListener('click', () => {
        wrapper.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });

    prevBtn.addEventListener('click', () => {
        wrapper.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    });
});
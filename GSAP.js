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
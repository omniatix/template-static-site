/**
 * Omniatix Animation System
 * Handles scroll-triggered animations using IntersectionObserver.
 */

document.addEventListener('DOMContentLoaded', () => {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add 'visible' class to trigger CSS transition
        entry.target.classList.add('visible');
        
        // Handle stagger children if present
        if (entry.target.classList.contains('stagger-parent')) {
          const children = entry.target.querySelectorAll('.stagger-child');
          children.forEach((child, index) => {
            setTimeout(() => {
              child.classList.add('visible');
            }, index * 100); // 100ms delay between each child
          });
        }
        
        // Unobserve after animating once
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Select all animatable elements
  const animatedElements = document.querySelectorAll('.fade-up, .blur-reveal, .stagger-parent');
  
  animatedElements.forEach(el => {
    observer.observe(el);
  });
});

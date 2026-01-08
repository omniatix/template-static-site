function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const menuOverlay = document.getElementById('mobile-menu-overlay');
    const menuLinks = document.querySelectorAll('.mobile-nav-link');

    if (menuBtn && menuOverlay) {
        // Remove existing listeners to avoid duplicates if re-initialized
        const newBtn = menuBtn.cloneNode(true);
        menuBtn.parentNode.replaceChild(newBtn, menuBtn);
        
        newBtn.addEventListener('click', () => {
            menuOverlay.classList.toggle('open');
            
            // Toggle icon (Menu / X)
            const isOpen = menuOverlay.classList.contains('open');
            if (isOpen) {
                newBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
                document.body.style.overflow = 'hidden'; // Lock scroll
            } else {
                newBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
                document.body.style.overflow = '';
            }
        });

        // Close menu when a link is clicked
        menuLinks.forEach((link, index) => {
            // Stagger animation delay via JS for cleaner CSS
            link.style.transitionDelay = `${index * 0.1}s`;
            
            link.addEventListener('click', () => {
                menuOverlay.classList.remove('open');
                newBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
                document.body.style.overflow = '';
            });
        });
    }

    // Dynamic Copyright Year (Now handled by OmniFooter component, but kept for fallback or other elements)
    const yearSpan = document.getElementById('copyright-year');
    if (yearSpan && !yearSpan.closest('omni-footer')) {
         yearSpan.textContent = new Date().getFullYear();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // If header is already present (static), init immediately
    if (document.getElementById('mobile-menu-btn')) {
        initMobileMenu();
    }
});

// Listen for Web Component event
document.addEventListener('omniHeaderLoaded', () => {
    initMobileMenu();
});

// Make globally available
window.initMobileMenu = initMobileMenu;

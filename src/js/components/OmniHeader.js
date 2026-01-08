class OmniHeader extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        const currentPath = window.location.pathname;
        const page = currentPath.split("/").pop() || "index.html";
        const isEnglish = currentPath.includes('/en/');

        const isActive = (path) => page === path ? 'active' : '';
        const activeColor = (path) => page === path ? 'color: var(--color-text-primary);' : '';

        // Translations
        const t = {
            home: isEnglish ? 'Home' : 'Inicio',
            platform: isEnglish ? 'Platform' : 'Plataforma',
            startups: isEnglish ? 'Startups' : 'Startups',
            enterprise: isEnglish ? 'Enterprise' : 'Enterprise',
            // Button disabled/coming soon
            talkToAgent: isEnglish ? 'TALK TO AN AGENT (SOON)' : 'HABLAR CON AGENTE (PRONTO)'
        };

        const links = {
             platform: isEnglish ? 'platform.html' : 'platform.html',
             startups: isEnglish ? 'venture-builder.html' : 'venture-builder.html',
             enterprise: isEnglish ? 'enterprise.html' : 'enterprise.html',
             home: isEnglish ? 'index.html' : 'index.html'
        }


        this.innerHTML = `
   <header class="header-v2">
      <div class="container flex" style="justify-content: space-between; align-items: center;">
         <a href="${links.home}" class="flex" style="align-items: center; gap: 1rem; text-decoration: none;">
            <img src="${isEnglish ? '../assets/logo.svg' : 'assets/logo.svg'}" alt="Omniatix" width="24" height="24">
            <span class="text-label" style="font-size: 1rem; color: var(--color-text-primary);">Omniatix</span>
         </a>

         <nav class="hidden-mobile" style="display: flex; gap: 2rem;">
            <a href="${links.platform}" class="nav-link ${isActive('platform.html')}" style="${activeColor('platform.html')}">${t.platform}</a>
            <a href="${links.startups}" class="nav-link ${isActive('venture-builder.html')}" style="${activeColor('venture-builder.html')}">${t.startups}</a>
            <a href="${links.enterprise}" class="nav-link ${isActive('enterprise.html')}" style="${activeColor('enterprise.html')}">${t.enterprise}</a>
         </nav>

         <div style="display: flex; gap: 1rem; align-items: center;">
             <!-- Language Switcher -->
            <a href="${isEnglish ? '../index.html' : 'en/index.html'}" 
               onclick="localStorage.setItem('omni_lang', '${isEnglish ? 'es' : 'en'}')"
               class="text-label" 
               style="font-size: 0.875rem; color: var(--color-text-dim); text-decoration: none; border: 1px solid var(--color-border-subtle); padding: 4px 8px; border-radius: 4px;">
               ${isEnglish ? 'ES' : 'EN'}
            </a>

            <!-- Login/Deploy Desktop (Disabled/Coming Soon) -->
            <div class="flex hidden-mobile" style="gap: 1rem; display: none !important;">
               <a href="#" class="btn-tech btn-tech-primary" style="min-width: 200px; text-align: center; opacity: 0.7; cursor: not-allowed;">${t.talkToAgent}</a>
            </div>
            <!-- Mobile Menu Button -->
            <button id="mobile-menu-btn" class="mobile-menu-btn visible-mobile" aria-label="Menu">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
               </svg>
            </button>
         </div>
      </div>
   </header>
   
   <!-- Mobile Menu Overlay -->
   <div id="mobile-menu-overlay" class="mobile-menu-overlay">
      <a href="${links.home}" class="mobile-nav-link">${t.home}</a>
      <a href="${links.platform}" class="mobile-nav-link">${t.platform}</a>
      <a href="${links.startups}" class="mobile-nav-link">${t.startups}</a>
      <a href="${links.enterprise}" class="mobile-nav-link">${t.enterprise}</a>
      <div style="margin-top: auto; display: flex; gap: 1rem; width: 100%; display: none !important;">
         <a href="#" class="btn-tech btn-tech-primary" style="flex: 1; text-align: center; opacity: 0.7;">${t.talkToAgent}</a>
      </div>
   </div>
        `;

        // Re-initialize menu JS listeners since we just injected new DOM
        if (typeof initMobileMenu === 'function') {
            initMobileMenu();
        } else {
             // Dispatch event so menu.js knows to re-bind
             document.dispatchEvent(new Event('omniHeaderLoaded'));
        }
    }
}

customElements.define('omni-header', OmniHeader);

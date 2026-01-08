class OmniFooter extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
    <footer style="border-top: 1px solid var(--color-border-subtle); padding: 4rem 0; background: #020617;">
      <div class="container grid-tech"
         style="grid-template-columns: 1fr 1fr 1fr 1fr; background: transparent; border: none;">
         <div>
            <span class="text-label"
               style="display: block; margin-bottom: 2rem; color: var(--color-text-primary);">GRUPO OMNIATIX <br>
                INTELIGENCIA
               APLICADA<br>
               SAS</span>
            <p style="font-size: 0.875rem; color: var(--color-text-dim);">
               Argentina.<br>
               © <span id="copyright-year">${new Date().getFullYear()}</span>
            </p>
         </div>
         <div>
            <span class="text-label" style="display: block; margin-bottom: 1rem;">PLATAFORMA</span>
            <ul
               style="list-style: none; font-size: 0.875rem; color: var(--color-text-secondary); display: flex; flex-direction: column; gap: 0.5rem;">
               <li><a href="platform.html" style="color: inherit; text-decoration: none;">Arquitectura</a></li>
               <li><a href="enterprise.html" style="color: inherit; text-decoration: none;">Seguridad</a></li>
            </ul>
         </div>
         <div>
            <span class="text-label" style="display: block; margin-bottom: 1rem;">MODELOS</span>
            <ul
               style="list-style: none; font-size: 0.875rem; color: var(--color-text-secondary); display: flex; flex-direction: column; gap: 0.5rem;">
               <li><a href="enterprise.html" style="color: inherit; text-decoration: none;">Licencia Enterprise</a></li>
               <li><a href="venture-builder.html" style="color: inherit; text-decoration: none;">Venture Builder</a>
               </li>
            </ul>
         </div>
         <div>
            <span class="text-label" style="display: block; margin-bottom: 1rem;">LEGAL</span>
            <ul
               style="list-style: none; font-size: 0.875rem; color: var(--color-text-secondary); display: flex; flex-direction: column; gap: 0.5rem;">
                <li><a href="contact.html" style="color: inherit; text-decoration: none;">Contacto</a></li>
               <li><a href="privacy.html" style="color: inherit; text-decoration: none;">Privacidad</a></li>
            </ul>
         </div>
      </div>
   </footer>
        `;
        this.injectGoogleTag();
    }

    injectGoogleTag() {
        // Prevent duplicate injection
        if (window.google_tag_manager) return;

        const scriptTag = document.createElement('script');
        scriptTag.async = true;
        scriptTag.src = 'https://www.googletagmanager.com/gtag/js?id=G-Z054WYNJDR';
        document.head.appendChild(scriptTag);

        const inlineScript = document.createElement('script');
        inlineScript.textContent = `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-Z054WYNJDR');
        `;
        document.head.appendChild(inlineScript);
    }
}

customElements.define('omni-footer', OmniFooter);

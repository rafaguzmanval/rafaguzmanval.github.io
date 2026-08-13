import { getLanguage, loadCvModel } from './model.js';
import { renderCv, renderError } from './view.js';

async function boot() {
    const language = getLanguage();
    document.documentElement.lang = language;

    try {
        const model = await loadCvModel(language);
        renderCv(model);
        document.body.dataset.pdfReady = 'true';
        document.body.setAttribute('aria-busy', 'false');
        window.__PDF_READY__ = true;
    } catch (error) {
        document.body.setAttribute('aria-busy', 'false');
        renderError(error);
        console.error('Unable to render PDF template', error);
    }
}

window.addEventListener('DOMContentLoaded', boot, { once: true });

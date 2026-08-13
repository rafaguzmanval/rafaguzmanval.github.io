const SUPPORTED_LANGUAGES = new Set(['en', 'es']);

export function getLanguage(search = window.location.search) {
    const requestedLanguage = new URLSearchParams(search).get('lang');
    return SUPPORTED_LANGUAGES.has(requestedLanguage) ? requestedLanguage : 'es';
}

async function fetchJson(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Unable to load ${url}: ${response.status}`);
    }

    return response.json();
}

export async function loadCvModel(language) {
    const [translations, cvData] = await Promise.all([
        fetchJson('data/translations.json'),
        fetchJson('data/cv-data.json')
    ]);

    const data = cvData[language];

    if (!data) {
        throw new Error(`No CV data found for language: ${language}`);
    }

    return {
        language,
        data,
        shared: cvData.shared,
        translations: translations[language]
    };
}

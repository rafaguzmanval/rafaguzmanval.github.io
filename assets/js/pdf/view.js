const SKILL_CATEGORY_ORDER = ['infrastructure', 'systems', 'version_control', 'training', 'prog_lang'];

function element(tagName, className = '', text = '') {
    const node = document.createElement(tagName);

    if (className) {
        node.className = className;
    }
    if (text) {
        node.textContent = text;
    }

    return node;
}

function displayUrl(url) {
    return url.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '');
}

function link(url, label) {
    const anchor = element('a', '', label);
    anchor.href = url;
    return anchor;
}

function entryHead(title, org, date) {
    const head = element('div', 'entry-head');
    const titleNode = element('div', 'entry-title', title);

    if (org) {
        titleNode.append(' · ', element('span', 'entry-org', org));
    }

    head.appendChild(titleNode);
    if (date) {
        head.appendChild(date instanceof Node ? date : element('div', 'entry-date', date));
    }
    return head;
}

function bulletList(items) {
    const list = element('ul', 'entry-bullets');
    items.forEach(item => list.appendChild(element('li', '', item.text ?? item)));
    return list;
}

function techLine(label, technologies) {
    const line = element('div', 'entry-tech');
    line.append(element('strong', '', `${label}: `), technologies.join(', '));
    return line;
}

function clientsLine(label, clients) {
    const line = element('div', 'entry-clients');
    line.appendChild(element('span', 'entry-clients-label', label));
    line.appendChild(element('span', 'entry-clients-list', clients.join(', ')));
    return line;
}

function renderHeader(model) {
    const { data, shared } = model;
    const personal = { ...shared.personal, ...data.personal };

    document.getElementById('hero-name').textContent = personal.name;
    document.getElementById('hero-title').textContent = personal.title;

    const contact = document.getElementById('hero-contact');
    const items = [
        personal.location,
        personal.email && link(`mailto:${personal.email}`, personal.email),
        personal.phone && link(`tel:${personal.phone.replace(/\s/g, '')}`, personal.phone),
        personal.website && link(personal.website, displayUrl(personal.website)),
        personal.linkedin && link(personal.linkedin, displayUrl(personal.linkedin)),
        personal.github && link(personal.github, displayUrl(personal.github))
    ].filter(Boolean);

    contact.replaceChildren(...items.map(item => {
        const li = element('li');
        li.append(item);
        return li;
    }));
}

function renderSectionTitles(model) {
    const { data, translations } = model;

    document.getElementById('about-title').textContent = translations.pdf_profile_title || translations.about_title;
    document.getElementById('about-summary').textContent = data.summary || '';
    document.getElementById('skills-title').textContent = translations.skills_title;
    document.getElementById('experience-title').textContent = translations.experience_title;
    document.getElementById('projects-title').textContent = translations.projects_title;
    document.getElementById('education-title').textContent = translations.education_title;
    document.getElementById('training-title').textContent = translations.training_title;
    document.getElementById('certifications-title').textContent = translations.certifications_title;
}

function renderSkills(shared, translations) {
    const container = document.getElementById('skills-container');
    const categories = new Map();

    shared.skills.forEach(skill => {
        if (!categories.has(skill.category)) {
            categories.set(skill.category, []);
        }
        categories.get(skill.category).push(skill.name);
    });

    const ordered = [
        ...SKILL_CATEGORY_ORDER.filter(category => categories.has(category)),
        ...[...categories.keys()].filter(category => !SKILL_CATEGORY_ORDER.includes(category))
    ];

    ordered.forEach(category => {
        const term = element('dt', '', translations[`skill_cat_${category}`] || category);
        const value = element('dd', '', categories.get(category).join(', '));
        const note = translations[`skill_note_${category}`];

        if (note) {
            value.append(' ', element('span', 'skills-note', `(${note})`));
        }
        container.append(term, value);
    });
}

function renderExperience(data, translations) {
    const container = document.getElementById('experience-container');

    data.experience.forEach(experience => {
        const entry = element('article', 'entry');
        entry.appendChild(entryHead(experience.position, experience.company, experience.duration));

        if (experience.location) {
            entry.appendChild(element('div', 'entry-meta', experience.location));
        }
        entry.appendChild(bulletList(experience.description));

        const footer = element('div', 'entry-footer');

        if (experience.clients?.length) {
            footer.appendChild(clientsLine(translations.clients_label, experience.clients));
        }
        if (experience.technologiesLearned?.length) {
            footer.appendChild(techLine(translations.technologies_label, experience.technologiesLearned));
        }
        if (footer.childNodes.length) {
            entry.appendChild(footer);
        }
        container.appendChild(entry);
    });
}

function renderProjects(data, translations) {
    const container = document.getElementById('projects-container');

    (data.projects || []).forEach(project => {
        const entry = element('article', 'entry');
        let urlNode = null;

        if (project.url) {
            urlNode = link(project.url, displayUrl(project.url));
            urlNode.className = 'entry-date';
        }

        entry.appendChild(entryHead(project.name, '', urlNode));
        entry.appendChild(element('p', 'entry-text', project.description));

        if (project.highlights?.length) {
            entry.appendChild(bulletList(project.highlights));
        }
        if (project.technologies?.length) {
            entry.appendChild(techLine(translations.technologies_label, project.technologies));
        }
        container.appendChild(entry);
    });
}

function renderEducation(data, translations) {
    const container = document.getElementById('education-container');

    data.education.forEach(education => {
        const entry = element('article', 'entry');
        entry.appendChild(entryHead(education.degree, education.school, education.duration));

        const meta = [education.location];
        if (education.gpa) {
            meta.push(`${translations.gpa_label}: ${education.gpa}`);
        }
        entry.appendChild(element('div', 'entry-meta', meta.join(' · ')));
        container.appendChild(entry);
    });
}

function renderOngoingTraining(data, translations) {
    const container = document.getElementById('training-container');

    (data.ongoingTraining || []).forEach(training => {
        const entry = element('article', 'entry');
        entry.appendChild(entryHead(training.name, training.issuer, training.status));

        if (training.description) {
            entry.appendChild(element('p', 'entry-text', training.description));
        }
        container.appendChild(entry);
    });
}

function renderCertifications(shared, translations) {
    const container = document.getElementById('certifications-container');

    shared.certifications.forEach(certification => {
        const entry = element('article', 'entry');
        entry.appendChild(entryHead(certification.name, certification.issuer, certification.date));

        if (certification.credentialId) {
            entry.appendChild(element('div', 'entry-meta', `${translations.cert_id_label}: ${certification.credentialId}`));
        }
        container.appendChild(entry);
    });
}

export function renderCv(model) {
    renderHeader(model);
    renderSectionTitles(model);
    renderSkills(model.shared, model.translations);
    renderExperience(model.data, model.translations);
    renderProjects(model.data, model.translations);
    renderEducation(model.data, model.translations);
    renderOngoingTraining(model.data, model.translations);
    renderCertifications(model.shared, model.translations);
    document.title = `CV ${model.data.personal.name || model.shared.personal.name} - ${model.data.personal.title}`;
}

export function renderError(error) {
    const errorNode = document.getElementById('pdf-error');
    errorNode.textContent = `Unable to render the CV: ${error.message}`;
    errorNode.hidden = false;
}

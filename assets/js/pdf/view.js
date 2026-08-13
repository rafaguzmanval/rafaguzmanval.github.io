function element(tagName, className = '') {
    const node = document.createElement(tagName);

    if (className) {
        node.className = className;
    }

    return node;
}

function iconText(iconName, text) {
    const fragment = document.createDocumentFragment();
    const icon = element('i', `fas fa-${iconName}`);
    icon.setAttribute('aria-hidden', 'true');
    fragment.append(icon, document.createTextNode(` ${text}`));
    return fragment;
}

function appendLink(parent, url, iconName, label) {
    const link = element('a');
    link.href = url;
    link.append(iconText(iconName, label));
    parent.appendChild(link);
}

function renderHero(model) {
    const { data, shared } = model;
    const personal = data.personal || {};
    const sharedPersonal = shared.personal || {};
    const website = sharedPersonal.website || 'rafagval.es';
    const websiteHref = website.startsWith('http') ? website : `https://${website}`;

    const profileImage = document.getElementById('profile-image');
    if (profileImage) {
        profileImage.src = sharedPersonal.profileImage || 'data/avatar.jpg';
        profileImage.alt = `${personal.name || 'Rafael Guzmán'} profile photo`;
    }
    document.getElementById('hero-name').textContent = personal.name || 'Rafael Guzmán';
    document.getElementById('hero-title').textContent = personal.title || 'DevOps Engineer';

    const location = document.getElementById('hero-location');
    location.replaceChildren(iconText('map-marker-alt', personal.location || 'Granada, Spain'));

    const email = document.getElementById('hero-email');
    email.replaceChildren();
    appendLink(email, `mailto:${sharedPersonal.email || 'rafagval@gmail.com'}`, 'envelope', sharedPersonal.email || 'rafagval@gmail.com');

    const phone = document.getElementById('hero-phone');
    const phoneValue = sharedPersonal.phone || '+34 609 766 130';
    phone.replaceChildren();
    appendLink(phone, `tel:${phoneValue.replace(/\s/g, '')}`, 'phone', phoneValue);

    const web = document.getElementById('hero-web');
    web.replaceChildren();
    appendLink(web, websiteHref, 'globe', website);

}

function renderSectionTitles(model) {
    const { data, translations } = model;
    const fallback = model.language === 'en';

    document.getElementById('about-title').textContent = translations.about_title || (fallback ? 'About Me' : 'Acerca de Mí');
    document.getElementById('about-summary').textContent = data.summary || '';
    document.getElementById('skills-title').textContent = translations.skills_title || (fallback ? 'Technical Skills' : 'Habilidades Técnicas');
    document.getElementById('experience-title').textContent = translations.experience_title || (fallback ? 'Professional Experience' : 'Experiencia Profesional');
    document.getElementById('projects-title').textContent = translations.projects_title || (fallback ? 'Projects' : 'Proyectos');
    document.getElementById('education-title').textContent = translations.education_title || (fallback ? 'Education' : 'Educación');
    document.getElementById('certifications-title').textContent = translations.certifications_title || (fallback ? 'Certifications' : 'Certificaciones');
}

function renderSkills(shared, translations) {
    const categories = {};
    const categoryIcons = {
        systems: 'server',
        infrastructure: 'network-wired',
        prog_lang: 'code',
        version_control: 'code-branch'
    };
    const container = document.getElementById('skills-container');

    shared.skills.forEach(skill => {
        if (skill.category !== 'version_control') {
            categories[skill.category] ??= [];
            categories[skill.category].push(skill);
        }
    });

    Object.entries(categories).forEach(([category, skills]) => {
        const categoryNode = element('div', 'skill-category');
        const title = element('div', 'skill-category-title');
        title.append(iconText(categoryIcons[category] || 'circle', translations[`skill_cat_${category}`] || category));

        const skillList = element('div', 'skill-list');
        skills.forEach(skill => {
            const skillNode = element('span', 'skill-item');
            skillNode.textContent = skill.name;
            skillList.appendChild(skillNode);
        });

        categoryNode.append(title, skillList);
        container.appendChild(categoryNode);
    });
}

function renderExperience(data, translations) {
    const container = document.getElementById('experience-container');

    data.experience.forEach(experience => {
        const card = element('div', 'experience-card');
        if (experience.logo) {
            const logo = element('img', 'company-logo');
            logo.src = experience.logo;
            logo.alt = `${experience.company} logo`;
            card.appendChild(logo);
        }

        const company = element('div', 'company-name');
        company.textContent = experience.company;
        const position = element('div', 'job-position');
        position.textContent = experience.position;
        const duration = element('div', 'job-duration');
        duration.textContent = `${experience.duration} - ${experience.location}`;
        card.append(company, position, duration);

        if (experience.clients?.length) {
            const clients = element('div');
            clients.textContent = `${translations.clients_label}: ${experience.clients.join(', ')}`;
            card.appendChild(clients);
        }

        if (experience.technologiesLearned?.length) {
            const technologies = element('div', 'experience-technologies');
            const label = element('strong');
            label.textContent = `${translations.technologies_label}: `;
            technologies.appendChild(label);
            const tags = element('div', 'tech-tags');
            experience.technologiesLearned.forEach(technology => {
                const tag = element('span', 'tech-tag');
                tag.textContent = technology;
                tags.appendChild(tag);
            });
            technologies.appendChild(tags);
            card.appendChild(technologies);
        }

        const description = element('ul', 'experience-description');
        experience.description.forEach(item => {
            const bullet = element('li');
            bullet.append(iconText(item.icon, item.text));
            description.appendChild(bullet);
        });
        card.appendChild(description);
        container.appendChild(card);
    });
}

function renderEducation(data, translations) {
    const container = document.getElementById('education-container');

    data.education.forEach(education => {
        const card = element('div', 'education-card');
        if (education.logo) {
            const logo = element('img', 'school-logo');
            logo.src = education.logo;
            logo.alt = `${education.school} logo`;
            card.appendChild(logo);
        }

        const school = element('div', 'school-name');
        school.textContent = education.school;
        const degree = element('div', 'education-degree');
        degree.textContent = education.degree;
        const location = element('div', 'education-location');
        location.textContent = `${education.duration} - ${education.location}`;
        const gpa = element('div', 'education-gpa');
        gpa.textContent = `${translations.gpa_label}: ${education.gpa}`;
        card.append(school, degree, location, gpa);
        container.appendChild(card);
    });
}

function renderCertifications(shared) {
    const container = document.getElementById('certifications-container');

    shared.certifications.forEach(certification => {
        const card = element('div', 'certification-card');
        if (certification.logo) {
            const logo = element('img', 'company-logo');
            logo.src = certification.logo;
            logo.alt = `${certification.name} logo`;
            card.appendChild(logo);
        }

        const name = element('div', 'company-name');
        name.textContent = certification.name;
        const issuer = element('div', 'certification-issuer');
        issuer.textContent = certification.issuer;
        const details = element('div', 'certification-details');
        details.textContent = `${certification.date} - ${certification.credentialId}`;
        card.append(name, issuer, details);
        container.appendChild(card);
    });
}

function renderProjects(data) {
    const container = document.getElementById('projects-container');

    (data.projects || []).forEach(project => {
        const card = element('div', 'project-card');
        const name = element('div', 'project-name');
        name.textContent = project.name;
        const description = element('p', 'project-description');
        description.textContent = project.description;
        const highlights = element('ul', 'project-highlights');

        (project.highlights || []).forEach(highlight => {
            const item = element('li');
            item.append(iconText(highlight.icon, highlight.text));
            highlights.appendChild(item);
        });

        const technologies = element('div', 'project-technologies');
        (project.technologies || []).forEach(technology => {
            const tag = element('span', 'project-tech-tag');
            tag.textContent = technology;
            technologies.appendChild(tag);
        });

        card.append(name, description, highlights, technologies);
        if (project.url) {
            const link = element('a', 'project-link');
            link.href = project.url;
            link.append(iconText('globe', project.url.replace(/^https?:\/\//, '')));
            card.appendChild(link);
        }
        container.appendChild(card);
    });
}

export function renderCv(model) {
    renderHero(model);
    renderSectionTitles(model);
    renderSkills(model.shared, model.translations);
    renderExperience(model.data, model.translations);
    renderEducation(model.data, model.translations);
    renderCertifications(model.shared);
    renderProjects(model.data);
    document.title = `${model.data.personal.name} - ${model.data.personal.title}`;
}

export function renderError(error) {
    const errorNode = document.getElementById('pdf-error');
    errorNode.textContent = `Unable to render the CV: ${error.message}`;
    errorNode.hidden = false;
}

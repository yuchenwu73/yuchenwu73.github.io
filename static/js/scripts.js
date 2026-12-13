const contentDir = '/contents/';
const currentLanguage = document.documentElement.lang === 'zh-CN' ? 'zh' : 'en';
const sectionNames = ['home', 'publications', 'preprints', 'projects', 'competitions', 'awards'];

function localizedFile(name, extension) {
    return currentLanguage === 'zh' ? `${name}_zh.${extension}` : `${name}.${extension}`;
}

function applyConfig(config) {
    Object.keys(config).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            element.innerHTML = config[key];
        } else {
            console.log(`Unknown id and value: ${key},${config[key].toString()}`);
        }
    });
}

function loadConfig() {
    return fetch(contentDir + localizedFile('config', 'yml'))
        .then(response => response.text())
        .then(text => applyConfig(jsyaml.load(text)));
}

function loadSection(name) {
    return fetch(contentDir + localizedFile(name, 'md'))
        .then(response => response.text())
        .then(markdown => {
            document.getElementById(name + '-md').innerHTML = marked.parse(markdown);
        });
}

function typesetMath() {
    if (typeof MathJax !== 'undefined') {
        if (MathJax.typesetPromise) {
            return MathJax.typesetPromise();
        }
        MathJax.typeset();
    }
    return Promise.resolve();
}

function refreshScrollSpy() {
    const scrollSpy = bootstrap.ScrollSpy.getInstance(document.body);
    if (scrollSpy) {
        scrollSpy.refresh();
    }
}

function formatLastUpdated(date) {
    if (currentLanguage === 'zh') {
        return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
    }
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function updateLastUpdatedFromGitHub() {
    return fetch('https://api.github.com/repos/yuchenwu73/yuchenwu73.github.io/commits?per_page=1')
        .then(response => {
            if (!response.ok) throw new Error('GitHub API error: ' + response.status);
            return response.json();
        })
        .then(commits => {
            if (!Array.isArray(commits) || commits.length === 0) return;
            const element = document.getElementById('last-updated');
            if (!element) return;
            element.textContent = formatLastUpdated(new Date(commits[0].commit.author.date));
        })
        .catch(error => console.log('Last-updated fallback to config:', error));
}

function loadLanguage() {
    return Promise.all([loadConfig(), ...sectionNames.map(loadSection)])
        .then(typesetMath)
        .then(() => {
            refreshScrollSpy();
            // Markdown changes the section positions after the browser first follows the hash.
            document.querySelector('section:target')?.scrollIntoView({ behavior: 'instant' });
        })
        .then(updateLastUpdatedFromGitHub)
        .catch(console.error);
}

function openBibtexModal(templateId) {
    const source = document.getElementById(templateId);
    if (!source) return;

    const modal = document.createElement('dialog');
    modal.id = 'bibtex-modal';
    modal.className = 'bibtex-modal';
    modal.setAttribute('aria-labelledby', 'bibtex-modal-title');
    modal.innerHTML = `
        <div class="bibtex-modal-dialog">
            <div class="bibtex-modal-header">
                <h3 id="bibtex-modal-title">BibTeX</h3>
                <button type="button" class="bibtex-modal-close" aria-label="${currentLanguage === 'zh' ? '关闭' : 'Close'}">&times;</button>
            </div>
            <pre id="bibtex-modal-content" class="bibtex-modal-content" tabindex="0"></pre>
            <div class="bibtex-modal-actions">
                <button type="button" id="bibtex-copy-button" class="bibtex-copy-button" aria-live="polite">${currentLanguage === 'zh' ? '复制' : 'Copy'}</button>
            </div>
        </div>`;

    const content = modal.querySelector('#bibtex-modal-content');
    const button = modal.querySelector('#bibtex-copy-button');
    content.textContent = source.textContent.trim();
    button.addEventListener('click', () => copyBibtex(content, button));
    modal.querySelector('.bibtex-modal-close').addEventListener('click', () => modal.close());
    modal.addEventListener('click', event => {
        if (event.target === modal) modal.close();
    });
    modal.addEventListener('close', () => modal.remove());
    document.body.appendChild(modal);
    modal.showModal();
}

async function copyBibtex(content, button) {
    const zh = currentLanguage === 'zh';
    try {
        await navigator.clipboard.writeText(content.textContent);
    } catch {
        if (!content.isConnected) return;
        // Keep the citation selected for manual copying if the browser blocks both methods.
        const selection = window.getSelection();
        selection.selectAllChildren(content);
        let copied = false;
        try {
            copied = document.execCommand('copy');
        } catch {
            // Some browsers throw instead of returning false when copying is disabled.
        }
        if (!copied) {
            button.textContent = zh ? '请手动复制' : 'Copy manually';
            return;
        }
    }
    const copiedLabel = zh ? '已复制' : 'Copied';
    button.textContent = copiedLabel;
    window.setTimeout(() => {
        if (button.textContent === copiedLabel) button.textContent = zh ? '复制' : 'Copy';
    }, 1400);
}

function switchLanguage() {
    const hash = window.location.hash || '';
    window.location.href = currentLanguage === 'en' ? `/zh/${hash}` : `/${hash}`;
}

window.addEventListener('DOMContentLoaded', () => {
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            offset: 74,
        });
    }

    const languageToggle = document.getElementById('language-toggle');
    if (languageToggle) {
        languageToggle.addEventListener('click', switchLanguage);
    }

    document.addEventListener('click', event => {
        const button = event.target.closest('.bibtex-button');
        if (button) openBibtexModal(button.dataset.bibtexId);
    });

    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(responsiveNavItem => {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    marked.use({ mangle: false, headerIds: false });
    loadLanguage();
});

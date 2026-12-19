const contentDir = '/contents/';
const currentLanguage = document.documentElement.lang === 'zh-CN' ? 'zh' : 'en';
const sectionNames = ['home', 'publications', 'preprints', 'projects', 'competitions', 'awards'];

function localizedFile(name, extension) {
    return currentLanguage === 'zh' ? `${name}_zh.${extension}` : `${name}.${extension}`;
}

async function loadText(name, type) {
    const response = await fetch(contentDir + localizedFile(name, type));
    if (!response.ok) throw new Error(response.statusText);
    return response.text();
}

async function loadConfig() {
    const config = jsyaml.load(await loadText('config', 'yml'));
    for (const [key, value] of Object.entries(config)) {
        const element = document.getElementById(key);
        if (element) element.innerHTML = value;
    }
}

async function loadSection(name) {
    const section = document.getElementById(name + '-md');
    try {
        section.innerHTML = marked.parse(await loadText(name, 'md'));
        section.classList.remove('load-error');
        if (window.MathJax?.typesetPromise) await MathJax.typesetPromise([section]);
    } catch {
        section.classList.add('load-error');
        const retry = document.createElement('button');
        retry.type = 'button';
        retry.textContent = currentLanguage === 'zh' ? '内容加载失败，点击重试' : 'Could not load this section. Try again';
        retry.onclick = () => loadSection(name);
        section.replaceChildren(retry);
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

function openFigure(link) {
    const zh = currentLanguage === 'zh';
    const preview = link.querySelector('img');
    const viewer = document.createElement('dialog');
    viewer.className = 'figure-viewer';
    viewer.setAttribute('aria-label', zh ? '论文插图' : 'Paper figure');
    viewer.innerHTML = `
        <header>
            <a target="_blank" rel="noopener noreferrer">${zh ? '打开原图' : 'Open original image'} ↗</a>
            <button type="button" class="dialog-close" aria-label="${zh ? '关闭' : 'Close'}" autofocus>&times;</button>
        </header>`;

    const figure = document.createElement('figure');
    const image = new Image();
    image.alt = preview.alt;
    image.src = link.href;
    viewer.querySelector('a').href = link.href;
    const caption = document.createElement('figcaption');
    caption.textContent = preview.alt;
    figure.append(image, caption);
    viewer.append(figure);
    viewer.querySelector('.dialog-close').onclick = () => viewer.close();
    viewer.onclick = event => {
        if (event.target === viewer) viewer.close();
    };
    viewer.onclose = () => viewer.remove();
    document.body.append(viewer);
    viewer.showModal();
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
                <button type="button" class="dialog-close" aria-label="${currentLanguage === 'zh' ? '关闭' : 'Close'}">&times;</button>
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
    modal.querySelector('.dialog-close').addEventListener('click', () => modal.close());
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

function setupNavigation() {
    const toggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('navbarResponsive');
    const language = document.getElementById('language-toggle');
    const sections = [...menu.querySelectorAll('a')].map(link => ({
        link, target: document.getElementById(link.hash.slice(1))
    }));

    function setOpen(open) {
        toggle.setAttribute('aria-expanded', String(open));
        menu.classList.toggle('open', open);
    }
    toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
    document.addEventListener('click', event => {
        if (!toggle.contains(event.target)) setOpen(false);
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menu.classList.contains('open')) {
            setOpen(false);
            toggle.focus();
        }
    });
    document.addEventListener('focusin', event => {
        if (!menu.contains(event.target) && event.target !== toggle) setOpen(false);
    });
    toggle.addEventListener('keydown', event => {
        if (event.key === 'Tab' && !event.shiftKey && menu.classList.contains('open')) {
            event.preventDefault();
            menu.firstElementChild.focus();
        }
    });

    let activeLink;
    function highlight() {
        const atEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2;
        const navBottom = menu.parentElement.getBoundingClientRect().bottom;
        let current = sections[0].link;
        let lastTop = -Infinity;
        for (const {link, target} of sections.slice(1)) {
            const top = target.getBoundingClientRect().top;
            if (!atEnd && top > navBottom + 48) break;
            // Short lists can reach the end before the requested heading reaches the nav.
            if (atEnd && link.hash === location.hash && top >= navBottom) {
                current = link;
                break;
            }
            // Competitions and awards share a top edge only in the two-column layout.
            if (top !== lastTop || link.hash === location.hash) current = link;
            lastTop = top;
        }
        if (activeLink === current) return;
        activeLink?.classList.remove('active');
        activeLink?.removeAttribute('aria-current');
        activeLink = current;
        current.classList.add('active');
        current.setAttribute('aria-current', 'location');
        language.hash = current === sections[0].link ? '' : current.hash;
    }
    highlight();
    // A language click can arrive before the scroll event from an anchor jump.
    language.addEventListener('click', highlight);
    window.addEventListener('hashchange', highlight);
    window.addEventListener('scroll', highlight, {passive: true});
    window.addEventListener('resize', highlight);
    return highlight;
}

const visitors = document.getElementById('visitors');
visitors.onload = () => { visitors.hidden = false; };
visitors.src = visitors.dataset.src;

const highlight = setupNavigation();
document.addEventListener('click', event => {
    const figure = event.target.closest('.publication-image-container a');
    if (figure && window.HTMLDialogElement && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
        event.preventDefault();
        openFigure(figure);
        return;
    }
    const button = event.target.closest('.bibtex-button');
    if (button) openBibtexModal(button.dataset.bibtexId);
});

marked.use({mangle: false, headerIds: false});
Promise.all(sectionNames.map(loadSection)).then(() => {
    // Resolve direct links again after Markdown has established the section heights.
    document.querySelector('section:target')?.scrollIntoView({behavior: 'instant'});
    highlight();
});
loadConfig().catch(console.warn).then(updateLastUpdatedFromGitHub);

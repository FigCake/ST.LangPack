import { addLocaleData, getCurrentLocale, translate as lookup } from '/scripts/i18n.js';

const LANGUAGES = ['ko-kr', 'es-es', 'it-it'];
// SillyTavern writes these into the page without data-i18n.
const EARLY = ['Missing key', 'Key saved', 'No connection...', 'No Worlds active. Click here to select.', '--- Pick to Edit ---',
    '[No character connections. Click one of the buttons above to connect this persona.]', 'Select a model', '[Currently loaded]', 'All types (default)',
    'Select providers. No selection = all providers.', 'Select quantizations. No selection = all quantizations.', 'Select Horde models',
    'Filter to characters, tags, or personas', 'Tie this entry to specific characters or characters with specific tags'];

// SillyTavern does not recognize "ko" as "ko-kr".
if (!localStorage.getItem('language') && !LANGUAGES.includes(getCurrentLocale())) {
    const known = LANGUAGES.find(x => x.split('-')[0] === getCurrentLocale().split('-')[0]);
    if (known) {
        localStorage.setItem('language', known);
        location.reload();
    }
}

const locale = getCurrentLocale(), own = new Map(), early = new Map();
let page;

const PLACES = {
    '#user_avatar_block .ch_name': old => old === '[Unnamed Persona]' && page.names?.[old],
    '#connection_profiles option[value=""]': old => old === '<None>' && page.names?.[old],
    '.paginationjs select option': old => page.perPage && old.replace(/^(\d+) \/ (?:page|página|pagina)$/, page.perPage),
    '[data-i18n="Omitted Settings:"] + span': old => old.split(', ').map(x => lookup(x)).join(', '),
    '#connection_profile_details_content li > strong, input[name="exclude"] + span > strong': old => old.replace(/:?$/, ':'),
    '.online_status_text, #persona_connections_list, .select2-selection__placeholder': old => early.get(old),
};
const NAMED = Object.keys(PLACES).join();

function rename(element) {
    if (element.childElementCount) return;
    const old = element.textContent.trim(), place = Object.keys(PLACES).find(x => element.matches(x)), text = PLACES[place](old);
    if (!text || text === old) return;
    element.textContent = text;
    if (element.parentElement?.title === old) element.parentElement.title = text;
}

function keyField(input) {
    const text = early.get(input.getAttribute('placeholder'));
    if (text) input.setAttribute('placeholder', text);
}

function translate(element) {
    for (const part of element.getAttribute('data-i18n').split(';')) {
        const [, attribute, name] = part.match(/^\[(\S+)\](.+)/) ?? [];
        if (!own.has(name ?? part)) continue;
        const text = own.get(name ?? part);
        if (attribute) element.setAttribute(attribute, text);
        else if (element.textContent !== text) element.textContent = text;
    }
}

async function load(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`status ${response.status}`);
        const data = await response.json();
        if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('not a list of texts');
        return data;
    } catch (error) {
        console.warn(`[LangPack] could not load ${url}`, error);
        return {};
    }
}

// addLocaleData() skips keys that Object.hasOwn() finds, so it answers "no" during this one synchronous call.
function improve(fixes) {
    const hasOwn = Object.hasOwn;
    Object.hasOwn = () => false;
    try {
        addLocaleData(locale, Object.fromEntries(Object.entries(fixes).filter(([, text]) => text)));
    } finally {
        Object.hasOwn = hasOwn;
    }
}

if (LANGUAGES.includes(locale)) {
    try {
        const ours = name => new URL(`./i18n/${locale}/${name}.json`, import.meta.url);
        const [mine, fixes, words, theirs] = await Promise.all([ours('new'), ours('fixes'), ours('page'), `/locales/${locale}.json`].map(load));
        page = words;
        for (const [key, text] of Object.entries(mine)) {
            if (!Object.hasOwn(theirs, key)) own.set(key, text);
        }
        for (const [key, text] of Object.entries(fixes)) own.set(key, text);
        addLocaleData(locale, Object.fromEntries(own));
        improve(fixes);
        for (const key of EARLY) {
            const text = own.get(key) ?? theirs[key];
            if (text) for (const old of [key, theirs[key]]) if (old && old !== text) early.set(old, text);
        }
        const connected = SillyTavern.getContext().onlineStatus !== 'no_connection';
        document.querySelectorAll(connected ? '[data-i18n]:not(.online_status_text)' : '[data-i18n]').forEach(translate);
        const { SAFETY_CHAT = [] } = await import('/scripts/system-messages.js').catch(() => ({}));
        for (const message of SAFETY_CHAT) message.mes = own.get(message.mes) ?? message.mes;
        document.querySelectorAll(NAMED).forEach(rename);
        document.querySelectorAll('input[placeholder], .select2-search__field').forEach(keyField);
        const first = document.querySelector('#onboarding_ui_language_select');
        if (first && !localStorage.getItem('language')) first.value = locale;
        new MutationObserver(changes => {
            for (const { type, target, addedNodes, attributeName } of changes) {
                if (type === 'attributes') {
                    if (attributeName === 'placeholder') keyField(target);
                    else if (target.hasAttribute('data-i18n')) translate(target);
                    continue;
                }
                for (const node of addedNodes) {
                    if (!(node instanceof Element)) continue;
                    if (node.hasAttribute('data-i18n')) translate(node);
                    node.querySelectorAll('[data-i18n]').forEach(translate);
                    if (node.matches(NAMED)) rename(node);
                    node.querySelectorAll(NAMED).forEach(rename);
                }
            }
        }).observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-i18n', 'placeholder'] });
    } catch (error) {
        console.warn('[LangPack] could not load the texts', error);
    }
}

// Read-only regression checks for the static Astro output.
// Needs Node 24: `workshop.ts` is imported directly through Node's built-in
// TypeScript type stripping, so the script has no npm dependencies.
// CHECK_SITE_DIST points the checks at another build folder (used by self-tests).
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { jobKey, services, workshop } from '../src/data/workshop.ts';

const allowedWords = new Set(['KaRo', 'WhatsApp', 'GoDaddy', 'GmbH', 'HwO', 'MwSt']);
const forbidden = [
  /Musterpreis/i, /bis 17 Zoll/i, /R134a/i, /\bMANN-FILTER\b/i, /\bBosch\b/i,
  /(?:Services|Leistungen) & Preise/i, /Häufige Services/i, /Weitere Services/i, /Website-Demo/i,
  /Meisterbetrieb/i, /KFZ-/, /Steinschlag reparieren/i,
];
const dist = process.env.CHECK_SITE_DIST
  ? path.resolve(process.env.CHECK_SITE_DIST) + path.sep
  : fileURLToPath(new URL('../dist/', import.meta.url));
const home = 'index.html';
const contact = 'kontakt/index.html';
const imprint = 'impressum/index.html';
const privacy = 'datenschutz/index.html';
const partnerPages = [home, 'leistungen/index.html', contact];
const serviceByFile = new Map(services.map(service => ['leistungen/' + service.id + '/index.html', service]));
const servicePages = new Set(serviceByFile.keys());
const expected = new Set([...partnerPages, imprint, privacy, ...servicePages]);
const files = new Set();
const pages = new Map();

function check(name) {
  const errors = new Map();
  return {
    name, errors,
    fail(file, reason, fragment = '') {
      const message = 'причина: ' + reason + (fragment ? ' | фрагмент: ' + fragment : '');
      if (!errors.has(message)) errors.set(message, new Set());
      errors.get(message).add(file);
    },
  };
}

const inventory = check('5 основных страниц и 23 страницы из services');
const copy = check('Текст, title, description и варианты формы');
const meta = check('title, description, JSON-LD и пометка отзывов Google');
const partners = check('Партнёры и логотипы');
const external = check('Отсутствие внешних ресурсов при загрузке');
const local = check('Локальные файлы и якоря');
const spacing = check('Пробелы в textContent и на границах элементов');
const callbacks = check('33 ссылки на обратный звонок и выбор услуги');
const legal = check('Impressum и Datenschutz');
const robots = check('noindex, nofollow и robots.txt');

const entities = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', shy: '\u00ad',
  auml: 'ä', ouml: 'ö', uuml: 'ü', Auml: 'Ä', Ouml: 'Ö', Uuml: 'Ü', szlig: 'ß',
  euro: '€', ndash: '–', mdash: '—', middot: '·', sect: '§', copy: '©',
  bdquo: '„', ldquo: '“', rdquo: '”', rsquo: '’', hellip: '…', thinsp: ' ',
};

function decode(value) {
  return value.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (raw, key) => {
    if (!key.startsWith('#')) return Object.hasOwn(entities, key) ? entities[key] : raw;
    const point = /^#x/i.test(key) ? parseInt(key.slice(2), 16) : Number(key.slice(1));
    return point <= 0x10ffff ? String.fromCodePoint(point) : '�';
  });
}

const clean = text => text.replace(/\s+/g, ' ').trim();
const voidTags = new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));

// Astro emits balanced HTML. Track offsets in a single text buffer so even a
// boundary between two block elements (or a <br>) contributes zero spaces.
// Every tag also records a boundary at its buffer offset: two text fragments
// separated only by tags must still be separated by whitespace or punctuation.
function parse(html) {
  const nodes = [];
  const stack = [];
  const boundaries = new Map();
  let text = '';
  const token = /<!--[\s\S]*?-->|<![^>]*>|<(\/?)([a-z][\w:-]*)\b((?:"[^"]*"|'[^']*'|[^'">])*)>|[^<]+|</gi;
  const mark = (node, side) => {
    if (!boundaries.has(text.length)) boundaries.set(text.length, []);
    boundaries.get(text.length).push({ node, side });
  };
  let match;
  while ((match = token.exec(html))) {
    const [raw, closing, name, attrs] = match;
    const parent = stack.at(-1);
    if (!name) {
      if (!parent?.hidden && !raw.startsWith('<!')) text += decode(raw);
      continue;
    }
    const tag = name.toLowerCase();
    if (closing) {
      const index = stack.findLastIndex(node => node.tag === tag);
      if (index >= 0) {
        for (const node of stack.splice(index)) {
          node.end = text.length;
          mark(node, 'end');
        }
      }
      continue;
    }
    const attr = Object.create(null);
    for (const [, key, double, single, bare] of attrs.matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
      attr[key.toLowerCase()] = decode(double ?? single ?? bare ?? '');
    }
    const hidden = parent?.hidden || tag === 'svg' || tag === 'noscript';
    const node = { tag, attr, parent, hidden, start: text.length, end: text.length };
    nodes.push(node);
    mark(node, 'start');
    if (tag === 'script' || tag === 'style') {
      const close = new RegExp('</' + tag + '\\s*>', 'ig');
      close.lastIndex = token.lastIndex;
      const end = close.exec(html);
      node.raw = html.slice(token.lastIndex, end?.index);
      token.lastIndex = end ? close.lastIndex : html.length;
    } else if (!voidTags.has(tag) && !attrs.endsWith('/')) {
      stack.push(node);
    }
  }
  for (const node of stack) node.end = text.length;
  for (const node of nodes) node.text = text.slice(node.start, node.end);
  const visible = nodes.filter(node => !node.hidden);
  const body = visible.find(node => node.tag === 'body');
  const ids = new Set(nodes.map(node => node.attr.id).filter(Boolean));
  return { nodes, visible, ids, text, boundaries, bodyNode: body, body: body?.text ?? text };
}

function ancestor(node, predicate) {
  for (let p = node.parent; p; p = p.parent) if (predicate(p)) return p;
}

const hasClass = (node, name) => node.attr.class?.split(/\s+/).includes(name);

function container(node) {
  if (['header', 'main', 'footer', 'address', 'dl', 'nav'].includes(node.tag)) return node.tag;
  for (const name of ['topbar', 'about__owner', 'reviews__card', 'reviews__note', 'reviews-compact__link']) {
    if (hasClass(node, name)) return '.' + name;
  }
  if (node.tag === 'a') {
    for (const name of ['board__list', 'directory__list', 'service-more__list']) {
      if (ancestor(node, p => hasClass(p, name))) return '.' + name + ' a';
    }
  }
  if (node.tag === 'summary' && ancestor(node, p => hasClass(p, 'job'))) return '.job summary';
}

const spacingPatterns = [
  /\p{L}*[a-zäöüß][A-ZÄÖÜ]\p{L}*/gu,
  /[a-zäöüß]\.[A-ZÄÖÜ]/g,
  /Min\.[a-zäöüß]|HU\/AUab|9A\d{5}|\d{2}(?!Zoll\b)[a-zäöüß]{3,}/gi,
  /€[a-zäöüß]|[a-zäöüß\d]\(|\)[a-zäöüß]|,[a-zäöüß]{2,}/gi,
  // Sentence punctuation glued to a word: "leuchtet?Wir". "09:00" has a digit after ":".
  /[?!:;][A-Za-zÄÖÜäöü]/g,
  // Opening hours glued to a day: "09:00–18:00Sa", "Samstag10:00".
  /\d(?:Mo|Di|Mi|Do|Fr|Sa|So)\b|[a-zäöüß]{2}\d{1,2}:\d{2}/g,
  // German quotes: a word glued to an opening „ or a closing “/” glued to a word.
  /[\p{L}\d][„‚]|[“”‘][\p{L}\d]/gu,
  // Name glued to a price or to the hidden callback suffix.
  /\p{Ll}ab\s\d|anfragenzu\b|HU\/AU(?=[\p{L}\d])/gu,
];

function scanSpacing(file, label, text, offset = 0, seen = new Set()) {
  for (const pattern of spacingPatterns) {
    for (const { 0: word, index } of text.matchAll(pattern)) {
      if (allowedWords.has(word) || seen.has(offset + index)) continue;
      seen.add(offset + index);
      const context = text.slice(Math.max(0, index - 12), index + word.length + 12);
      spacing.fail(file, 'нет пробела в ' + label + ' (' + word + ')', clean(context));
    }
  }
}

// Elements whose start or end must be separated from neighbouring text.
const structural = [
  ['.service-name', n => hasClass(n, 'service-name')],
  ['.example-price', n => hasClass(n, 'example-price')],
  ['.job__unit', n => hasClass(n, 'job__unit')],
  ['.visually-hidden', n => hasClass(n, 'visually-hidden')],
  ['<br>', n => n.tag === 'br'],
  ...['dt', 'dd', 'li', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'address', 'div', 'section', 'header', 'footer', 'nav', 'dl', 'summary', 'td', 'th', 'option']
    .map(tag => ['<' + tag + '>', n => n.tag === tag]),
];
const glueAfter = /^[.,;:!?)\]“”’'…%*]/;
const glueBefore = /[(\[„‚/]$/;

function checkBoundaries(file, page) {
  const body = page.bodyNode;
  if (!body) return;
  for (const [pos, marks] of page.boundaries) {
    if (pos <= body.start || pos >= body.end) continue;
    const before = page.text[pos - 1];
    const after = page.text[pos];
    if (/\s/.test(before) || /\s/.test(after) || glueAfter.test(after) || glueBefore.test(before)) continue;
    const named = marks.filter(({ node }) => !node.hidden || node.tag === 'svg');
    const labels = [];
    for (const { node, side } of named) {
      const hit = structural.find(([, test]) => test(node));
      if (hit) labels.push((side === 'end' ? 'конец ' : 'начало ') + hit[0]);
    }
    const tags = named.map(({ node, side }) => (side === 'end' ? '</' : '<') + node.tag + '>').join('');
    const label = labels.length ? 'граница ' + [...new Set(labels)].join(' / ') : 'граница тегов ' + tags;
    const context = page.text.slice(Math.max(0, pos - 20), pos) + '⟂' + page.text.slice(pos, pos + 20);
    spacing.fail(file, 'нет пробела: ' + label, clean(context));
  }
}

function checkSpacing(file, page) {
  // Report the smallest matching container once per occurrence.
  const seen = new Set();
  for (const node of page.visible.toReversed()) {
    const label = node.tag === 'body' ? 'body' : container(node);
    if (!label) continue;
    scanSpacing(file, label, node.text, node.start, seen);
  }
  checkBoundaries(file, page);
}

function checkText(file, page) {
  function scan(label, text) {
    const normalized = clean(text);
    for (const pattern of forbidden) {
      const match = pattern.exec(normalized);
      if (match) copy.fail(file, 'устаревший текст в ' + label, match[0]);
    }
  }
  scan('body', page.body);
  // Prices belong to the six tiles on the home page and nowhere else.
  const prices = page.body.match(/€/g)?.length ?? 0;
  const expectedPrices = file === home ? services.filter(service => service.startPrice).length : 0;
  if (prices !== expectedPrices) copy.fail(file, 'ожидалось цен: ' + expectedPrices + ', найдено ' + prices);
  let foundRobots = false;
  for (const { tag, attr, text } of page.visible) {
    if (tag === 'title') {
      scan(tag, text);
      scanSpacing(file, 'title', clean(text));
    }
    if (tag === 'meta' && attr.name?.toLowerCase() === 'description') {
      scan('description', attr.content ?? '');
      scanSpacing(file, 'description', clean(attr.content ?? ''));
    }
    if (tag === 'meta' && attr.name?.toLowerCase() === 'robots') {
      foundRobots = true;
      if (!/^noindex\s*,\s*nofollow$/i.test(attr.content?.trim())) {
        robots.fail(file, 'неверный robots', attr.content);
      }
    }
    if (file === contact && tag === 'option' && /Motorreparatur/i.test(text)) {
      copy.fail(file, 'устаревший вариант в option', text);
    }
  }
  if (!foundRobots) robots.fail(file, 'нет meta robots');
  checkSpacing(file, page);
}

function checkMeta(file, page) {
  const titles = page.visible.filter(n => n.tag === 'title');
  if (titles.length !== 1 || !clean(titles[0].text)) {
    meta.fail(file, 'ожидался ровно один непустой <title>, найдено ' + titles.length);
  }
  const descriptions = page.visible.filter(n => n.tag === 'meta' && n.attr.name?.toLowerCase() === 'description');
  if (descriptions.length !== 1 || !clean(descriptions[0].attr.content ?? '')) {
    meta.fail(file, 'ожидался ровно один непустой meta description, найдено ' + descriptions.length);
  }
  if (file === home) {
    const stand = 'Stand ' + workshop.reviews.checkedMonth;
    const note = page.visible.find(n => hasClass(n, 'reviews__note'));
    if (!note || !note.text.includes(stand) || !note.text.includes('Keine Prüfung, ob die Bewertungen von Werkstattkunden stammen.')) {
      meta.fail(file, 'под карточкой отзывов нет даты сверки или пометки о непроверке', note ? clean(note.text) : '(нет .reviews__note)');
    }
  }
  if (file === contact) {
    const section = page.visible.find(n => n.tag === 'section' && n.attr.id === 'bewertungen');
    if (!section) {
      meta.fail(file, 'нет блока #bewertungen');
    } else {
      const hasLink = page.visible.some(n => n.tag === 'a' && n.attr.href === workshop.reviews.url && ancestor(n, p => p === section));
      if (!hasLink) meta.fail(file, 'в #bewertungen нет ссылки на отзывы Google Maps');
      if (section.text.includes(workshop.reviews.rating) || section.text.includes(String(workshop.reviews.count))) {
        meta.fail(file, 'на странице контактов дублируется ручной рейтинг', clean(section.text));
      }
    }
  }
}

function checkSchema(page) {
  const scripts = page.nodes.filter(n => n.tag === 'script' && /^application\/ld\+json$/i.test(n.attr.type ?? ''));
  if (scripts.length !== 1) {
    meta.fail(home, 'ожидался один JSON-LD, найдено ' + scripts.length);
    return;
  }
  let data;
  try {
    data = JSON.parse(scripts[0].raw);
  } catch (error) {
    meta.fail(home, 'JSON-LD не парсится', error.message);
    return;
  }
  const fail = (reason, value = '') => meta.fail(home, 'JSON-LD: ' + reason, value === '' ? '' : JSON.stringify(value));
  if (data['@context'] !== 'https://schema.org') fail('неверный @context', data['@context']);
  if (data['@type'] !== 'AutoRepair') fail('@type должен быть AutoRepair', data['@type']);
  if (data.name !== workshop.name) fail('неверный name', data.name);
  const [postalCode, ...locality] = workshop.city.split(' ');
  if (data.address?.postalCode !== postalCode) fail('неверный address.postalCode', data.address?.postalCode);
  if (data.address?.addressLocality !== locality.join(' ')) fail('неверный address.addressLocality', data.address?.addressLocality);
  const hours = data.openingHoursSpecification;
  if (!Array.isArray(hours) || !hours.length) fail('openingHoursSpecification пустой', hours);
  else {
    const bad = JSON.stringify(hours, (key, value) => (value === undefined ? '__undefined__' : value));
    if (/null|__undefined__/.test(bad) || hours.some(h => !h.dayOfWeek?.length || !h.opens || !h.closes)) {
      fail('неполные openingHoursSpecification', hours);
    }
  }
  if ('founder' in data) fail('неподтверждённое поле founder', data.founder);
  if ('aggregateRating' in data) fail('недопустимое поле aggregateRating', data.aggregateRating);
}

// Resolve as a browser would, keeping a project prefix to detect paths
// escaping dist. Both ../kontakt/ and ../kontakt/index.html are valid.
function resolveLink(file, value) {
  const url = new URL(value, 'https://site.invalid/dist/' + file);
  if (/^(?:[a-z][\w+.-]*:|\/\/)/i.test(value)) return { url };
  let target = decodeURIComponent(url.pathname).replace(/^\/dist\//, '');
  if (target.endsWith('/') || target === '') target += 'index.html';
  return { url, target, fragment: decodeURIComponent(url.hash.slice(1)) };
}

const callbackLinks = [];
function checkLink(file, value, resource, anchor = false) {
  let link;
  try {
    link = resolveLink(file, value.trim());
  } catch {
    local.fail(file, 'неверный URL', value);
    return;
  }
  const { url, target, fragment } = link;
  if (target === undefined) {
    if (resource && url.protocol !== 'data:') external.fail(file, 'внешний ресурс', value);
    return;
  }
  if (!files.has(target)) {
    local.fail(file, 'нет файла ' + target, value);
  } else if (fragment && !pages.get(target)?.ids.has(fragment)) {
    local.fail(file, 'нет id="' + fragment + '" в ' + target, value);
  }
  if (anchor && servicePages.has(file) && url.searchParams.has('leistung')) {
    if (target !== contact || fragment !== 'rueckruf') {
      callbacks.fail(file, 'неверная ссылка на форму', value);
    } else {
      callbackLinks.push({ file, key: url.searchParams.get('leistung'), value });
    }
  }
}

function checkCss(file, css) {
  const source = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const match of source.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*))\s*\)/gi)) {
    checkLink(file, match[1] ?? match[2] ?? match[3], true);
  }
  // @import "https://…" loads without url(); @import url(…) is covered above.
  for (const match of source.matchAll(/@import\s+(?:"([^"]*)"|'([^']*)')/gi)) {
    checkLink(file, match[1] ?? match[2], true);
  }
}

const resourceRel = /\b(?:stylesheet|preload|modulepreload|icon|preconnect|dns-prefetch|prefetch|manifest)\b/i;

function checkLinks(file, page) {
  for (const { tag, attr, raw } of page.nodes) {
    if ('href' in attr) {
      const resource = tag === 'link' ? resourceRel.test(attr.rel ?? '') : !['a', 'area'].includes(tag);
      checkLink(file, attr.href, resource, tag === 'a');
    }
    if ('src' in attr) checkLink(file, attr.src, true);
    for (const list of [attr.srcset, attr.imagesrcset]) {
      if (list === undefined) continue;
      // A data URL can contain commas. Descriptors end at the next comma.
      for (const [, url] of list.matchAll(/(?:^|,)\s*(data:\S*?(?=,\s|\s|$)|[^\s,]+)[^,]*/gi)) {
        checkLink(file, url, true);
      }
    }
    if (tag === 'style') checkCss(file, raw);
    if (attr.style) checkCss(file, attr.style);
  }
}

function localTarget(file, src) {
  try {
    const { target } = resolveLink(file, src);
    return files.has(target) ? target : undefined;
  } catch {
    // checkLink reports malformed URLs.
  }
}

function checkServiceMore(file, page) {
  const service = serviceByFile.get(file);
  if (!service) return;
  const expectedRelated = services.filter(candidate => candidate.group === service.group && candidate.id !== service.id);
  const nav = page.visible.find(n => n.tag === 'nav' && hasClass(n, 'service-more'));
  if (!nav) {
    local.fail(file, 'нет блока навигации .service-more');
    return;
  }
  const hasCatalogLink = page.visible.some(n => n.tag === 'a' && ancestor(n, p => p === nav)
    && !ancestor(n, p => hasClass(p, 'service-more__list'))
    && localTarget(file, n.attr.href ?? '') === 'leistungen/index.html');
  if (!hasCatalogLink) local.fail(file, 'в .service-more нет ссылки на каталог /leistungen/');
  const list = page.visible.find(n => n.tag === 'ul' && hasClass(n, 'service-more__list') && ancestor(n, p => p === nav));
  const links = list ? page.visible.filter(n => n.tag === 'a' && ancestor(n, p => p === list)) : [];
  const actual = links.map(a => localTarget(file, a.attr.href ?? '') + ':' + clean(a.text));
  const expectedEntries = expectedRelated.map(other => 'leistungen/' + other.id + '/index.html:' + other.title);
  if (actual.length !== expectedEntries.length || actual.some((entry, i) => entry !== expectedEntries[i])) {
    local.fail(file, 'неверный список соседних услуг в .service-more', actual.join(', ') || '(пусто)');
  }
}

function checkPartners(file, page) {
  const heading = page.visible.find(n => /^h[1-6]$/.test(n.tag) && clean(n.text) === 'Unsere Partner');
  if (!heading) partners.fail(file, 'нет заголовка Unsere Partner');
  const section = heading && ancestor(heading, p => p.tag === 'section');
  if (heading && !section) partners.fail(file, 'заголовок Unsere Partner вне <section>');
  const nodes = section ? page.visible.filter(n => ancestor(n, p => p === section)) : page.visible;
  const imgs = nodes.filter(n => n.tag === 'img');
  const images = new Set(imgs.map(n => n.attr.src && localTarget(file, n.attr.src)).filter(Boolean));
  if (imgs.length !== 3 || images.size !== 3) {
    partners.fail(file, 'ожидалось ровно 3 разных <img> в Unsere Partner', imgs.length + ' img, ' + images.size + ' файлов');
  }
  const kungel = nodes.filter(n => n.tag === 'a' && n.attr.href === 'https://www.ibkungel.de/');
  if (!kungel.length) partners.fail(file, 'нет ссылки на https://www.ibkungel.de/');
  const wrapsLogo = kungel.some(a => nodes.some(n => n.tag === 'img' && ancestor(n, p => p === a)
    && /^media\/kungel-logo\.\w+$/i.test(localTarget(file, n.attr.src ?? '') ?? '')));
  if (kungel.length && !wrapsLogo) partners.fail(file, 'ссылка на ibkungel.de не оборачивает kungel-logo.*');
  for (const logo of ['gtue-pruefstuetzpunkt.png', 'castrol-service.webp', 'kungel-logo.*']) {
    const found = logo === 'kungel-logo.*'
      ? [...images].some(src => /^media\/kungel-logo\.\w+$/i.test(src))
      : images.has('media/' + logo);
    if (!found) partners.fail(file, 'нет локального изображения партнёра', logo);
  }
}

// Minimal DOM, just enough for the inline callback script on /kontakt/.
function runCallbackScript(page, source, search, submit) {
  const listeners = new Map();
  // defineProperties keeps the getters and setters of `extra` live.
  const element = (id, extra = {}) => Object.defineProperties({
    id, hidden: false, value: '', textContent: '', attributes: new Map(),
    setAttribute(key, value) { this.attributes.set(key, String(value)); },
    removeAttribute(key) { this.attributes.delete(key); },
    focus() {},
    addEventListener(type, handler) { listeners.set(id + ':' + type, handler); },
  }, Object.getOwnPropertyDescriptors(extra));
  const select = page.visible.find(n => n.tag === 'select' && n.attr.id === 'callback-service');
  const options = page.visible
    .filter(n => n.tag === 'option' && ancestor(n, p => p === select))
    .map(n => ({ value: n.attr.value ?? clean(n.text), text: clean(n.text) }));
  let selected = options[0] ?? null;
  const service = element('callback-service', {
    options,
    get value() { return selected?.value ?? ''; },
    set value(next) { selected = options.find(option => option.value === String(next)) ?? null; },
    get selectedOptions() { return selected ? [selected] : []; },
  });
  const formNode = page.visible.find(n => n.tag === 'form' && n.attr.id === 'callback-form');
  const fields = {
    name: element('callback-name'),
    tel: element('callback-tel'),
    service,
    message: element('callback-message'),
    ...Object.fromEntries(['vehicle', 'hsn', 'tsn', 'year', 'date', 'time'].map(key => [key, element('callback-' + key)])),
  };
  const form = element('callback-form', {
    hidden: true,
    dataset: { email: formNode?.attr['data-email'] },
    elements: { namedItem: key => fields[key] ?? null },
  });
  const byId = {
    'callback-form': form,
    'callback-fallback': element('callback-fallback'),
    'callback-name-error': element('callback-name-error'),
    'callback-tel-error': element('callback-tel-error'),
    'callback-status': element('callback-status', { hidden: true }),
    ...Object.fromEntries(['hsn', 'tsn', 'year', 'date'].map(key => ['callback-' + key + '-error', element('callback-' + key + '-error', { hidden: true })])),
  };
  const location = { search, href: 'https://site.invalid/kontakt/' + search };
  const context = vm.createContext({
    window: { location },
    document: { getElementById: id => byId[id] ?? null },
    URLSearchParams,
  });
  vm.runInContext(source, context, { filename: 'kontakt/index.html <script>', timeout: 1000 });
  const result = { value: service.value, formHidden: form.hidden, fallbackHidden: byId['callback-fallback'].hidden };
  if (submit) {
    fields.name.value = 'Max Muster';
    fields.tel.value = '+49 30 1234567';
    for (const [key, value] of Object.entries(submit.values ?? {})) fields[key].value = value;
    const handler = listeners.get('callback-form:submit');
    if (!handler) throw new Error('нет обработчика submit');
    handler({ preventDefault() {} });
    result.href = location.href;
  }
  return result;
}

function parseMailto(href) {
  const match = /^mailto:([^?]*)\?(.*)$/s.exec(href ?? '');
  if (!match) return;
  const query = match[2];
  const parts = query.split('&');
  // Every value must be percent-encoded: no raw &, ?, #, spaces or non-ASCII.
  const encoded = /^[\x21-\x7e]*$/.test(query) && !/[?#]/.test(query) && parts.length === 2;
  const params = Object.fromEntries(parts.map(part => {
    const [key, value = ''] = part.split('=');
    try {
      return [key, decodeURIComponent(value)];
    } catch {
      return [key, undefined];
    }
  }));
  return { to: match[1], encoded, subject: params.subject, body: params.body };
}

function checkCallbackScript(page) {
  const scripts = page.visible.filter(n => n.tag === 'script' && !n.attr.src && !/json/i.test(n.attr.type ?? ''));
  const form = scripts.filter(({ raw }) => raw.includes('callback-form'));
  if (form.length !== 1) {
    callbacks.fail(contact, 'ожидался один inline <script> формы, найдено ' + form.length);
    return;
  }
  const source = form[0].raw;
  const names = new Map();
  for (const service of services) for (const job of service.jobs) names.set(jobKey(service, job), job.name);
  const aliases = new Map([['beleuchtung', 'batterie']]);
  const cases = [
    ...new Set(callbackLinks.map(link => link.key)),
    '', 'unbekannt',
  ];
  for (const key of cases) {
    const search = key ? '?leistung=' + encodeURIComponent(key) : '';
    const resolved = aliases.get(key) ?? key;
    const expectedValue = names.has(resolved) ? resolved : '';
    const expectedName = names.get(resolved);
    let result;
    try {
      result = runCallbackScript(page, source, search, true);
    } catch (error) {
      callbacks.fail(contact, 'скрипт формы упал для ' + (search || 'прямого входа'), error.message);
      continue;
    }
    const label = search || '(без параметра)';
    if (result.value !== expectedValue) {
      callbacks.fail(contact, 'serviceField.value для ' + label + ' ожидается «' + expectedValue + '»', result.value || '(пусто)');
    }
    if (result.formHidden || !result.fallbackHidden) callbacks.fail(contact, 'форма не показана после скрипта', label);
    const mail = parseMailto(result.href);
    if (!mail) {
      callbacks.fail(contact, 'после отправки нет mailto: для ' + label, result.href);
      continue;
    }
    if (mail.to !== workshop.email) callbacks.fail(contact, 'mailto: неверный адрес', mail.to);
    if (!mail.encoded) callbacks.fail(contact, 'mailto: значения не закодированы для ' + label, result.href);
    const subject = expectedName ? 'Rückrufanfrage – ' + expectedName : 'Rückrufanfrage';
    if (mail.subject !== subject) callbacks.fail(contact, 'subject для ' + label + ' ожидается «' + subject + '»', mail.subject);
    const lines = (mail.body ?? '').split('\r\n');
    const leistung = lines.filter(line => line.startsWith('Leistung:'));
    if (expectedName ? leistung.join() !== 'Leistung: ' + expectedName : leistung.length) {
      callbacks.fail(contact, 'строка Leistung в body для ' + label, leistung.join(' | ') || '(нет)');
    }
  }

  // Vehicle data and the preferred appointment reach the draft, bad input blocks it.
  const values = { vehicle: 'VW Golf', hsn: '0603', tsn: 'abc', year: '2015', date: '2099-01-05', time: 'vormittags' };
  const expected = ['Fahrzeug: VW Golf', 'HSN: 0603', 'TSN: ABC', 'Erstzulassung: 2015', 'Wunschtermin: 05.01.2099, vormittags'];
  try {
    const lines = parseMailto(runCallbackScript(page, source, '', { values }).href)?.body?.split('\r\n') ?? [];
    for (const line of expected) if (!lines.includes(line)) callbacks.fail(contact, 'нет строки в письме', line);
    for (const bad of [{ hsn: '12' }, { tsn: 'A' }, { year: '15' }, { date: '2099-01-04' }, { date: '2000-01-03' }]) {
      const { href } = runCallbackScript(page, source, '', { values: bad });
      if (href.startsWith('mailto:')) callbacks.fail(contact, 'форма приняла неверное значение', JSON.stringify(bad));
    }
  } catch (error) {
    callbacks.fail(contact, 'скрипт формы упал на данных о машине', error.message);
  }
}

function checkCallbacks(page) {
  if (callbackLinks.length !== 33) callbacks.fail('leistungen/', 'ожидалось 33 ссылки, найдено ' + callbackLinks.length);
  const select = page.visible.find(n => n.tag === 'select' && n.attr.id === 'callback-service');
  if (!select) callbacks.fail(contact, 'нет select#callback-service');
  const options = new Map();
  const labels = new Set();
  for (const node of page.visible) {
    if (node.tag !== 'option' || !select || !ancestor(node, p => p === select)) continue;
    const label = clean(node.text);
    const key = node.attr.value;
    if (label && labels.has(label)) callbacks.fail(contact, 'повторяется текст option', label);
    if (options.has(key)) callbacks.fail(contact, 'повторяется value у option', key);
    labels.add(label);
    options.set(key, label);
  }

  const scripts = page.visible.filter(n => n.tag === 'script' && !/json/i.test(n.attr.type ?? ''));
  const alias = scripts.some(({ raw }) => {
    const js = raw.replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '');
    return /\[\s*["']beleuchtung["']\s*,\s*["']batterie["']\s*\]/.test(js)
      || /(?:\bbeleuchtung\b|["']beleuchtung["'])\s*:\s*["']batterie["']/.test(js)
      || /={2,3}\s*["']beleuchtung["']\s*\?\s*["']batterie["']/.test(js);
  });
  if (!alias || !options.has('batterie')) callbacks.fail(contact, 'нет алиаса beleuchtung → batterie или целевой опции');
  for (const service of services) {
    const file = 'leistungen/' + service.id + '/index.html';
    const links = callbackLinks.filter(link => link.file === file);
    if (links.length !== service.jobs.length) callbacks.fail(file, 'число ссылок не совпадает с числом работ');
    // The detail page renders one link per job in catalog order.
    for (const [index, job] of service.jobs.entries()) {
      const key = jobKey(service, job);
      if (links[index]?.key !== key) callbacks.fail(file, 'ожидалась ссылка для ' + key, links[index]?.value);
      const resolved = key === 'beleuchtung' ? 'batterie' : key;
      if (options.get(resolved) !== job.name) callbacks.fail(contact, 'для ' + resolved + ' ожидается ' + job.name, options.get(resolved));
    }
  }
  for (const [key, label] of [['motor', 'Motordiagnose'], ['abschleppen', 'Fahrzeugannahme nach dem Abschleppen'], ['batterie', 'Licht und Batterie prüfen']]) {
    const actual = options.get(key) ?? '';
    if (!callbackLinks.some(link => link.key === key)) callbacks.fail('leistungen/', 'нет ссылки для ' + key);
    if (actual !== label) {
      callbacks.fail(contact, 'для ' + key + ' ожидается ' + label, actual || '(нет опции)');
    }
  }
  checkCallbackScript(page);
}

function sectionAfter(page, heading) {
  const headings = page.visible.filter(n => /^h[1-6]$/.test(n.tag));
  const next = headings.find(n => n.start >= heading.end && n.tag <= heading.tag);
  return clean(page.text.slice(heading.end, next?.start));
}

function checkLegal(file, page, required) {
  const main = page.visible.find(n => n.tag === 'main');
  const text = clean(main?.text ?? page.body);
  for (const phrase of required) {
    const found = phrase instanceof RegExp ? phrase.test(text) : text.includes(phrase);
    if (!found) legal.fail(file, 'отсутствует обязательный текст', String(phrase));
  }
  if (file === imprint) {
    const href = 'https://www.gesetze-im-internet.de/hwo/';
    if (!page.visible.some(n => n.tag === 'a' && n.attr.href === href)) {
      legal.fail(file, 'нет ссылки <a href="' + href + '">');
    }
  }
  if (file === privacy) {
    const instagram = page.visible.find(n => /^h[1-6]$/.test(n.tag) && clean(n.text) === 'Instagram');
    const section = instagram ? sectionAfter(page, instagram) : '';
    if (!/Speicherdauer|Löschung|gelöscht|dieselben Kriterien/i.test(section)) {
      legal.fail(file, 'нет критерия срока хранения в разделе Instagram');
    }
  }
}

async function checkRobotsTxt() {
  // Demo build: crawlers stay out. A production domain needs this check
  // parameterised (e.g. by DEMO_HOST) instead of requiring Disallow: /.
  if (!files.has('robots.txt')) {
    robots.fail('robots.txt', 'нет dist/robots.txt');
    return;
  }
  const lines = (await readFile(path.join(dist, 'robots.txt'), 'utf8')).split(/\r?\n/).map(line => line.trim());
  if (!lines.includes('User-agent: *')) robots.fail('robots.txt', 'нет строки User-agent: *');
  if (!lines.includes('Disallow: /')) robots.fail('robots.txt', 'нет строки Disallow: /');
}

async function run() {
  const entries = await readdir(dist, { recursive: true, withFileTypes: true });
  for (const entry of entries) {
    if (entry.isFile()) files.add(path.relative(dist, path.join(entry.parentPath, entry.name)).split(path.sep).join('/'));
  }
  if (services.length !== 23 || servicePages.size !== 23) {
    inventory.fail('src/data/workshop.ts', 'ожидалось 23 уникальных услуги, найдено ' + servicePages.size);
  }
  for (const file of expected) if (!files.has(file)) inventory.fail(file, 'нет страницы');
  for (const file of [...files].sort()) {
    if (!/\.(?:html|css|m?js|svg|json|xml|txt|webmanifest)$/i.test(file)) continue;
    const source = await readFile(path.join(dist, file), 'utf8');
    for (const match of source.matchAll(/(?:mann-filter|bosch)-logo/gi)) {
      partners.fail(file, 'ссылка на старый логотип', match[0]);
    }
    if (file.endsWith('.css')) checkCss(file, source);
    if (!file.endsWith('.html')) continue;
    if (!expected.has(file)) inventory.fail(file, 'лишняя страница');
    if (!source.trim()) inventory.fail(file, 'пустой файл');
    const page = parse(source);
    if (!page.visible.some(n => n.tag === 'body' && clean(n.text))) inventory.fail(file, 'нет текста в body');
    pages.set(file, page);
  }

  for (const [file, page] of pages) {
    checkText(file, page);
    checkMeta(file, page);
    checkLinks(file, page);
    if (servicePages.has(file)) checkServiceMore(file, page);
    if (partnerPages.includes(file)) checkPartners(file, page);
  }
  if (pages.has(home)) checkSchema(pages.get(home));
  await checkRobotsTxt();
  if (pages.has(contact)) checkCallbacks(pages.get(contact));
  else callbacks.fail(contact, 'нет страницы с формой');
  for (const file of partnerPages) if (!pages.has(file)) partners.fail(file, 'нет страницы с партнёрами');
  for (const file of [imprint, privacy]) if (!pages.has(file)) legal.fail(file, 'нет юридической страницы');
  if (pages.has(imprint)) checkLegal(imprint, pages.get(imprint), [
    '§ 5', /Digitale-Dienste-Gesetz|\bDDG\b/, 'Roman Krich', '+49 176 223 558 22', '+49 3302 4945199', 'DE323012719',
    'Handwerkskammer Potsdam', 'Anlage A Nr. 20 HwO', '§ 36 VSBG', 'weder bereit noch verpflichtet',
  ]);
  if (pages.has(privacy)) checkLegal(privacy, pages.get(privacy), [
    'karo-motors.de', 'GoDaddy', 'WhatsApp', 'Instagram', 'Google Maps', 'Art. 21', 'Art. 77', 'Landesbeauftragte',
  ]);

  for (const { name, errors } of [inventory, copy, meta, partners, external, local, spacing, callbacks, legal, robots]) {
    console.log(errors.size ? 'FAIL' : 'PASS', name);
    if (errors.size) process.exitCode = 1;
    for (const [message, paths] of errors) {
      console.log('  файл:', [...paths].join(', '), '|', message);
    }
  }
}

run().catch(error => {
  console.error('FAIL', 'файл:', error.path ?? 'dist/', '| причина:', error.message);
  process.exitCode = 1;
});

/* Roboto: только latin + cyrillic (RU/FR), без greek/math/vietnamese */
import '@fontsource/roboto/latin-400.css'
import '@fontsource/roboto/latin-500.css'
import '@fontsource/roboto/latin-600.css'
import '@fontsource/roboto/latin-700.css'
import '@fontsource/roboto/latin-ext-400.css'
import '@fontsource/roboto/latin-ext-500.css'
import '@fontsource/roboto/latin-ext-600.css'
import '@fontsource/roboto/latin-ext-700.css'
import '@fontsource/roboto/cyrillic-400.css'
import '@fontsource/roboto/cyrillic-500.css'
import '@fontsource/roboto/cyrillic-600.css'
import '@fontsource/roboto/cyrillic-700.css'
import '@fontsource/roboto/cyrillic-ext-400.css'
import '@fontsource/roboto/cyrillic-ext-500.css'
import '@fontsource/roboto/cyrillic-ext-600.css'
import '@fontsource/roboto/cyrillic-ext-700.css'
import './style.css'
import { asset } from './asset.js'
import {
  certificates,
  resumeByLang,
  linkedinHref,
  maxHref,
  telegramHref,
} from './data.js'
import {
  detectInitialLang,
  saveLang,
  tMeta,
  tUi,
  tAria,
  getCopy,
  getGroups,
} from './i18n.js'

const CERT_COUNT = certificates.length

const app = document.querySelector('#app')

const state = {
  lang: detectInitialLang(),
  openGroups: new Set(),
  activeCase: {}, // groupId -> caseId
  rememberedCases: {}, // groupId -> Set of caseIds
  popup: { open: false, items: [], index: 0 },
  activeNav: 'about',
  /** до этого времени скролл не двигает menu_select — клик по табу успевает «долететь» */
  navLockUntil: 0,
  /** пока lock: фиксируем 01/02 (иначе mid-scroll сбросит фото-анимацию) */
  navScrolledPin: null,
  navScrollPinActive: false,
}

let copy = getCopy(state.lang)
let groups = getGroups(state.lang)
const ui = (key) => tUi(state.lang, key)
const aria = (key) => tAria(state.lang, key)
const currentResume = () => resumeByLang[state.lang] || resumeByLang.ru

function syncDocumentLocale() {
  document.documentElement.lang = state.lang
  document.title = tMeta(state.lang, 'pageTitle') || 'Виктория Шелли. Портфолио'
}

function placeholderCount(n = 4) {
  return Array.from({ length: n }, (_, i) => i)
}

/** Галочка, глобус и шеврон для переключателя языков RU / EN / FR (inline SVG + currentColor) */
const LANG_CHECK_SVG =
  '<svg class="lang-switch__check" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M7.1625 13.5L2.8875 9.225L3.95625 8.15625L7.1625 11.3625L14.0438 4.48125L15.1125 5.55L7.1625 13.5Z" fill="currentColor"/></svg>'
const LANG_GLOBE_SVG =
  '<svg class="lang-switch__globe" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="1.8"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5" stroke="currentColor" stroke-width="1.6"/><path d="M2.8 9.2H21.2M2.8 14.8H21.2" stroke="currentColor" stroke-width="1.6"/></svg>'
const LANG_CHEVRON_SVG =
  '<svg class="lang-switch__chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.25 6.25L8 10L11.75 6.25" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'

const LANGS = [
  { code: 'ru', label: 'RU', native: 'Русский' },
  { code: 'en', label: 'EN', native: 'English' },
  { code: 'fr', label: 'FR', native: 'Français' },
]

/** Mobile accordion chevrons — inline, без <img>/BOM/404 рядом с заголовком кейса */
const CASE_CHEVRON_COLLAPSE =
  '<svg class="case-acc__chevron" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 15L7 10H17L12 15Z" fill="currentColor"/></svg>'
const CASE_CHEVRON_EXPAND =
  '<svg class="case-acc__chevron" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10 17V7L15 12L10 17Z" fill="currentColor"/></svg>'

/** Превью для thumbs / popup strip (у video — poster) */
function galleryThumbSrc(item) {
  if (!item) return null
  if (item.type === 'video') return item.poster || item.src
  return item.src || null
}

/** Play affordance на featured video (tap → popup) */
const FEATURED_PLAY_SVG = `<span class="materials__play" aria-hidden="true"><svg width="48" height="48" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="24" fill="rgba(0,0,0,0.55)"/><path d="M19 14.5v19l16-9.5-16-9.5z" fill="#fff"/></svg></span>`

/** Wide = горизонтально широкий кадр; иначе pillarbox / letterbox в чёрной рамке. */
const VIDEO_WIDE_ASPECT = 1.35

function isWideAspect(w, h) {
  return w > 0 && h > 0 && w / h >= VIDEO_WIDE_ASPECT
}

/** Только ассеты с src; без stub-плейтов. */
function caseGallery(caseItem) {
  if (!Array.isArray(caseItem?.gallery)) return []
  return caseItem.gallery.filter((item) => Boolean(item?.src))
}

/** Featured (слот 0) + thumbs → длина галереи popup; 0 если медиа нет. */
function galleryLength(caseItem) {
  return caseGallery(caseItem).length
}

function openCasePopup(caseItem, groupId, index = 0) {
  const gallery = caseGallery(caseItem)
  if (!gallery.length) return
  openPopup(gallery.length, index, {
    sources: gallery.map(galleryThumbSrc),
    gallery,
  })
}

function renderNav() {
  const resume = currentResume()
  const tabs = copy.nav
    .map(
      (item) => `
      <button class="nav__tab" type="button" data-nav="${item.id}" aria-controls="${item.id}">
        ${item.label}
      </button>`,
    )
    .join('')

  return `
    <header class="nav" id="site-nav">
      <div class="nav__tabs" role="tablist" aria-label="${aria('navSections')}">
        ${tabs}
        <div class="nav__indicator" id="nav-indicator" aria-hidden="true"></div>
      </div>
      <div class="nav__line" aria-hidden="true"></div>
      <div class="nav__header">
        <div class="nav__role-wrap">
          <p class="nav__role">
            <span class="nav__role-01">${copy.role}</span>
            <span class="nav__role-02">${copy.role} • ${copy.name} • ${copy.locationShort}</span>
          </p>
          <p class="nav__location">${copy.location}</p>
        </div>
        <div class="nav__photo-wrap">
          <img class="nav__photo" src="${asset('/assets/profile.webp')}" alt="${copy.name}" width="616" height="632" decoding="async" fetchpriority="high" />
        </div>
        <p class="nav__name">${copy.name}</p>
        <div class="nav__links" aria-label="${aria('navContacts')}">
          <a class="nav__link nav__link--accent" href="${maxHref}" data-external="max" target="_blank" rel="noopener noreferrer"><span class="nav__link-label">Max</span><span class="nav__link-match" aria-hidden="true">LinkedIn</span></a>
          <a class="nav__link nav__link--green" href="${resume.href}" data-external="resume" download="${resume.filename}">${ui('downloadResume')}</a>
          <a class="nav__link nav__link--accent" href="${linkedinHref}" data-external="linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
      <div class="lang-switch" data-lang-switch>
        <div class="lang-switch__segments" role="group" aria-label="${aria('langGroup')}">
          ${LANGS.map((l) => {
            const on = l.code === state.lang
            return `<button class="lang-switch__btn${on ? ' is-active' : ''}" type="button" data-lang="${l.code}" aria-pressed="${on}">${on ? LANG_CHECK_SVG : ''}<span>${l.label}</span></button>`
          }).join('')}
        </div>
        <button
          class="lang-switch__trigger"
          type="button"
          data-lang-trigger
          aria-haspopup="menu"
          aria-expanded="false"
          aria-controls="lang-menu"
          aria-label="${aria('langSelect')}"
        >
          ${LANG_GLOBE_SVG}
          <span class="lang-switch__current" data-lang-current>${state.lang.toUpperCase()}</span>
          ${LANG_CHEVRON_SVG}
        </button>
        <div class="lang-switch__menu" id="lang-menu" role="menu" aria-label="${aria('langGroup')}" hidden>
          ${LANGS.map((l) => {
            const on = l.code === state.lang
            return `<button class="lang-switch__option${on ? ' is-active' : ''}" type="button" role="menuitemradio" data-lang-option="${l.code}" aria-checked="${on}"><span class="lang-switch__option-code">${l.label}</span><span class="lang-switch__option-name">${l.native}</span><span class="lang-switch__option-check" aria-hidden="true">${on ? LANG_CHECK_SVG : ''}</span></button>`
          }).join('')}
        </div>
      </div>
    </header>`
}

function renderSocialRow({ middle = 'resume' } = {}) {
  const resume = currentResume()
  /* Desktop: текст как D2; mobile: иконки Figma 17:4007 (через CSS). */
  const middleBtn =
    middle === 'telegram'
      ? `<a class="btn btn--accent btn--md" href="${telegramHref}" data-external="telegram" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
        <img class="btn__icon" src="${asset('/assets/icon-telegram.svg')}" alt="" width="16" height="14" />
        <span class="btn__label btn__label--full">Telegram</span>
      </a>`
      : `<a class="btn btn--green btn--md" href="${resume.href}" data-external="resume" download="${resume.filename}">
        <img class="btn__icon" src="${asset('/assets/icon-resume.svg')}" alt="" width="16" height="15" />
        <span class="btn__label btn__label--full">${ui('downloadResume')}</span>
        <span class="btn__label btn__label--short">${ui('resumeShort')}</span>
      </a>`
  return `
    <div class="btn-row btn-row--social">
      <a class="btn btn--accent btn--md" href="${maxHref}" data-external="max" target="_blank" rel="noopener noreferrer" aria-label="Max">
        <img class="btn__icon" src="${asset('/assets/icon-max.svg')}" alt="" width="16" height="16" />
        <span class="btn__label btn__label--full">Max</span>
        <span class="btn__match" aria-hidden="true">LinkedIn</span>
      </a>
      ${middleBtn}
      <a class="btn btn--accent btn--md" href="${linkedinHref}" data-external="linkedin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <img class="btn__icon" src="${asset('/assets/icon-linkedin.svg')}" alt="" width="16" height="15" />
        <span class="btn__label btn__label--full">LinkedIn</span>
      </a>
    </div>`
}

function renderCollapsedCard(group) {
  /* desktop only: background-image (img дублировал запрос и был display:none) */
  const mediaStyle = group.image
    ? ` style="background-image:url('${group.image}')"`
    : ''
  return `
    <article
      class="case-card"
      data-group="${group.id}"
      tabindex="0"
      role="button"
      aria-expanded="false"
      aria-label="${group.title}"
    >
      <div class="case-card__collapsed">
        <div class="case-card__media" aria-hidden="true"${mediaStyle}></div>
        <div class="case-card__body">
          <h3 class="case-card__title">${group.title}</h3>
          <div class="case-card__desc">
            <p class="case-card__teaser">${group.body}</p>
          </div>
        </div>
        <div class="case-card__action">
          <span class="btn btn--ghost">${ui('more')}</span>
        </div>
      </div>
      <div class="case-open" hidden></div>
    </article>`
}

function renderCaseMaterials(group, active, { arrowSm = false } = {}) {
  const gallery = caseGallery(active)
  const materialCount = Math.max(0, gallery.length - 1)
  const thumbsScroll = materialCount >= 5
  const thumbs = gallery
    .slice(1)
    .map((item, i) => {
      const src = galleryThumbSrc(item)
      const img = src
        ? `<img class="materials__thumb-img" src="${src}" alt="" decoding="async" />`
        : ''
      return `
      <button
        class="materials__thumb"
        type="button"
        data-open-popup="${group.id}"
        data-case-id="${active.id}"
        data-popup-index="${i + 1}"
        aria-label="${aria('materialItem')} ${i + 2}"
      >${img}</button>`
    })
    .join('')

  /* Inline arrows — UTF-8 BOM in public SVG broke <img> icons after reskin recolor */
  const arrow = arrowSm
    ? `<svg class="resource-link__arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3.6 2.88H7.08c.95 0 1.42 0 1.71.29.29.29.29.76.29 1.7v3.5M2.88 9.08l5.73-5.73" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    : `<svg class="resource-link__arrow" width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M14.42 11.56H28.42c3.8 0 5.68 0 6.84 1.16 1.16 1.16 1.18 3.06 1.18 6.82v14.04M11.56 36.44l23-23" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  const gifChip = active.gifNeeded
    ? `<div class="materials__gif-chip" role="status"${active.gifNote ? ` title="${active.gifNote}"` : ''}>Нужен GIF${active.gifNote ? ` — ${active.gifNote}` : ''}</div>`
    : ''
  const links = (active.links || [])
    .filter((link) => link.href && link.href !== '#')
    .map((link) => {
      const label = `<span>${link.label}</span>`
      /* mobile Figma: стрелка слева; desktop: справа */
      const inner = arrowSm ? `${arrow}${label}` : `${label}${arrow}`
      return `
      <a class="resource-link" href="${link.href}" target="_blank" rel="noopener noreferrer">
        ${inner}
      </a>`
    })
    .join('')

  const featuredItem = gallery[0]
  let featured = ''
  if (featuredItem?.type === 'video' && featuredItem?.src) {
    const poster = featuredItem.poster || ''
    const img = poster
      ? `<img class="materials__featured-poster" src="${poster}" alt="" decoding="async" data-video-src="${featuredItem.src}" />`
      : `<img class="materials__featured-poster" alt="" decoding="async" data-video-src="${featuredItem.src}" />`
    featured = `<button
          class="materials__featured materials__featured--video"
          type="button"
          data-open-popup="${group.id}"
          data-case-id="${active.id}"
          data-popup-index="0"
          aria-label="${aria('watchVideo')}"
        ><span class="materials__featured-frame">${img}${FEATURED_PLAY_SVG}</span></button>`
  } else if (featuredItem?.src) {
    featured = `<button
          class="materials__featured"
          type="button"
          data-open-popup="${group.id}"
          data-case-id="${active.id}"
          data-popup-index="0"
          aria-label="${aria('openMaterial')}"
        ><img class="materials__featured-img" src="${featuredItem.src}" alt="" decoding="async" /></button>`
  }

  const thumbsBlock = materialCount
    ? `<div class="materials__thumbs${thumbsScroll ? ' materials__thumbs--scroll' : ''}"${thumbsScroll ? ' data-thumbs-scroll' : ''}>${thumbs}</div>`
    : ''

  return { featured, thumbs, thumbsBlock, thumbsScroll, links, gifChip }
}

const RU_VOWELS = new Set('аеёиоуыэюя')
const RU_STICKY = new Set('йьъ')

/** Перенос по слогам: одна гласная на слог, й/ь/ъ не отрываются, одну букву не оставляем. */
function hyphenateRuWord(word) {
  if (word.length < 4) return word
  const lower = word.toLowerCase()
  const vowels = []
  for (let i = 0; i < lower.length; i++) {
    if (RU_VOWELS.has(lower[i])) vowels.push(i)
  }
  if (vowels.length < 2) return word

  const breaks = []
  for (let v = 0; v < vowels.length - 1; v++) {
    const right = vowels[v + 1]
    let splitAt = right
    if (right - vowels[v] > 1) {
      splitAt = right - 1
      if (RU_STICKY.has(lower[splitAt])) splitAt = right
    }
    if (splitAt < 2 || splitAt > word.length - 2) continue
    if (RU_STICKY.has(lower[splitAt])) continue
    breaks.push(splitAt)
  }

  const points = []
  for (let i = 0; i < breaks.length; i++) {
    const prev = points.length ? points[points.length - 1] : 0
    const next = i + 1 < breaks.length ? breaks[i + 1] : word.length
    if (breaks[i] - prev < 2 || next - breaks[i] < 2) continue
    points.push(breaks[i])
  }
  if (!points.length) return word

  let out = ''
  let from = 0
  for (const at of points) {
    out += word.slice(from, at) + '\u00AD'
    from = at
  }
  return out + word.slice(from)
}

function hyphenateRu(text) {
  return String(text).replace(/[А-Яа-яЁё]+/g, hyphenateRuWord)
}

function renderSummary(active) {
  const text = String(active.summary || '').trim()
  if (!text) return ''
  return `<div class="case-summary"><p class="case-summary__text">${hyphenateRu(text)}</p></div>`
}

function renderCaseGap(active) {
  const text = String(active.gap || '').trim()
  if (!text) return ''
  return `<p class="case-gap">${hyphenateRu(text)}</p>`
}

function renderGroupFooter(group) {
  return `
    <div class="case-open__footer">
      <p class="case-open__group-hint">${group.title}</p>
      <button class="btn btn--ghost" type="button" data-collapse="${group.id}">${ui('collapse')}</button>
    </div>`
}

/** Mobile Figma 17:4239 / 16:3517 — аккордеон кейсов внутри открытой группы */
function renderOpenInnerMobile(group) {
  const openIds =
    state.rememberedCases[group.id] ||
    new Set([state.activeCase[group.id] || group.cases[0]?.id].filter(Boolean))

  const items = group.cases
    .map((c) => {
      const expanded = openIds.has(c.id)
      const chevron = expanded ? CASE_CHEVRON_COLLAPSE : CASE_CHEVRON_EXPAND
      let body = ''
      if (expanded) {
        const { featured, thumbsBlock, links, gifChip } = renderCaseMaterials(group, c, {
          arrowSm: true,
        })
        body = `
          <div class="case-acc__body">
            ${renderSummary(c)}
            ${renderCaseGap(c)}
            <div class="materials">
              ${featured}
              ${thumbsBlock}
              ${gifChip}
              ${links}
            </div>
          </div>`
      }
      return `
        <div class="case-acc${expanded ? ' is-expanded' : ''}" data-case-acc="${group.id}" data-case-id="${c.id}">
          <button
            class="case-acc__header"
            type="button"
            data-case-toggle="${group.id}"
            data-case-id="${c.id}"
            aria-expanded="${expanded}"
          >
            ${chevron}
            <span class="case-acc__title">${c.title}</span>
          </button>
          ${body}
        </div>`
    })
    .join('')

  return `
    <div class="case-open__accordion" role="list">
      ${items}
    </div>
    ${renderGroupFooter(group)}`
}

function renderOpenInnerDesktop(group) {
  const activeId = state.activeCase[group.id] || group.cases[0]?.id
  const active = group.cases.find((c) => c.id === activeId) || group.cases[0]
  if (!active) return ''

  const nav = group.cases
    .map(
      (c) => `
      <button
        class="case-nav__item${c.id === active.id ? ' is-active' : ''}"
        type="button"
        data-case-nav="${group.id}"
        data-case-id="${c.id}"
      >${c.title}</button>`,
    )
    .join('')

  const { featured, thumbsBlock, links, gifChip } = renderCaseMaterials(group, active)

  return `
    <div class="case-open__sidebar" role="navigation" aria-label="${aria('groupCasesNav')}">
      ${nav}
    </div>
    <div class="case-open__content">
      <h4 class="case-open__title">${active.title}</h4>
      ${renderSummary(active)}
      ${renderCaseGap(active)}
      <div class="materials">
        <p class="materials__label">${ui('materialsLabel')}</p>
        ${featured}
        ${thumbsBlock}
        ${gifChip}
        ${links}
      </div>
      ${renderGroupFooter(group)}
    </div>`
}

function renderOpenInner(group) {
  return isMobileLayout() ? renderOpenInnerMobile(group) : renderOpenInnerDesktop(group)
}

function renderPopupThumbs(count, activeIndex = 0, sources = null) {
  return placeholderCount(Math.max(count, 1))
    .map((i) => {
      const src = sources?.[i]
      const bg = src
        ? ` style="background-image:url('${src}');background-size:cover;background-position:center"`
        : ''
      return `
      <button class="popup__thumb${i === activeIndex ? ' is-active' : ''}" type="button" data-popup-goto="${i}" aria-label="${aria('previewItem')} ${i + 1}"${bg}></button>`
    })
    .join('')
}

/** iOS / iPadOS → HID back chevron; Android & others → M3 close (X). Both dismiss popup. */
function isIosPlatform() {
  const ua = navigator.userAgent || ''
  if (/iPad|iPhone|iPod/.test(ua)) return true
  /* iPadOS 13+ may report as MacIntel with touch */
  return navigator.platform === 'MacIntel' && (navigator.maxTouchPoints || 0) > 1
}

/** Desktop: plain white X (no plate). Mobile: Figma circle + coral icon (iOS chevron / else X). */
function renderPopupCloseIcon() {
  if (!isMobileLayout()) {
    return `<img class="popup__close-icon" src="${asset('/assets/popup-close.svg')}" alt="" width="24" height="24" decoding="async" />`
  }
  const src = isIosPlatform()
    ? asset('/assets/popup-close-back.svg')
    : asset('/assets/popup-close-x.svg')
  return `<img class="popup__close-icon" src="${src}" alt="" width="55" height="55" decoding="async" />`
}

function popupCloseLabel() {
  return isMobileLayout() && isIosPlatform() ? aria('popupBack') : aria('popupClose')
}

function syncPopupCloseButton() {
  const btn = document.querySelector('#media-popup .popup__close')
  if (!btn) return
  btn.setAttribute('aria-label', popupCloseLabel())
  /* iOS back chevron → top-left; Android/desktop X → top-right */
  btn.classList.toggle('popup__close--back', isMobileLayout() && isIosPlatform())
  btn.innerHTML = renderPopupCloseIcon()
}

function renderPopup() {
  const closeLabel = popupCloseLabel()
  const backClass =
    isMobileLayout() && isIosPlatform() ? ' popup__close--back' : ''
  return `
    <div class="popup" id="media-popup" hidden aria-hidden="true">
      <button class="popup__overlay" type="button" data-popup-close aria-label="${aria('popupClose')}"></button>
      <div class="popup__dialog" role="dialog" aria-modal="true" aria-label="${aria('popupDialog')}">
        <button class="popup__close${backClass}" type="button" data-popup-close aria-label="${closeLabel}">
          ${renderPopupCloseIcon()}
        </button>
        <div class="popup__stage">
          <button class="popup__nav popup__nav--prev" type="button" data-popup-prev aria-label="${aria('popupPrev')}">
            <img src="${asset('/assets/popup-prev.svg')}" alt="" width="64" height="64" />
          </button>
          <div class="popup__main" id="popup-main">
            <div class="popup__media popup__media--peek" id="popup-media-peek" hidden aria-hidden="true"></div>
            <div class="popup__media" id="popup-media" role="img" aria-label="${aria('materialItem')}"></div>
          </div>
          <button class="popup__nav popup__nav--next" type="button" data-popup-next aria-label="${aria('popupNext')}">
            <img src="${asset('/assets/popup-next.svg')}" alt="" width="64" height="64" />
          </button>
        </div>
        <div class="popup__divider" aria-hidden="true"></div>
        <div class="popup__strip" id="popup-strip" data-thumbs-scroll>${renderPopupThumbs(6)}</div>
      </div>
    </div>`
}

function renderCertItems({ clone = false } = {}) {
  return certificates
    .map((cert, i) => {
      const a11y = clone
        ? 'tabindex="-1" aria-hidden="true"'
        : `aria-label="${aria('certificateItem')} ${i + 1}"`
      return `<button class="certs__item" type="button" data-cert="${i}" ${a11y}><img src="${cert.src}" alt="" width="446" height="373" loading="lazy" decoding="async" /></button>`
    })
    .join('')
}

function renderHeroMetrics() {
  return `<div class="hero-metrics-slot"><ul class="hero-metrics">
    ${copy.metrics
      .map((item) => {
        const art = `<img class="hero-metrics__art hero-metrics__art--${item.id}" src="${asset(item.art)}" alt="" />`
        const note = item.note ? `<p class="hero-metrics__note">${item.note}</p>` : ''
        const head =
          item.id === 'efficiency' || item.id === 'experience'
            ? `<p class="hero-metrics__value">${item.value}</p>`
            : `<div class="hero-metrics__figure"><p class="hero-metrics__value">${item.value}</p>${art}</div>`
        const foot =
          item.id === 'experience' || item.id === 'efficiency'
            ? `<p class="hero-metrics__label">${item.label}</p>${art}`
            : `<p class="hero-metrics__label">${item.label}</p>${note}`
        return `<li class="hero-metrics__card hero-metrics__card--${item.id}">
          ${head}
          ${foot}
        </li>`
      })
      .join('')}
  </ul></div>`
}

function render() {
  syncDocumentLocale()
  const resume = currentResume()
  const certsLive = renderCertItems()
  const certsClone = renderCertItems({ clone: true })

  app.innerHTML = `
    <div class="page">
      <div class="browser-chrome-cover" aria-hidden="true"></div>
      <div class="page__paint" aria-hidden="true">
        <div class="bg-watermark bg-watermark--hero" data-parallax="0.25">
          <img class="bg-watermark__img bg-watermark__img--light" src="${asset('/assets/hero-bg.webp')}" alt="" width="1024" height="1024" decoding="async" fetchpriority="low" />
          <img class="bg-watermark__img bg-watermark__img--dark" src="${asset('/assets/hero-bg-dark.webp')}" alt="" width="1024" height="1024" decoding="async" fetchpriority="low" />
        </div>
        <div class="bg-watermark bg-watermark--footer">
          <img class="bg-watermark__img bg-watermark__img--light" src="${asset('/assets/hero-bg.webp')}" alt="" width="1024" height="1024" decoding="async" fetchpriority="low" />
          <img class="bg-watermark__img bg-watermark__img--dark" src="${asset('/assets/hero-bg-dark.webp')}" alt="" width="1024" height="1024" decoding="async" fetchpriority="low" />
        </div>
      </div>

      <div class="device-shade device-shade--top" aria-hidden="true"></div>
      <div class="device-social" hidden aria-hidden="true">
        ${renderSocialRow({ middle: 'telegram' })}
      </div>
      <div class="device-shade device-shade--bottom" aria-hidden="true"></div>
      <div class="case-floater" id="case-floater" aria-hidden="true" hidden></div>

      ${renderNav()}

      <div class="hero-top">
        ${renderHeroMetrics()}
      </div>

      <div class="page__scale-slot">
      <div class="page__scale page__scale--main">
        <main class="main">
          <div class="hero-cta-slot">
            <div class="hero-cta-scale">
              <a class="btn btn--green btn--lg" href="${resume.href}" data-external="resume" download="${resume.filename}">${ui('downloadResume')}</a>
            </div>
          </div>

          <h2 class="section-title reveal" id="about">${ui('sectionAbout')}</h2>
          <section class="about reveal" data-section="about">
            <div class="about__bg" data-parallax="0.2">
              <img class="about__photo about__photo--light" src="${asset('/assets/about-bg.webp')}" alt="${copy.name}" width="1154" height="1154" loading="lazy" decoding="async" />
              <img class="about__photo about__photo--dark" src="${asset('/assets/about-bg-dark.webp')}" alt="" width="243" height="243" loading="lazy" decoding="async" />
            </div>
            <div class="about__content">
              <div class="about__text">
                <p><strong>${copy.aboutLeftLead}</strong> ${copy.aboutLeftBody}</p>
                <p class="about__right">${copy.aboutRight}</p>
              </div>
              ${renderSocialRow()}
            </div>
          </section>

          <h2 class="section-title reveal" id="cases">${ui('sectionCases')}</h2>
          <section class="cases reveal" data-section="cases" aria-label="${aria('caseGroups')}">
            ${groups.map(renderCollapsedCard).join('')}
          </section>

          <h2 class="section-title reveal" id="certificates">${ui('sectionCertificates')}</h2>
          <section
            class="certs reveal"
            data-section="certificates"
            id="certs-carousel"
            data-certs-scroll
            data-certs-copies="3"
          >
            <div class="certs__track">
              ${certsClone}${certsLive}${certsClone}
            </div>
          </section>

          <h2 class="section-title reveal" id="contacts">${ui('sectionContacts')}</h2>
          <section class="contacts-block reveal" data-section="contacts">
            <p class="contacts-block__info">
              <a href="tel:+79202156221">${copy.phone}</a><br />
              <a href="mailto:${copy.email}">${copy.email}</a>
            </p>
            ${renderSocialRow({ middle: 'telegram' })}
          </section>
          <footer class="site-footer">${ui('copyright')}</footer>
        </main>
      </div>
      </div>
      <div class="browser-chrome-cover browser-chrome-cover--bottom" aria-hidden="true"></div>
    </div>
    ${renderPopup()}
  `

  bindEvents()
  syncOpenCards()
  fitHeroBlocks({ force: true })
  updateNavIndicator({ instant: true })
  observeReveals()
  requestAnimationFrame(() => {
    fitHeroBlocks({ force: true })
    updateNavIndicator({ instant: true })
  })
}

function getCard(groupId) {
  return app.querySelector(`.case-card[data-group="${groupId}"]`)
}

/** Featured video: чёрные уши (pillarbox) для non-wide на mobile и desktop. */
function bindFeaturedVideoAspect(root = app) {
  root.querySelectorAll('.materials__featured--video .materials__featured-poster').forEach((img) => {
    const btn = img.closest('.materials__featured--video')
    if (!btn) return
    const apply = (w, h) => {
      const letterbox = !isWideAspect(w, h)
      btn.classList.toggle('is-letterbox', letterbox)
    }
    const fromImg = () => {
      if (img.naturalWidth > 0) apply(img.naturalWidth, img.naturalHeight)
    }
    if (img.complete && img.naturalWidth) fromImg()
    else img.addEventListener('load', fromImg, { once: true })
    /* fallback: probe video metadata if poster missing / square-ish stub */
    const videoSrc = img.dataset.videoSrc
    if (videoSrc && !img.getAttribute('src')) {
      const probe = document.createElement('video')
      probe.preload = 'metadata'
      probe.src = videoSrc
      probe.addEventListener(
        'loadedmetadata',
        () => apply(probe.videoWidth, probe.videoHeight),
        { once: true },
      )
    }
  })
}

function syncOpenCards() {
  groups.forEach((group) => {
    const card = getCard(group.id)
    if (!card) return
    const open = state.openGroups.has(group.id)
    card.classList.toggle('is-open', open)
    card.setAttribute('aria-expanded', String(open))
    const panel = card.querySelector('.case-open')
    if (!panel) return
    if (open) {
      panel.hidden = false
      panel.innerHTML = renderOpenInner(group)
      bindThumbsDrag(panel)
      bindFeaturedVideoAspect(panel)
    } else {
      panel.hidden = true
      panel.innerHTML = ''
    }
  })
  updateFloater()
}

const THUMB_HIT = '[data-open-popup], [data-popup-goto]'
const softScrollers = new WeakMap()

function trackCanScrollX(track) {
  return track.scrollWidth > track.clientWidth + 1
}

function wheelDeltaX(e) {
  return Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
}

/**
 * Период петли: offset первого элемента второй копии (учитывает flex gap).
 * Нельзя брать scrollWidth/N — при gap это не совпадает с визуальным шагом.
 */
function measureLoopPeriod(el, perCopyHint) {
  const track = el.querySelector('.certs__track') || el
  const items = track.children
  if (!items.length) return 0
  const copiesAttr = Math.max(2, Number(el.dataset.certsCopies) || 2)
  const perCopy =
    perCopyHint > 0
      ? perCopyHint
      : items.length % copiesAttr === 0
        ? items.length / copiesAttr
        : 0
  if (perCopy > 0 && items[perCopy]) {
    return items[perCopy].offsetLeft - items[0].offsetLeft
  }
  return track.scrollWidth / copiesAttr
}

/**
 * При x → 2p буфер справа ≈ (copies − 2) · period.
 * 3 копий мало, если viewport > period (mobile-карточки на широком окне /
 * ultrawide с desktop-карточками) — справа дыра, потом wrap «впрыгивает».
 */
function neededCertCopies(viewport, period, itemWidth) {
  if (!(period > 1)) return 3
  const safety = Math.max(itemWidth || 0, 1)
  return Math.max(3, 2 + Math.ceil((viewport + safety) / period))
}

/**
 * Мягкий горизонтальный скролл: wheel копит target, scrollLeft доезжает ease-out (rAF).
 * loop — бесконечная полоса: 3 копии, scroll держим в средней [period, 2p),
 * чтобы никогда не упираться в native min/max scrollLeft.
 * applyLeft / setImmediate возвращают teleport Δ (after − requested) — drag
 * должен сдвинуть свой origin на ту же величину, иначе pointer-delta «одергивает».
 */
function createSoftScroller(el, { loop = false } = {}) {
  let target = null
  let raf = 0
  let locked = false
  const EASE = 0.18

  function period() {
    return measureLoopPeriod(el)
  }

  /** Средняя копия: [p, 2p). С 2 копиями — [0, p). */
  function wrapValue(v) {
    const p = period()
    if (p <= 1) return Math.max(0, v)
    const copies = Math.max(2, Number(el.dataset.certsCopies) || 2)
    const lo = copies >= 3 ? p : 0
    const hi = lo + p
    let x = v
    /* сначала вверх из‑под lo, потом вниз из hi — и ещё раз вверх,
       если вычитание уронило ниже lo (граница hi ≡ lo mod p) */
    while (x < lo) x += p
    while (x >= hi) x -= p
    if (x < lo) x += p
    return x
  }

  function normalize() {
    if (!loop) return 0
    const p = period()
    if (p <= 1) return 0
    const before = el.scrollLeft
    const after = wrapValue(before)
    const delta = after - before
    if (Math.abs(delta) > 0.5) {
      el.scrollLeft = after
      /* teleported by ±period — сдвинуть target тем же дельта (не во время drag-lock) */
      if (target != null && !locked) target += delta
    }
    return delta
  }

  function clamp(v) {
    if (loop) return v
    const max = Math.max(0, el.scrollWidth - el.clientWidth)
    return Math.max(0, Math.min(max, v))
  }

  /** @returns {number} teleport Δ: applied − requested (0 если без wrap) */
  function applyLeft(v) {
    if (!loop) {
      el.scrollLeft = clamp(v)
      return 0
    }
    const wrapped = wrapValue(v)
    el.scrollLeft = wrapped
    /* если браузер зажал у края — вернуть в среднюю зону */
    let applied = el.scrollLeft
    const fixed = wrapValue(applied)
    if (Math.abs(fixed - applied) > 0.5) {
      el.scrollLeft = fixed
      applied = el.scrollLeft
    }
    return applied - v
  }

  function pullTargetNear(cur) {
    if (!loop || target == null) return
    const p = period()
    if (p <= 1) return
    while (target - cur > p / 2) target -= p
    while (cur - target > p / 2) target += p
  }

  function tick() {
    raf = 0
    if (locked || target == null) return
    normalize()
    const cur = el.scrollLeft
    pullTargetNear(cur)
    const tgt = target
    const next = cur + (tgt - cur) * EASE
    if (Math.abs(tgt - next) < 0.5) {
      applyLeft(tgt)
      target = null
      return
    }
    applyLeft(next)
    pullTargetNear(el.scrollLeft)
    raf = requestAnimationFrame(tick)
  }

  return {
    isBusy() {
      return target != null
    },
    /** Во время pointer-drag: не крутить soft-target / не подтягивать к старому target. */
    setDragLock(on) {
      locked = !!on
      if (locked) {
        target = null
        if (raf) {
          cancelAnimationFrame(raf)
          raf = 0
        }
      }
    },
    addDelta(dx) {
      if (locked) return
      const base = target == null ? el.scrollLeft : target
      target = clamp(base + dx)
      if (!raf) raf = requestAnimationFrame(tick)
    },
    /** Плавно доехать к абсолютному scrollLeft (active thumb в strip). */
    animateTo(left) {
      if (locked) return
      target = clamp(left)
      if (!raf) raf = requestAnimationFrame(tick)
    },
    /**
     * Мгновенно выставить scrollLeft (с wrap).
     * @returns {number} teleport Δ — прибавить к drag startScroll / grab baseline
     */
    setImmediate(left) {
      target = null
      if (raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
      return applyLeft(left)
    },
    /** vx: px/ms движения пальца; отрицательный = влево → scrollLeft растёт */
    fling(vx) {
      if (locked) return
      const projected = -vx * 240
      if (Math.abs(projected) < 10) return
      this.addDelta(projected)
    },
    stop() {
      target = null
      if (raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    },
    /** Стартовая позиция в середине петли (вызывать после layout). */
    resetLoop() {
      if (!loop) return
      const p = period()
      if (p <= 1) return
      const copies = Math.max(2, Number(el.dataset.certsCopies) || 2)
      this.setImmediate(copies >= 3 ? p : 0)
    },
    normalize,
    wrapValue,
    period,
  }
}

function getSoftScroller(el, opts) {
  let soft = softScrollers.get(el)
  if (!soft) {
    soft = createSoftScroller(el, opts)
    softScrollers.set(el, soft)
  }
  return soft
}

/** Горизонтальный drag-scroll (+ soft wheel) для полос с data-thumbs-scroll */
function bindThumbsDrag(root) {
  root.querySelectorAll('[data-thumbs-scroll]').forEach((track) => {
    if (track.dataset.dragBound) return
    track.dataset.dragBound = '1'
    const soft = getSoftScroller(track)
    let dragging = false
    let startX = 0
    let startScroll = 0
    let moved = false
    /** thumb под pointerdown — нужен, т.к. setPointerCapture переназначает click на track */
    let downThumb = null
    let samples = []
    let coastTimer = 0

    function clearCoast() {
      window.clearTimeout(coastTimer)
      coastTimer = 0
      track.classList.remove('is-coasting')
    }

    function markCoast() {
      track.classList.add('is-coasting')
      window.clearTimeout(coastTimer)
      /* soft EASE 0.18 → ~доезд за ~400–700ms; держим grab до остановки */
      coastTimer = window.setTimeout(() => {
        coastTimer = 0
        track.classList.remove('is-coasting')
      }, 700)
    }

    track.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return
      if (!trackCanScrollX(track)) return
      dragging = true
      moved = false
      downThumb = e.target.closest?.(THUMB_HIT) || null
      startX = e.clientX
      startScroll = track.scrollLeft
      clearCoast()
      soft.setDragLock(true)
      soft.stop()
      samples = [{ x: e.clientX, t: performance.now() }]
      track.classList.add('is-dragging')
      track.setPointerCapture?.(e.pointerId)
      e.preventDefault()
    })

    track.addEventListener('pointermove', (e) => {
      if (!dragging) return
      e.preventDefault()
      const dx = e.clientX - startX
      if (Math.abs(dx) > 4) moved = true
      /* 1:1 во время drag; teleport Δ (loop) компенсируем в baseline */
      startScroll += soft.setImmediate(startScroll - dx)
      samples.push({ x: e.clientX, t: performance.now() })
      if (samples.length > 5) samples.shift()
    })

    const end = (e) => {
      if (!dragging) return
      dragging = false
      track.classList.remove('is-dragging')
      soft.setDragLock(false)
      try {
        track.releasePointerCapture?.(e.pointerId)
      } catch {
        /* already released */
      }
      if (moved && samples.length >= 2) {
        const a = samples[0]
        const b = samples[samples.length - 1]
        const dt = b.t - a.t
        if (dt > 0) {
          soft.fling((b.x - a.x) / dt)
          if (soft.isBusy()) markCoast()
        }
      }
      samples = []
    }

    track.addEventListener('pointerup', end)
    track.addEventListener('pointercancel', end)

    /* wheel на track — только materials (popup: wheel на всём overlay, см. bindPopupWheel) */
    if (!track.classList.contains('popup__strip')) {
      track.addEventListener(
        'wheel',
        (e) => {
          if (e.ctrlKey || e.metaKey) return
          if (!trackCanScrollX(track)) return
          e.preventDefault()
          soft.addDelta(wheelDeltaX(e))
        },
        { passive: false },
      )
    }

    /*
      После drag — глотаем click.
      После обычного клика — setPointerCapture делает target=track, и
      делегированный hit не находится → активируем сами.
    */
    track.addEventListener(
      'click',
      (e) => {
        const thumb = e.target.closest?.(THUMB_HIT) || downThumb
        downThumb = null
        if (moved) {
          e.preventDefault()
          e.stopPropagation()
          moved = false
          return
        }
        if (!thumb) return
        /* click уже на thumb — пусть всплывёт к app; иначе (target=track) сами */
        if (e.target.closest?.(THUMB_HIT)) return
        e.preventDefault()
        e.stopPropagation()
        if (thumb.dataset.openPopup != null) {
          const group = groups.find((g) => g.id === thumb.dataset.openPopup)
          const caseId = thumb.dataset.caseId || state.activeCase[group?.id]
          const active = group?.cases.find((c) => c.id === caseId) || group?.cases[0]
          openCasePopup(active, group?.id, Number(thumb.dataset.popupIndex) || 0)
          return
        }
        if (thumb.dataset.popupGoto != null) {
          state.popup.index = Number(thumb.dataset.popupGoto) || 0
          syncPopupThumbs()
        }
      },
      true,
    )
  })
}

/* —— Mobile media viewer: zoom / chrome / gestures (Telegram-like) —— */
const POPUP_CHROME_IDLE_MS = 3000
const POPUP_SWIPE_EASE = 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)'
/** Gap between current + adjacent slides during horizontal drag (Telegram-like). */
const POPUP_SWIPE_GAP = 12
const popupZoom = { scale: 1, x: 0, y: 0 }
/**
 * Finger-follow offset while swiping (not zoom pan).
 * side: +1 = next peek to the right; −1 = prev peek to the left; 0 = no peek.
 */
let popupSwipe = { x: 0, y: 0, side: 0, animating: false }
let popupChromeTimer = 0
let popupLastTap = 0

function getPopupMedia() {
  return document.getElementById('popup-media')
}

function getPopupPeek() {
  return document.getElementById('popup-media-peek')
}

function popupSwipeStep(width) {
  return Math.max(1, width) + POPUP_SWIPE_GAP
}

/** Lightweight adjacent frame (thumb/poster/src) for dual-pane drag. */
function paintPeekMedia(index) {
  const peek = getPopupPeek()
  if (!peek) return
  const len = state.popup.items?.length || 0
  if (len <= 1) {
    clearPeekMedia()
    return
  }
  const i = ((index % len) + len) % len
  if (peek.dataset.peekIndex === String(i) && !peek.hidden) return
  const item = state.popup.gallery?.[i]
  const src =
    galleryThumbSrc(item) || item?.src || state.popup.sources?.[i] || ''
  peek.hidden = false
  peek.setAttribute('aria-hidden', 'false')
  peek.innerHTML = ''
  peek.dataset.peekIndex = String(i)
  if (src) {
    peek.style.backgroundImage = `url("${src}")`
    peek.style.backgroundSize = 'contain'
    peek.style.backgroundPosition = 'center'
    peek.style.backgroundRepeat = 'no-repeat'
    peek.style.backgroundColor = 'transparent'
  } else {
    peek.style.backgroundImage = ''
    peek.style.backgroundSize = ''
    peek.style.backgroundPosition = ''
    peek.style.backgroundRepeat = ''
    peek.style.backgroundColor = ''
  }
}

function clearPeekMedia() {
  const peek = getPopupPeek()
  if (!peek) return
  peek.hidden = true
  peek.setAttribute('aria-hidden', 'true')
  peek.innerHTML = ''
  peek.style.backgroundImage = ''
  peek.style.backgroundSize = ''
  peek.style.backgroundPosition = ''
  peek.style.backgroundRepeat = ''
  peek.style.backgroundColor = ''
  peek.style.transform = ''
  peek.style.transition = 'none'
  delete peek.dataset.peekIndex
}

function syncSwipePeek(dx) {
  const itemCount = state.popup.items?.length || 0
  if (itemCount <= 1) {
    if (popupSwipe.side) {
      popupSwipe.side = 0
      clearPeekMedia()
    }
    return
  }
  /* Near center: keep current peek (avoid flash); side flips only once past 1px. */
  if (Math.abs(dx) < 1) return
  /* Finger left (dx < 0) → next on the right (+1); finger right → prev (−1). */
  const side = dx < 0 ? 1 : -1
  if (side !== popupSwipe.side) {
    popupSwipe.side = side
    paintPeekMedia(state.popup.index + side)
  }
}

function applyPopupZoom({ transition = false } = {}) {
  const media = getPopupMedia()
  if (!media) return
  const { scale, x, y } = popupZoom
  const tx = x + popupSwipe.x
  const ty = y + popupSwipe.y
  const ease = transition ? POPUP_SWIPE_EASE : 'none'
  media.style.transition = ease
  media.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`

  const peek = getPopupPeek()
  if (!peek) return
  if (peek.hidden || !popupSwipe.side) {
    if (!peek.hidden && !popupSwipe.side) clearPeekMedia()
    return
  }
  const main = document.getElementById('popup-main')
  const width = Math.max(1, main?.getBoundingClientRect().width || window.innerWidth)
  const peekX = popupSwipe.x + popupSwipe.side * popupSwipeStep(width)
  peek.style.transition = ease
  peek.style.transform = `translate3d(${peekX}px, ${ty}px, 0)`
}

function resetPopupSwipe(transition = false) {
  popupSwipe.x = 0
  popupSwipe.y = 0
  popupSwipe.side = 0
  clearPeekMedia()
  applyPopupZoom({ transition })
}

function resetPopupZoom() {
  popupZoom.scale = 1
  popupZoom.x = 0
  popupZoom.y = 0
  popupSwipe.x = 0
  popupSwipe.y = 0
  popupSwipe.side = 0
  popupSwipe.animating = false
  clearPeekMedia()
  applyPopupZoom()
}

function clampPopupPan() {
  const main = document.getElementById('popup-main')
  if (!main || popupZoom.scale <= 1.01) {
    popupZoom.x = 0
    popupZoom.y = 0
    return
  }
  const rect = main.getBoundingClientRect()
  const maxX = ((popupZoom.scale - 1) * rect.width) / 2
  const maxY = ((popupZoom.scale - 1) * rect.height) / 2
  popupZoom.x = Math.max(-maxX, Math.min(maxX, popupZoom.x))
  popupZoom.y = Math.max(-maxY, Math.min(maxY, popupZoom.y))
}

function bumpPopupChrome() {
  const popup = document.getElementById('media-popup')
  if (!popup || !state.popup.open) return
  popup.classList.remove('is-chrome-hidden')
  window.clearTimeout(popupChromeTimer)
  popupChromeTimer = 0
  if (!isMobileLayout()) return
  popupChromeTimer = window.setTimeout(() => {
    popupChromeTimer = 0
    if (state.popup.open && isMobileLayout()) {
      popup.classList.add('is-chrome-hidden')
    }
  }, POPUP_CHROME_IDLE_MS)
}

function clearPopupChromeTimer() {
  window.clearTimeout(popupChromeTimer)
  popupChromeTimer = 0
  document.getElementById('media-popup')?.classList.remove('is-chrome-hidden')
}

function touchDistance(a, b) {
  const dx = a.clientX - b.clientX
  const dy = a.clientY - b.clientY
  return Math.hypot(dx, dy)
}

function touchMidpoint(a, b) {
  return {
    x: (a.clientX + b.clientX) / 2,
    y: (a.clientY + b.clientY) / 2,
  }
}

/**
 * Mobile media viewer (Telegram): drag-follow swipe L/R → next/prev;
 * swipe down → close; pinch zoom + pan when zoomed; double-tap; chrome idle 3s.
 * Standard: finger left → next; finger right → previous.
 * Desktop мышь не трогаем (кнопки + wheel strip).
 */
function bindPopupGestures() {
  const popup = document.getElementById('media-popup')
  const stage = popup?.querySelector('.popup__stage')
  const main = document.getElementById('popup-main')
  if (!popup || !stage || !main || popup.dataset.gesturesBound) return
  popup.dataset.gesturesBound = '1'

  let mode = null /* 'swipe' | 'pan' | 'pinch' */
  let axis = null
  let startX = 0
  let startY = 0
  let lastX = 0
  let lastY = 0
  let lastT = 0
  let velX = 0
  let velY = 0
  let moved = false
  let pinchStartDist = 0
  let pinchStartScale = 1
  let pinchStartX = 0
  let pinchStartY = 0
  let pinchMid = { x: 0, y: 0 }
  let panOriginX = 0
  let panOriginY = 0
  const activePointers = new Map()

  function clearPointers() {
    activePointers.clear()
    mode = null
    axis = null
    moved = false
  }

  function waitTransformEnd(media) {
    return new Promise((resolve) => {
      if (!media) {
        resolve()
        return
      }
      let done = false
      const finish = () => {
        if (done) return
        done = true
        media.removeEventListener('transitionend', onEnd)
        window.clearTimeout(fallback)
        resolve()
      }
      const onEnd = (ev) => {
        if (ev.target !== media || ev.propertyName !== 'transform') return
        finish()
      }
      media.addEventListener('transitionend', onEnd)
      const fallback = window.setTimeout(finish, 360)
    })
  }

  /**
   * Commit horizontal page: dual-pane settle (current off, peek → center), swap, clear peek.
   * dir +1 = next (finger left); dir -1 = previous (finger right).
   */
  async function commitHorizontalSwipe(dir) {
    const media = getPopupMedia()
    const width = Math.max(1, main.getBoundingClientRect().width || window.innerWidth)
    const step = popupSwipeStep(width)
    popupSwipe.side = dir
    paintPeekMedia(state.popup.index + dir)
    popupSwipe.animating = true
    popupSwipe.x = dir > 0 ? -step : step
    popupSwipe.y = 0
    applyPopupZoom({ transition: true })
    await waitTransformEnd(media)
    if (!state.popup.open) {
      popupSwipe.animating = false
      resetPopupSwipe()
      return
    }
    /* Peek is now centered with adjacent thumb; swap real media and drop peek. */
    movePopup(dir)
    popupSwipe.x = 0
    popupSwipe.y = 0
    popupSwipe.side = 0
    clearPeekMedia()
    applyPopupZoom({ transition: false })
    if (media) media.style.transition = 'none'
    popupSwipe.animating = false
    bumpPopupChrome()
  }

  async function springSwipeBack() {
    const media = getPopupMedia()
    popupSwipe.animating = true
    popupSwipe.x = 0
    popupSwipe.y = 0
    applyPopupZoom({ transition: true })
    await waitTransformEnd(media)
    if (media) media.style.transition = 'none'
    const peek = getPopupPeek()
    if (peek) peek.style.transition = 'none'
    popupSwipe.side = 0
    clearPeekMedia()
    popupSwipe.animating = false
    bumpPopupChrome()
  }

  function onPointerDown(e) {
    if (!state.popup.open || !isMobileLayout()) return
    if (popupSwipe.animating) return
    if (e.pointerType === 'mouse' && e.button !== 0) return
    if (e.target.closest?.('.popup__nav, .popup__close')) return

    bumpPopupChrome()
    activePointers.set(e.pointerId, e)
    try {
      main.setPointerCapture?.(e.pointerId)
    } catch {
      /* synthetic / already captured */
    }

    if (activePointers.size >= 2) {
      const pts = [...activePointers.values()]
      mode = 'pinch'
      axis = null
      resetPopupSwipe()
      pinchStartDist = touchDistance(pts[0], pts[1]) || 1
      pinchStartScale = popupZoom.scale
      pinchStartX = popupZoom.x
      pinchStartY = popupZoom.y
      pinchMid = touchMidpoint(pts[0], pts[1])
      moved = true
      return
    }

    startX = e.clientX
    startY = e.clientY
    lastX = e.clientX
    lastY = e.clientY
    lastT = performance.now()
    velX = 0
    velY = 0
    axis = null
    moved = false
    if (popupZoom.scale > 1.05) {
      mode = 'pan'
      panOriginX = popupZoom.x
      panOriginY = popupZoom.y
    } else {
      mode = 'swipe'
    }
  }

  function onPointerMove(e) {
    if (!activePointers.has(e.pointerId)) return
    activePointers.set(e.pointerId, e)

    if (mode === 'pinch' && activePointers.size >= 2) {
      const pts = [...activePointers.values()]
      const dist = touchDistance(pts[0], pts[1]) || 1
      const mid = touchMidpoint(pts[0], pts[1])
      const nextScale = Math.max(1, Math.min(4, pinchStartScale * (dist / pinchStartDist)))
      popupZoom.scale = nextScale
      popupZoom.x = pinchStartX + (mid.x - pinchMid.x)
      popupZoom.y = pinchStartY + (mid.y - pinchMid.y)
      if (nextScale <= 1.01) {
        popupZoom.scale = 1
        popupZoom.x = 0
        popupZoom.y = 0
      } else {
        clampPopupPan()
      }
      applyPopupZoom()
      bumpPopupChrome()
      e.preventDefault()
      return
    }

    if (activePointers.size !== 1 || !mode) return

    const now = performance.now()
    const dt = Math.max(1, now - lastT)
    velX = (e.clientX - lastX) / dt
    velY = (e.clientY - lastY) / dt
    lastX = e.clientX
    lastY = e.clientY
    lastT = now

    const dx = e.clientX - startX
    const dy = e.clientY - startY
    if (!moved && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) moved = true

    if (mode === 'pan') {
      popupZoom.x = panOriginX + dx
      popupZoom.y = panOriginY + dy
      clampPopupPan()
      applyPopupZoom()
      bumpPopupChrome()
      e.preventDefault()
      return
    }

    if (mode !== 'swipe') return

    if (!axis && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) {
      axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y'
    }
    if (!axis) return

    /* Finger-follow: media translates with dx/dy; multi-item shows adjacent peek. */
    if (axis === 'x') {
      const itemCount = state.popup.items?.length || 0
      if (itemCount <= 1) {
        /* Single item: rubber-band clamp — never past ~1/3 viewport, no page commit. */
        const maxDrag = Math.max(1, window.innerWidth) / 3
        popupSwipe.x = Math.max(-maxDrag, Math.min(maxDrag, dx))
        popupSwipe.side = 0
      } else {
        syncSwipePeek(dx)
        popupSwipe.x = dx
      }
      popupSwipe.y = 0
      applyPopupZoom()
      e.preventDefault()
      return
    }
    if (axis === 'y') {
      if (popupSwipe.side) {
        popupSwipe.side = 0
        clearPeekMedia()
      }
      popupSwipe.x = 0
      popupSwipe.y = Math.max(0, dy)
      applyPopupZoom()
      e.preventDefault()
    }
  }

  function finishSwipe(e) {
    const dx = e.clientX - startX
    const dy = e.clientY - startY
    const absDx = Math.abs(dx)
    const absDy = Math.abs(dy)
    const width = Math.max(1, main.getBoundingClientRect().width || window.innerWidth)

    if (!moved) {
      resetPopupSwipe()
      const now = performance.now()
      if (now - popupLastTap < 320 && absDx < 24 && absDy < 24) {
        popupLastTap = 0
        if (popupZoom.scale > 1.05) {
          resetPopupZoom()
        } else {
          popupZoom.scale = 2.5
          const rect = main.getBoundingClientRect()
          const cx = e.clientX - (rect.left + rect.width / 2)
          const cy = e.clientY - (rect.top + rect.height / 2)
          popupZoom.x = -cx * (popupZoom.scale - 1)
          popupZoom.y = -cy * (popupZoom.scale - 1)
          clampPopupPan()
          applyPopupZoom()
        }
        bumpPopupChrome()
        return
      }
      popupLastTap = now
      /* Single tap on mobile video toggles play/pause (no native controls scrim). */
      const video = getPopupMedia()?.querySelector('video')
      if (video && popupZoom.scale <= 1.05) {
        if (video.paused || video.ended) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      }
      bumpPopupChrome()
      return
    }

    if (axis === 'x') {
      const itemCount = state.popup.items?.length || 0
      /* Single-item gallery: never commit next/prev — always bounce back. */
      if (itemCount <= 1) {
        void springSwipeBack()
        return
      }
      /* Standard: swipe left (dx < 0) → next (+1); swipe right → previous (−1). */
      const commit =
        absDx >= Math.min(72, width * 0.18) || Math.abs(velX) >= 0.4
      if (commit) {
        const dir = dx < 0 ? 1 : -1
        void commitHorizontalSwipe(dir)
      } else {
        void springSwipeBack()
      }
      return
    }
    if (axis === 'y' && dy > 0) {
      const commit = dy >= 64 || (dy >= 36 && velY >= 0.3)
      if (commit) {
        popupSwipe.x = 0
        popupSwipe.y = 0
        applyPopupZoom()
        closePopup()
      } else {
        void springSwipeBack()
      }
      return
    }
    void springSwipeBack()
  }

  function onPointerUp(e) {
    if (!activePointers.has(e.pointerId)) return
    activePointers.delete(e.pointerId)
    try {
      main.releasePointerCapture?.(e.pointerId)
    } catch {
      /* already released */
    }

    if (!state.popup.open || !isMobileLayout()) {
      clearPointers()
      return
    }

    if (mode === 'pinch') {
      if (activePointers.size >= 2) {
        const pts = [...activePointers.values()]
        pinchStartDist = touchDistance(pts[0], pts[1]) || 1
        pinchStartScale = popupZoom.scale
        pinchStartX = popupZoom.x
        pinchStartY = popupZoom.y
        pinchMid = touchMidpoint(pts[0], pts[1])
        return
      }
      if (popupZoom.scale < 1.08) resetPopupZoom()
      else clampPopupPan()
      applyPopupZoom()
      bumpPopupChrome()
      if (activePointers.size === 1) {
        const rem = [...activePointers.values()][0]
        startX = rem.clientX
        startY = rem.clientY
        lastX = rem.clientX
        lastY = rem.clientY
        if (popupZoom.scale > 1.05) {
          mode = 'pan'
          panOriginX = popupZoom.x
          panOriginY = popupZoom.y
        } else {
          mode = 'swipe'
        }
      } else {
        clearPointers()
      }
      return
    }

    if (mode === 'pan') {
      clampPopupPan()
      applyPopupZoom()
      bumpPopupChrome()
      clearPointers()
      return
    }

    if (mode === 'swipe') finishSwipe(e)
    clearPointers()
  }

  main.addEventListener('pointerdown', onPointerDown)
  main.addEventListener('pointermove', onPointerMove)
  main.addEventListener('pointerup', onPointerUp)
  main.addEventListener('pointercancel', onPointerUp)

  /* strip / arrows / overlay: any touch resets chrome idle */
  popup.addEventListener(
    'pointerdown',
    () => {
      if (state.popup.open && isMobileLayout()) bumpPopupChrome()
    },
    true,
  )

  /* prevent browser page-zoom / scroll while pinching or drag-swiping media */
  main.addEventListener(
    'touchmove',
    (e) => {
      if (!state.popup.open || !isMobileLayout()) return
      if (e.touches.length > 1 || popupZoom.scale > 1.01 || popupSwipe.x || popupSwipe.y) {
        e.preventDefault()
      }
    },
    { passive: false },
  )
}

/** Popup open: wheel anywhere on overlay → soft horizontal strip; page vertical locked */
function bindPopupWheel() {
  const popup = document.getElementById('media-popup')
  const strip = document.getElementById('popup-strip')
  if (!popup || !strip || popup.dataset.wheelBound) return
  popup.dataset.wheelBound = '1'
  const soft = getSoftScroller(strip)

  popup.addEventListener(
    'wheel',
    (e) => {
      if (!state.popup.open) return
      if (e.ctrlKey || e.metaKey) return
      e.preventDefault()
      if (!trackCanScrollX(strip)) return
      soft.addDelta(wheelDeltaX(e))
    },
    { passive: false },
  )
}

/**
 * Сертификаты: infinite strip на translate3d (не scrollLeft).
 * Wheel + marquee; touch/pen horizontal pan (mouse-drag выключен — jerk).
 * Wrap в [p, 2p) — во время drag без wrap, нормализация на release.
 * Число копий растёт, чтобы справа до wrap не было пустоты.
 */
function bindCertsCarousel() {
  const root = document.getElementById('certs-carousel')
  if (!root || root.dataset.certsBound) return
  root.dataset.certsBound = '1'
  const track = root.querySelector('.certs__track')
  if (!track) return

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const EASE = 0.18
  const AXIS_LOCK = 8
  const CLICK_SLOP = 5
  let x = 0
  let target = null
  let rafSoft = 0
  let rafMarquee = 0
  let paused = false
  let lastTs = 0
  let wheelResumeTimer = 0
  let cachedPeriod = 0
  /** @type {{ id: number, sx: number, sy: number, origin: number, axis: null | 'x' | 'y', moved: boolean, samples: { t: number, cx: number }[] } | null} */
  let drag = null
  let suppressClick = false

  function measurePeriod() {
    cachedPeriod = measureLoopPeriod(root, CERT_COUNT)
    return cachedPeriod
  }

  function period() {
    return cachedPeriod > 1 ? cachedPeriod : measurePeriod()
  }

  /** Добить / урезать клоны: буфер справа при x→2p ≥ viewport. */
  function syncCopies() {
    const first = track.children[0]
    if (!first || track.children.length < CERT_COUNT) return

    let p = measureLoopPeriod(root, CERT_COUNT)
    if (!(p > 1)) {
      const gap = parseFloat(getComputedStyle(track).gap) || 0
      p = CERT_COUNT * (first.offsetWidth + gap)
    }
    const need = neededCertCopies(root.clientWidth, p, first.offsetWidth)
    let have = Math.floor(track.children.length / CERT_COUNT)
    if (have < 1) return

    const template = [...track.children].slice(0, CERT_COUNT).map((el) => {
      const node = el.cloneNode(true)
      node.setAttribute('tabindex', '-1')
      node.setAttribute('aria-hidden', 'true')
      node.removeAttribute('aria-label')
      return node
    })

    while (have < need) {
      for (const node of template) track.appendChild(node.cloneNode(true))
      have++
    }
    while (have > need && have > 3) {
      for (let i = 0; i < CERT_COUNT; i++) track.lastElementChild?.remove()
      have--
    }

    root.dataset.certsCopies = String(have)
    measurePeriod()
  }

  function wrap(v) {
    const p = period()
    if (p <= 1) return Math.max(0, v)
    const copies = Math.max(2, Number(root.dataset.certsCopies) || 2)
    const lo = copies >= 3 ? p : 0
    const hi = lo + p
    let n = v
    while (n < lo) n += p
    while (n >= hi) n -= p
    if (n < lo) n += p
    return n
  }

  function paint(v) {
    x = v
    track.style.transform = `translate3d(${-x}px, 0, 0)`
  }

  function applyWrapped(v) {
    paint(wrap(v))
  }

  function pullTargetNear() {
    if (target == null) return
    const p = period()
    if (p <= 1) return
    while (target - x > p / 2) target -= p
    while (x - target > p / 2) target += p
  }

  function hardStopSoft() {
    target = null
    if (rafSoft) {
      cancelAnimationFrame(rafSoft)
      rafSoft = 0
    }
  }

  function tickSoft() {
    rafSoft = 0
    if (drag?.axis === 'x' || target == null) return
    pullTargetNear()
    const next = x + (target - x) * EASE
    if (Math.abs(target - next) < 0.5) {
      applyWrapped(target)
      target = null
      return
    }
    applyWrapped(next)
    pullTargetNear()
    rafSoft = requestAnimationFrame(tickSoft)
  }

  function startMarquee() {
    if (rafMarquee || reduceMotion) return
    rafMarquee = requestAnimationFrame(marqueeStep)
  }

  function addDelta(dx) {
    if (drag?.axis === 'x') return
    const base = target == null ? x : target
    target = base + dx
    pullTargetNear()
    if (!rafSoft) rafSoft = requestAnimationFrame(tickSoft)
  }

  const pause = () => {
    paused = true
    root.classList.add('is-paused')
  }
  const maybePlay = () => {
    if (drag) return
    paused = false
    root.classList.remove('is-paused')
    startMarquee()
  }

  /** force — после touch/drag (sticky :hover на mobile иначе не отпустит) */
  function scheduleResume(ms, force = false) {
    window.clearTimeout(wheelResumeTimer)
    wheelResumeTimer = window.setTimeout(() => {
      if (drag) return
      if (!force && (root.matches(':hover') || root.matches(':focus-within'))) return
      maybePlay()
    }, ms)
  }

  const boot = () => {
    syncCopies()
    const p = period()
    paint(p > 1 ? p : 0)
  }
  boot()
  requestAnimationFrame(boot)

  window.addEventListener('resize', () => {
    const prev = x
    const oldP = cachedPeriod
    syncCopies()
    if (oldP > 1 && cachedPeriod > 1) {
      const phase = ((prev % oldP) + oldP) % oldP
      applyWrapped(period() + phase)
    } else {
      applyWrapped(x)
    }
  })

  root.addEventListener('pointerenter', pause)
  root.addEventListener('pointerleave', () => {
    if (!drag) maybePlay()
  })
  root.addEventListener('touchstart', pause, { passive: true })
  root.addEventListener('touchend', () => {
    if (!drag) scheduleResume(280, true)
  })
  root.addEventListener('touchcancel', () => {
    if (!drag) scheduleResume(280, true)
  })

  /*
   * Touch/pen only: finger follows translate3d without mid-drag wrap.
   * Mouse stays wheel-only (desktop drag jerk).
   */
  root.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return
    if (e.button != null && e.button !== 0) return
    pause()
    hardStopSoft()
    drag = {
      id: e.pointerId,
      sx: e.clientX,
      sy: e.clientY,
      origin: x,
      axis: null,
      moved: false,
      samples: [{ t: performance.now(), cx: e.clientX }],
    }
  })

  root.addEventListener(
    'pointermove',
    (e) => {
      if (!drag || e.pointerId !== drag.id) return
      const dx = e.clientX - drag.sx
      const dy = e.clientY - drag.sy

      if (!drag.axis) {
        if (Math.abs(dx) < AXIS_LOCK && Math.abs(dy) < AXIS_LOCK) return
        if (Math.abs(dy) >= Math.abs(dx)) {
          /* vertical page scroll — abandon horizontal claim */
          drag = null
          return
        }
        drag.axis = 'x'
        try {
          root.setPointerCapture(e.pointerId)
        } catch {
          /* ignore */
        }
      }

      if (drag.axis !== 'x') return
      e.preventDefault()
      if (Math.abs(dx) > CLICK_SLOP) drag.moved = true
      /* no wrap while dragging — avoids teleport jerk */
      paint(drag.origin - dx)
      const now = performance.now()
      drag.samples.push({ t: now, cx: e.clientX })
      if (drag.samples.length > 6) drag.samples.shift()
    },
    { passive: false },
  )

  function endTouchDrag(e) {
    if (!drag || e.pointerId !== drag.id) return
    const wasX = drag.axis === 'x'
    const moved = drag.moved
    let vx = 0
    if (wasX && drag.samples.length >= 2) {
      const a = drag.samples[0]
      const b = drag.samples[drag.samples.length - 1]
      const dt = Math.max(1, b.t - a.t)
      vx = (b.cx - a.cx) / dt
    }
    try {
      if (root.hasPointerCapture?.(e.pointerId)) root.releasePointerCapture(e.pointerId)
    } catch {
      /* ignore */
    }
    drag = null

    if (wasX) {
      applyWrapped(x)
      const projected = -vx * 240
      if (Math.abs(projected) >= 10) addDelta(projected)
    }
    if (moved) {
      suppressClick = true
      window.setTimeout(() => {
        suppressClick = false
      }, 0)
    }
    scheduleResume(500, true)
  }

  root.addEventListener('pointerup', endTouchDrag)
  root.addEventListener('pointercancel', endTouchDrag)

  root.addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey || e.metaKey) return
      e.preventDefault()
      pause()
      addDelta(wheelDeltaX(e))
      scheduleResume(900)
    },
    { passive: false },
  )

  root.addEventListener(
    'click',
    (e) => {
      const cert = e.target.closest?.('[data-cert]')
      if (!cert) return
      e.preventDefault()
      e.stopPropagation()
      if (suppressClick) {
        suppressClick = false
        return
      }
      const idx = Number(cert.getAttribute('data-cert')) || 0
      openPopup(CERT_COUNT, idx, {
        sources: certificates.map((c) => c.src),
      })
    },
    true,
  )

  function marqueeStep(ts) {
    rafMarquee = 0
    if (!root.isConnected) return
    if (!lastTs) lastTs = ts
    const dt = Math.min(48, ts - lastTs)
    lastTs = ts
    if (!reduceMotion && !paused && target == null && drag?.axis !== 'x') {
      const p = period()
      if (p > 1) applyWrapped(x + (p / 40000) * dt)
    }
    rafMarquee = requestAnimationFrame(marqueeStep)
  }
  startMarquee()
}

function syncPopupStripMode(len) {
  const strip = document.getElementById('popup-strip')
  if (!strip) return
  const needsScroll = len > 5
  strip.classList.toggle('popup__strip--scroll', needsScroll)
  const popup = document.getElementById('media-popup')
  if (popup) bindThumbsDrag(popup)
}

function openGroup(groupId) {
  const group = groups.find((g) => g.id === groupId)
  if (!group) return

  state.openGroups.add(groupId)
  const ids = group.cases.map((c) => c.id)
  state.rememberedCases[groupId] = new Set(ids)
  state.activeCase[groupId] = ids[0]

  syncOpenCards()
}

/**
 * Плавный скролл к началу блока (группа / кейс) при сворачивании.
 * Учитывает Device UI Bg (шторка 75px), если она видима.
 */
function scrollToBlockStart(el) {
  if (!el) return Promise.resolve()
  const shade = document.querySelector('.device-shade--top.is-visible')
  const offset = shade ? 75 + 8 : 16
  const y = Math.max(0, Math.min(maxScrollY(), elementDocTop(el) - offset))
  const dist = Math.abs(y - window.scrollY)
  if (dist < 2) return Promise.resolve()
  const duration = Math.min(1400, Math.max(420, dist * 0.85))
  return animateScrollY(y, duration)
}

function collapseGroup(groupId) {
  const active = state.activeCase[groupId]
  if (active) {
    if (!state.rememberedCases[groupId]) state.rememberedCases[groupId] = new Set()
    state.rememberedCases[groupId].add(active)
  }
  state.openGroups.delete(groupId)
  syncOpenCards()
  requestAnimationFrame(() => {
    scrollToBlockStart(getCard(groupId))
  })
}

function selectCase(groupId, caseId) {
  state.activeCase[groupId] = caseId
  if (!state.rememberedCases[groupId]) state.rememberedCases[groupId] = new Set()
  state.rememberedCases[groupId].add(caseId)
  syncOpenCards()
}

/** Mobile accordion: раскрыть / свернуть отдельный кейс */
function toggleMobileCase(groupId, caseId) {
  if (!state.rememberedCases[groupId]) {
    state.rememberedCases[groupId] = new Set(
      [state.activeCase[groupId]].filter(Boolean),
    )
  }
  const set = state.rememberedCases[groupId]
  const wasOpen = set.has(caseId)
  if (wasOpen) {
    set.delete(caseId)
    if (state.activeCase[groupId] === caseId) {
      const g = groups.find((x) => x.id === groupId)
      state.activeCase[groupId] = [...set][0] || g?.cases[0]?.id
    }
    syncOpenCards()
    requestAnimationFrame(() => {
      const el = document.querySelector(
        `.case-acc[data-case-acc="${groupId}"][data-case-id="${caseId}"]`,
      )
      scrollToBlockStart(el)
    })
  } else {
    set.add(caseId)
    state.activeCase[groupId] = caseId
    syncOpenCards()
  }
}

/** Sync with CSS `@media (max-width: 900px)` — не путать с isMobileLayout (ещё coarse pointer). */
function isNarrowViewport() {
  return window.matchMedia('(max-width: 900px)').matches
}

/** Desktop only: чёрные «уши» для не-wide video. Mobile — без pillarbox. */
function setPopupVideoLetterbox(w, h) {
  const media = getPopupMedia()
  if (!media) return
  const letterbox = !isNarrowViewport() && !isWideAspect(w, h)
  media.classList.toggle('is-video-letterbox', letterbox)
  media.style.backgroundColor = letterbox ? '#000' : 'transparent'
}

function setPopupVideoPlaying(playing) {
  const popup = document.getElementById('media-popup')
  if (!popup) return
  popup.classList.toggle('is-video-playing', !!playing)
}

/** Controls + playing class for current popup video (desktop vs mobile). */
function syncPopupVideoChrome(video = getPopupMedia()?.querySelector('video')) {
  if (!video) return
  const mobile = isMobileLayout()
  const playing = !video.paused && !video.ended
  setPopupVideoPlaying(playing)
  video.controls = mobile ? !playing : true
}

/**
 * Mobile: hide native controls while playing — browser control chrome paints a
 * semi-transparent dark scrim over the frame. Desktop keeps native controls.
 */
function bindPopupVideoChrome(video) {
  if (!video) return
  const sync = () => syncPopupVideoChrome(video)
  video.addEventListener('play', sync)
  video.addEventListener('playing', sync)
  video.addEventListener('pause', sync)
  video.addEventListener('ended', sync)
  sync()
}

/** После desktop↔mobile: letterbox/controls под текущий layout (без пересоздания video). */
function syncPopupVideoLayout() {
  if (!state.popup.open) return
  const video = getPopupMedia()?.querySelector('video')
  if (!video) return
  if (video.videoWidth > 0) setPopupVideoLetterbox(video.videoWidth, video.videoHeight)
  syncPopupVideoChrome(video)
}

function tryAutoplayPopupVideo(video) {
  if (!video) return
  const play = () => {
    const p = video.play()
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        video.muted = true
        video.play().catch(() => {})
      })
    }
  }
  if (video.readyState >= 2) play()
  else video.addEventListener('loadeddata', play, { once: true })
}

function paintPopupMedia() {
  const media = getPopupMedia()
  if (!media) return
  media.innerHTML = ''
  media.classList.remove('is-video-letterbox')
  setPopupVideoPlaying(false)
  const token = (state.popup.mediaToken = (state.popup.mediaToken || 0) + 1)
  const item = state.popup.gallery?.[state.popup.index]
  if (item?.type === 'video' && item.src) {
    media.style.backgroundImage = ''
    media.style.backgroundSize = ''
    media.style.backgroundPosition = ''
    media.style.backgroundRepeat = ''
    media.style.backgroundColor = 'transparent'
    media.classList.remove('is-video-letterbox')
    const video = document.createElement('video')
    video.src = item.src
    if (item.poster) video.poster = item.poster
    video.controls = !isMobileLayout()
    video.playsInline = true
    video.preload = 'auto'
    video.setAttribute('playsinline', '')
    video.setAttribute('webkit-playsinline', '')
    video.disablePictureInPicture = true
    video.style.width = '100%'
    video.style.height = '100%'
    video.style.objectFit = 'contain'
    video.style.objectPosition = 'center'
    video.style.borderRadius = 'inherit'
    video.style.backgroundColor = 'transparent'
    const applyVideoAspect = () => {
      if (token !== state.popup.mediaToken) return
      setPopupVideoLetterbox(video.videoWidth, video.videoHeight)
    }
    video.addEventListener('loadedmetadata', applyVideoAspect)
    if (video.readyState >= 1) applyVideoAspect()
    media.appendChild(video)
    bindPopupVideoChrome(video)
    tryAutoplayPopupVideo(video)
    return
  }
  const src = item?.src || state.popup.sources?.[state.popup.index]
  if (src) {
    media.style.backgroundImage = `url("${src}")`
    media.style.backgroundSize = 'contain'
    media.style.backgroundPosition = 'center'
    media.style.backgroundRepeat = 'no-repeat'
    media.style.backgroundColor = 'transparent'
  } else {
    media.style.backgroundImage = ''
    media.style.backgroundSize = ''
    media.style.backgroundPosition = ''
    media.style.backgroundRepeat = ''
    media.style.backgroundColor = ''
  }
}

function openPopup(count = 4, index = 0, { sources = null, gallery = null } = {}) {
  const len = Math.max(count, 1)
  state.popup = {
    open: true,
    items: placeholderCount(len),
    index: ((index % len) + len) % len,
    sources,
    gallery,
  }
  const popup = document.getElementById('media-popup')
  const strip = document.getElementById('popup-strip')
  if (strip) strip.innerHTML = renderPopupThumbs(len, state.popup.index, sources)
  syncPopupStripMode(len)
  popup.hidden = false
  popup.classList.add('is-open')
  popup.setAttribute('aria-hidden', 'false')
  document.body.style.overflow = 'hidden'
  resetPopupZoom()
  syncPopupThumbs()
  bumpPopupChrome()
}

function closePopup() {
  state.popup.open = false
  clearPopupChromeTimer()
  resetPopupZoom()
  clearPeekMedia()
  const media = getPopupMedia()
  const playing = media?.querySelector('video')
  if (playing) {
    playing.pause()
    playing.removeAttribute('src')
    playing.load()
  }
  if (media) {
    media.innerHTML = ''
    media.classList.remove('is-video-letterbox')
    media.style.backgroundColor = ''
  }
  const popup = document.getElementById('media-popup')
  popup.hidden = true
  popup.classList.remove('is-open', 'is-video-playing')
  popup.setAttribute('aria-hidden', 'true')
  document.body.style.overflow = ''
}

function syncPopupThumbs() {
  const strip = document.getElementById('popup-strip')
  const thumbs = app.querySelectorAll('.popup__thumb')
  thumbs.forEach((el, i) => {
    el.classList.toggle('is-active', i === state.popup.index)
  })
  const active = thumbs[state.popup.index]
  if (active && strip && trackCanScrollX(strip)) {
    const target =
      active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2
    const soft = getSoftScroller(strip)
    soft.animateTo(Math.max(0, target))
  }
  paintPopupMedia()
  bumpPopupChrome()
}

function movePopup(delta) {
  const len = state.popup.items.length || 1
  state.popup.index = (state.popup.index + delta + len) % len
  resetPopupZoom()
  syncPopupThumbs()
}

/**
 * Ease-out для полного page-scroll по nav.
 * Expo слишком фронт-лоадит на длинных дистанциях (whoosh + долгий crawl);
 * quart даёт заметное замедление к концу без рывка в первой трети.
 */
function easeOutQuart(t) {
  const u = 1 - Math.min(1, Math.max(0, t))
  return 1 - u * u * u * u
}

let scrollAnimRaf = 0
let scrollAnimResolve = null

/** Lenis-like: wheel копит targetY, rAF ease догоняет (не native wheel). */
let wheelYTarget = null
let wheelYRaf = 0
const WHEEL_Y_EASE = 0.145

function cancelWheelSmooth() {
  wheelYTarget = null
  if (wheelYRaf) {
    cancelAnimationFrame(wheelYRaf)
    wheelYRaf = 0
  }
}

function maxScrollY() {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
}

function tickWheelY() {
  wheelYRaf = 0
  if (wheelYTarget == null) return
  const tgt = Math.max(0, Math.min(maxScrollY(), wheelYTarget))
  wheelYTarget = tgt
  const cur = window.scrollY
  const gap = tgt - cur
  if (Math.abs(gap) < 0.5) {
    window.scrollTo(0, tgt)
    wheelYTarget = null
    updateNavScrollState()
    updateActiveSectionByScroll()
    updateParallax()
    updateFloater()
    return
  }
  const next = cur + gap * WHEEL_Y_EASE
  window.scrollTo(0, next)
  updateNavScrollState()
  updateActiveSectionByScroll()
  updateParallax()
  updateFloater()
  wheelYRaf = requestAnimationFrame(tickWheelY)
}

function wheelDeltaY(e) {
  let dy = e.deltaY
  if (e.deltaMode === 1) dy *= 16
  else if (e.deltaMode === 2) dy *= window.innerHeight
  return dy
}

function cancelScrollAnim() {
  if (scrollAnimRaf) {
    cancelAnimationFrame(scrollAnimRaf)
    scrollAnimRaf = 0
  }
  if (scrollAnimResolve) {
    const done = scrollAnimResolve
    scrollAnimResolve = null
    done()
  }
}

function animateScrollY(toY, duration = 720) {
  cancelScrollAnim()
  cancelWheelSmooth()
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const fromY = window.scrollY
  const dist = toY - fromY
  if (reduceMotion || Math.abs(dist) < 1) {
    window.scrollTo(0, toY)
    updateNavScrollState()
    updateNavIndicator()
    return Promise.resolve()
  }
  const start = performance.now()
  return new Promise((resolve) => {
    scrollAnimResolve = resolve
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const y = fromY + dist * easeOutQuart(t)
      window.scrollTo(0, y)
      updateNavScrollState()
      updateNavIndicator()
      if (t < 1) {
        scrollAnimRaf = requestAnimationFrame(step)
      } else {
        scrollAnimRaf = 0
        scrollAnimResolve = null
        window.scrollTo(0, toY)
        updateNavScrollState()
        updateNavIndicator()
        resolve()
      }
    }
    scrollAnimRaf = requestAnimationFrame(step)
  })
}

/** Целевая высота nav: 220 (01) наверху, 128 (02) после скролла — без mid-transition. */
function navHeightForScroll(docTop) {
  const finalY = docTop - 128 - 12
  return finalY > 80 ? 128 : 220
}

/** docY без translateY от .reveal (иначе якорь уезжает на 28px до is-visible). */
function elementDocTop(el) {
  const rect = el.getBoundingClientRect()
  let ty = 0
  const tr = getComputedStyle(el).transform
  if (tr && tr !== 'none') {
    const m = /^matrix\((.+)\)$/.exec(tr)
    if (m) {
      const parts = m[1].split(',').map((v) => Number(v.trim()))
      ty = parts[5] || 0
    }
  }
  return rect.top + window.scrollY - ty
}

function sectionScrollTarget(el) {
  const docTopNow = elementDocTop(el)
  const nav = document.getElementById('site-nav')
  const navHNow = nav ? nav.offsetHeight : 220
  const navHFinal = navHeightForScroll(docTopNow)
  /* sticky nav при 01→02 уменьшает in-flow высоту — контент поднимается на delta */
  const collapse = Math.max(0, navHNow - navHFinal)
  const docTopFinal = docTopNow - collapse
  return Math.max(0, docTopFinal - navHFinal - 12)
}

function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return

  const from = window.scrollY
  const target = sectionScrollTarget(el)
  const dist = Math.abs(target - from)

  // клик по табу: зафиксировать menu_select на цели, пока доезжает скролл
  state.activeNav = id
  /* lock дольше на длинных переездах — иначе scroll-spy перебьёт indicator */
  const duration = Math.min(1600, Math.max(700, 520 + dist * 0.5))
  state.navLockUntil = performance.now() + duration + 200
  updateNavIndicator()

  const nav = document.getElementById('site-nav')
  const wantScrolled = !isMobileLayout() && (target > 80 || from > 80)
  /* сразу конечная высота nav 02 — без mid-transition / anchoring-сдвига.
   * is-nav-instant гасит и transition фото (иначе рассинхрон с height). */
  if (nav) {
    nav.style.transition = 'none'
    nav.classList.add('is-nav-instant')
    state.navScrolledPin = wantScrolled
    state.navScrollPinActive = true
    setNavScrolled(wantScrolled)
    void nav.offsetHeight
  }

  updateNavIndicator()

  /*
   * Полный путь с easeOutQuart (не jump + 48px settle — тот ощущался рывком).
   * Target по конечной высоте nav 02 (не mid-transition).
   */
  animateScrollY(target, duration).then(() => {
    clearNavScrollPin()
    if (nav) {
      nav.style.transition = ''
      nav.classList.remove('is-nav-instant')
    }
    updateNavScrollState()
    updateNavIndicator()
  })
}

function updateNavIndicator({ instant = false } = {}) {
  const nav = document.getElementById('site-nav')
  const indicator = document.getElementById('nav-indicator')
  if (!nav || !indicator) return

  const tabs = [...nav.querySelectorAll('.nav__tab')]
  const active = tabs.find((t) => t.dataset.nav === state.activeNav) || tabs[0]
  if (!active) return

  const row = active.parentElement
  const rowRect = row.getBoundingClientRect()
  const tabRect = active.getBoundingClientRect()
  /* Figma Menu indicator: контейнер 77, видимая полоска ≈71 */
  const width = 71
  const left = tabRect.left - rowRect.left + (tabRect.width - width) / 2

  if (instant) indicator.classList.add('is-instant')
  indicator.style.width = `${width}px`
  indicator.style.transform = `translateX(${left}px)`
  if (instant) {
    // следующий кадр — снова с плавным easing
    requestAnimationFrame(() => {
      indicator.classList.remove('is-instant')
    })
  }
}

function updateActiveSectionByScroll() {
  if (performance.now() < state.navLockUntil) return

  const nav = document.getElementById('site-nav')
  const navH = nav ? nav.offsetHeight : 0
  /* макет: заголовок секции в центральной трети — берём последнюю, чей top прошёл probe */
  const probe = navH + window.innerHeight / 3
  let current = copy.nav[0]?.id || state.activeNav

  for (const item of copy.nav) {
    const el = document.getElementById(item.id)
    if (!el) continue
    if (el.getBoundingClientRect().top <= probe) current = item.id
  }

  if (current !== state.activeNav) {
    state.activeNav = current
    updateNavIndicator()
  }
}

/**
 * Mobile layout: narrow viewport OR phone-like input (coarse + no hover).
 * Landscape phones (width ≳844–932) keep fullscreen Telegram viewer,
 * not desktop 894×610 modal.
 */
function isMobileLayout() {
  return (
    window.matchMedia('(max-width: 900px)').matches ||
    window.matchMedia('(hover: none) and (pointer: coarse) and (max-height: 520px)').matches
  )
}

/** Desktop 01↔02: класс is-scrolled; фото анимируется CSS transition (как height). */
function setNavScrolled(scrolled) {
  const nav = document.getElementById('site-nav')
  if (!nav) return
  nav.classList.toggle('is-scrolled', scrolled)
}

function clearNavScrollPin() {
  state.navScrollPinActive = false
  state.navScrolledPin = null
}

/**
 * Плашки метрик и кнопка «Скачать резюме»:
 * - плашки никогда не сжимаются уже нужной под текст ширины + отступ (и не вытягиваются в узкие прямоугольники);
 * - текст на кнопке никогда не переносится на 2-ю строку;
 * - если экран уже минимально допустимой ширины, оба блока пропорционально даунскейлятся.
 */
let lastFitHeroKey = ''

function fitHeroBlocks({ force = false } = {}) {
  const metricsSlot = document.querySelector('.hero-metrics-slot')
  const metrics = metricsSlot?.querySelector('.hero-metrics')
  const ctaSlot = document.querySelector('.hero-cta-slot')
  const ctaScale = ctaSlot?.querySelector('.hero-cta-scale')
  const ctaBtn = ctaScale?.querySelector('.btn--lg')
  const mobile = isMobileLayout()
  const fitKey = `${mobile ? 'm' : 'd'}|${state.lang}|${metricsSlot?.clientWidth || 0}|${ctaSlot?.clientWidth || 0}`
  if (!force && fitKey === lastFitHeroKey) return
  lastFitHeroKey = fitKey

  if (metricsSlot && metrics) {
    const availW = metricsSlot.clientWidth
    if (availW > 0) {
      const prevSlotH = metricsSlot.offsetHeight
      /* Удерживаем высоту слота на время замера, чтобы position:absolute не схлопывал scrollHeight и не прыгал scrollY на мобиле */
      if (prevSlotH > 0) metricsSlot.style.height = `${prevSlotH}px`
      metricsSlot.classList.remove('is-scaled')
      metrics.style.width = ''
      metrics.style.transform = ''

      const cols = mobile ? 2 : 4
      const cs = getComputedStyle(metrics)
      const colGap = parseFloat(cs.columnGap) || (mobile ? 8 : 16)
      const padReserve = mobile ? 14 : 12
      const baseMinCardW = mobile ? 176 : 248
      const cards = [...metrics.querySelectorAll('.hero-metrics__card')]

      const measureRequiredCardW = () => {
        let need = baseMinCardW
        for (const card of cards) {
          const ccs = getComputedStyle(card)
          const padX = (parseFloat(ccs.paddingLeft) || 0) + (parseFloat(ccs.paddingRight) || 0)
          const cw = card.clientWidth
          if (card.scrollWidth > cw + 0.5) {
            need = Math.max(need, card.scrollWidth + padReserve)
          }
          card
            .querySelectorAll('.hero-metrics__value, .hero-metrics__label, .hero-metrics__note')
            .forEach((el) => {
              const sw = el.scrollWidth
              const ew = el.clientWidth
              if (sw > ew + 0.5) {
                need = Math.max(need, cw + (sw - ew) + padReserve)
              } else if (el.classList.contains('hero-metrics__value')) {
                need = Math.max(need, sw + padX + padReserve)
              }
            })
        }
        return Math.ceil(need)
      }

      let neededCardW = measureRequiredCardW()
      let naturalW = neededCardW * cols + colGap * (cols - 1)

      if (naturalW > availW + 0.5) {
        metricsSlot.classList.add('is-scaled')
        metrics.style.width = `${naturalW}px`
        const refinedCardW = measureRequiredCardW()
        if (refinedCardW > neededCardW) {
          neededCardW = refinedCardW
          naturalW = neededCardW * cols + colGap * (cols - 1)
          metrics.style.width = `${naturalW}px`
        }
        const scale = availW / naturalW
        const naturalH = metrics.offsetHeight
        metrics.style.transform = `scale(${scale})`
        metricsSlot.style.height = `${Math.ceil(naturalH * scale)}px`
      } else {
        metricsSlot.style.height = ''
      }
    }
  }

  if (ctaSlot && ctaScale && ctaBtn) {
    const rawAvailW = ctaSlot.clientWidth
    const maxBtnW = mobile ? Math.max(120, rawAvailW - 12) : rawAvailW
    if (maxBtnW > 0) {
      const prevCtaH = ctaSlot.offsetHeight
      if (prevCtaH > 0) ctaSlot.style.height = `${prevCtaH}px`
      ctaSlot.classList.remove('is-scaled')
      ctaScale.style.transform = ''
      const btnW = ctaBtn.offsetWidth
      if (btnW > maxBtnW + 0.5) {
        const scale = maxBtnW / btnW
        const btnH = ctaBtn.offsetHeight
        ctaSlot.classList.add('is-scaled')
        ctaScale.style.transform = `translateX(-50%) scale(${scale})`
        ctaSlot.style.height = `${Math.ceil(btnH * scale)}px`
      } else {
        ctaSlot.style.height = ''
      }
    }
  }
}

/** Три кнопки шапки остаются в одну строку: если ряд не влезает, все три мельче. */
function fitNavLinks() {
  const header = document.querySelector('.nav__header')
  const links = document.querySelector('.nav__links')
  if (!header || !links) return
  if (getComputedStyle(links).display === 'none') {
    links.style.removeProperty('--nav-link-size')
    return
  }
  const max = 16
  const min = 11
  const apply = (size) => links.style.setProperty('--nav-link-size', `${size}px`)
  const cramped = () =>
    [...links.querySelectorAll('.nav__link')].some((link) => link.scrollWidth > link.clientWidth + 1)
  apply(max)
  if (!cramped()) return
  let lo = min
  let hi = max
  let best = min
  for (let i = 0; i < 8; i += 1) {
    const mid = (lo + hi) / 2
    apply(mid)
    if (!cramped()) {
      best = mid
      lo = mid
    } else {
      hi = mid
    }
  }
  apply(Math.round(best * 10) / 10)
}

function updateNavScrollState() {
  // 01→02 только desktop: на mobile is-scrolled схлопывал pad 64→0 (рывк фото+имени)
  if (isMobileLayout()) {
    setNavScrolled(false)
    fitNavLinks()
    return
  }
  /* нельзя проверять pin != null: false валидное значение и глушило 01→02 */
  if (state.navScrollPinActive && performance.now() < state.navLockUntil) {
    setNavScrolled(state.navScrolledPin)
    return
  }
  if (state.navScrollPinActive) clearNavScrollPin()
  setNavScrolled(window.scrollY > 80)
  fitNavLinks()
}

function updateParallax() {
  const y = window.scrollY
  /* Hero only: keep bottom-anchored translateY(-100%), add subtle scroll offset. */
  app.querySelectorAll('.bg-watermark[data-parallax]').forEach((el) => {
    const factor = Number(el.dataset.parallax) || 0.25
    const offset = y * factor * 0.1
    el.style.transform = `translateY(calc(-100% + ${offset}px))`
  })
  app.querySelectorAll('.about__bg[data-parallax]').forEach((el) => {
    const factor = Number(el.dataset.parallax) || 0.2
    if (isMobileLayout()) {
      /*
        Верхнее положение текста относительно фото не выше исходного (+18px),
        а нижнее плавно ходит до -10px (общий ход 28px, без CSS-задержки).
      */
      const about = el.closest('.about')
      const top = about ? about.getBoundingClientRect().top : 0
      const raw = (window.innerHeight * 0.62 - top) * factor * 0.42
      const offset = Math.max(-10, Math.min(raw, 18))
      el.style.transform = `translateX(-50%) translateY(${offset.toFixed(1)}px)`
      return
    }
    el.style.transform = `translateX(-50%) translateY(${y * factor * 0.12}px)`
  })
}

function hideCaseFloater(floater) {
  floater.hidden = true
  floater.classList.remove('is-visible')
  floater.setAttribute('aria-hidden', 'true')
  floater.innerHTML = ''
  floater.dataset.floaterGroup = ''
}

function updateFloater() {
  const floater = document.getElementById('case-floater')
  if (!floater) return
  if (window.matchMedia('(min-width: 901px)').matches) {
    hideCaseFloater(floater)
    updateDeviceShade()
    return
  }

  let shownGroup = null
  for (const groupId of state.openGroups) {
    const card = getCard(groupId)
    if (!card) continue
    const rect = card.getBoundingClientRect()
    /* низ плашки ушёл за край — Case Floater (17:4280) */
    if (rect.top < window.innerHeight && rect.bottom > window.innerHeight) {
      shownGroup = groups.find((g) => g.id === groupId) || null
    }
  }

  if (shownGroup) {
    /* не пересобирать DOM на каждом scroll — иначе mid-tap ломает «Свернуть» */
    if (floater.dataset.floaterGroup !== shownGroup.id) {
      floater.innerHTML = `
      <span class="case-floater__title">${shownGroup.title}</span>
      <button class="btn btn--ghost case-floater__collapse" type="button" data-collapse="${shownGroup.id}">${ui('collapse')}</button>`
      floater.dataset.floaterGroup = shownGroup.id
    }
    floater.hidden = false
    floater.classList.add('is-visible')
    floater.setAttribute('aria-hidden', 'false')
  } else {
    hideCaseFloater(floater)
  }
  updateDeviceShade()
}

/**
 * Device UI Bg (верх): только когда Ru/Fr ушёл с экрана — иначе перекрывает переключатель.
 * Floater Bg (низ): вместе с Case Floater (макет-компоненты).
 */
function updateDeviceShade() {
  const top = document.querySelector('.device-shade--top')
  const bottom = document.querySelector('.device-shade--bottom')
  const social = document.querySelector('.device-social')
  if (!top && !bottom && !social) return

  const setSocial = (on) => {
    if (!social) return
    social.classList.toggle('is-visible', on)
    social.hidden = !on
    social.setAttribute('aria-hidden', String(!on))
  }

  const mobile = window.matchMedia('(max-width: 900px)').matches
  if (!mobile) {
    top?.classList.remove('is-visible')
    bottom?.classList.remove('is-visible')
    top?.setAttribute('aria-hidden', 'true')
    bottom?.setAttribute('aria-hidden', 'true')
    setSocial(false)
    return
  }

  const lang = document.querySelector('.lang-switch')
  const langGone = lang ? lang.getBoundingClientRect().bottom <= 0 : window.scrollY > 80
  top?.classList.toggle('is-visible', langGone)
  top?.setAttribute('aria-hidden', String(!langGone))
  setSocial(langGone)

  const floaterOn = document.getElementById('case-floater')?.classList.contains('is-visible')
  bottom?.classList.toggle('is-visible', !!floaterOn)
  bottom?.setAttribute('aria-hidden', String(!floaterOn))
}

let revealObserver = null
function observeReveals() {
  revealObserver?.disconnect()
  revealObserver = null
  const els = app.querySelectorAll('.reveal')
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'))
    return
  }

  // появление каждый раз при входе в экран (макет: с Cases и ниже)
  // threshold 0: высокий .cases (~5 карточек) иначе не набирает 15% и остаётся opacity:0
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
        } else {
          // сброс без анимации «уезжания», чтобы следующий вход снова с fade+slide
          entry.target.classList.add('reveal--reset')
          entry.target.classList.remove('is-visible')
          // force reflow then allow transition again
          void entry.target.offsetWidth
          entry.target.classList.remove('reveal--reset')
        }
      })
    },
    /*
      -8% bottom: start before the block is fully on-screen.
      About uses a taller absolute photo than its layout box — slightly
      earlier margin avoids a late pop once the title is already visible.
    */
    { threshold: 0, rootMargin: '0px 0px -4% 0px' },
  )
  els.forEach((el) => revealObserver.observe(el))
}

function setLangMenuOpen(open) {
  const trigger = app.querySelector('[data-lang-trigger]')
  const menu = app.querySelector('#lang-menu')
  if (!trigger || !menu) return
  trigger.setAttribute('aria-expanded', String(open))
  menu.hidden = !open
}

function setLang(code) {
  if (!LANGS.some((l) => l.code === code)) return
  if (state.lang === code) {
    setLangMenuOpen(false)
    return
  }
  const prevScrollY = window.scrollY
  if (state.popup.open) closePopup()
  state.lang = code
  saveLang(code)
  copy = getCopy(state.lang)
  groups = getGroups(state.lang)
  render()
  bindScaleObserver()
  fitHeroBlocks({ force: true })
  syncSiteScale()
  updateDeviceShade()
  updateNavScrollState()
  updateActiveSectionByScroll()
  updateFloater()
  fitNavLinks()
  window.scrollTo(0, prevScrollY)
}

let delegatedEventsBound = false
function bindEvents() {
  if (!delegatedEventsBound) {
    delegatedEventsBound = true
    app.addEventListener('click', (e) => {
    const langTrigger = e.target.closest('[data-lang-trigger]')
    if (langTrigger) {
      const isOpen = langTrigger.getAttribute('aria-expanded') === 'true'
      setLangMenuOpen(!isOpen)
      return
    }

    const langOption = e.target.closest('[data-lang-option]')
    if (langOption) {
      setLang(langOption.dataset.langOption)
      return
    }

    const langBtn = e.target.closest('[data-lang]')
    if (langBtn) {
      setLang(langBtn.dataset.lang)
      return
    }

    if (!e.target.closest('[data-lang-switch]')) {
      setLangMenuOpen(false)
    }

    const navTab = e.target.closest('[data-nav]')
    if (navTab) {
      scrollToSection(navTab.dataset.nav)
      return
    }

    /* Max / LinkedIn / resume PDF — native href; прочие data-external глотаем */
    const external = e.target.closest('[data-external]')
    if (external) {
      const kind = external.getAttribute('data-external')
      if (kind === 'max' || kind === 'telegram' || kind === 'linkedin' || kind === 'resume') {
        return
      }
      e.preventDefault()
      return
    }

    const collapse = e.target.closest('[data-collapse]')
    if (collapse) {
      e.preventDefault()
      e.stopPropagation()
      const groupId = collapse.dataset.collapse
      if (groupId) collapseGroup(groupId)
      return
    }

    const caseToggle = e.target.closest('[data-case-toggle]')
    if (caseToggle) {
      e.stopPropagation()
      toggleMobileCase(caseToggle.dataset.caseToggle, caseToggle.dataset.caseId)
      return
    }

    const caseNav = e.target.closest('[data-case-nav]')
    if (caseNav) {
      e.stopPropagation()
      selectCase(caseNav.dataset.caseNav, caseNav.dataset.caseId)
      return
    }

    const openPopupBtn = e.target.closest('[data-open-popup]')
    if (openPopupBtn) {
      e.stopPropagation()
      const group = groups.find((g) => g.id === openPopupBtn.dataset.openPopup)
      const caseId = openPopupBtn.dataset.caseId || state.activeCase[group?.id]
      const active = group?.cases.find((c) => c.id === caseId) || group?.cases[0]
      openCasePopup(active, group?.id, Number(openPopupBtn.dataset.popupIndex) || 0)
      return
    }

    const cert = e.target.closest('[data-cert]')
    if (cert) {
      e.preventDefault()
      const idx = Number(cert.getAttribute('data-cert')) || 0
      openPopup(CERT_COUNT, idx, {
        sources: certificates.map((c) => c.src),
      })
      return
    }

    if (e.target.closest('[data-popup-close]')) {
      closePopup()
      return
    }
    if (e.target.closest('[data-popup-prev]')) {
      movePopup(-1)
      return
    }
    if (e.target.closest('[data-popup-next]')) {
      movePopup(1)
      return
    }
    const goto = e.target.closest('[data-popup-goto]')
    if (goto) {
      state.popup.index = Number(goto.dataset.popupGoto) || 0
      syncPopupThumbs()
      return
    }

    const card = e.target.closest('.case-card')
    if (card && !card.classList.contains('is-open')) {
      openGroup(card.dataset.group)
      return
    }
  })

  app.addEventListener('keydown', (e) => {
    const card = e.target.closest?.('.case-card')
    if (card && (e.key === 'Enter' || e.key === ' ')) {
      const caseNav = e.target.closest('[data-case-nav]')
      if (caseNav) {
        e.preventDefault()
        selectCase(caseNav.dataset.caseNav, caseNav.dataset.caseId)
        return
      }
      if (e.target.closest('button, a')) return
      e.preventDefault()
      if (card.classList.contains('is-open')) return
      openGroup(card.dataset.group)
    }
    if (e.key === 'Escape') {
      const menu = app.querySelector('#lang-menu')
      if (menu && !menu.hidden) {
        setLangMenuOpen(false)
        app.querySelector('[data-lang-trigger]')?.focus()
        return
      }
      if (state.popup.open) closePopup()
    }
  })
  }

  bindCertsCarousel()

  // Pressed feedback for buttons + nav contact pills
  app.querySelectorAll('.btn, .nav__link').forEach((btn) => {
    btn.addEventListener('pointerdown', () => btn.classList.add('is-pressed'))
    btn.addEventListener('pointerup', () => btn.classList.remove('is-pressed'))
    btn.addEventListener('pointerleave', () => btn.classList.remove('is-pressed'))
    btn.addEventListener('pointercancel', () => btn.classList.remove('is-pressed'))
  })

  bindPopupWheel()
  bindPopupGestures()
  const popupEl = document.getElementById('media-popup')
  if (popupEl) bindThumbsDrag(popupEl)
}

window.addEventListener(
  'scroll',
  () => {
    updateNavScrollState()
    updateActiveSectionByScroll()
    updateParallax()
    updateFloater()
    /* Device UI Bg: внутри updateFloater → updateDeviceShade */
  },
  { passive: true },
)

/*
 * Плавный вертикальный wheel по странице (accumulate + ease).
 * Над certs / thumbs / popup — не трогаем (горизонтальные зоны сами preventDefault).
 * Прерывает nav animateScrollY; nav и wheel отменяют друг друга.
 */
window.addEventListener(
  'wheel',
  (e) => {
    if (state.popup.open) return
    if (e.defaultPrevented) return
    /* Ctrl/Cmd+wheel и pinch→ctrlwheel — нативный page-zoom; не перехватывать */
    if (e.ctrlKey || e.metaKey) return
    const t = e.target
    if (t?.closest?.('[data-certs-scroll], [data-thumbs-scroll]')) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      if (scrollAnimRaf) cancelScrollAnim()
      cancelWheelSmooth()
      return
    }

    e.preventDefault()
    cancelScrollAnim()
    /* иначе pin от таба держит nav 02, пока не истечёт navLockUntil */
    clearNavScrollPin()
    state.navLockUntil = 0

    const dy = wheelDeltaY(e)
    /* если rAF не крутится — брать фактический scrollY (не протухший target) */
    if (!wheelYRaf || wheelYTarget == null) wheelYTarget = window.scrollY
    wheelYTarget = Math.max(0, Math.min(maxScrollY(), wheelYTarget + dy))
    if (!wheelYRaf) wheelYRaf = requestAnimationFrame(tickWheelY)
  },
  { passive: false, capture: true },
)

/**
 * CSS-размер окна без Chrome page-zoom (Ctrl±).
 * Page-zoom сжимает innerWidth; outerWidth почти не меняется → zoom ≈ outer/inner.
 * Если outer «битый» (iframe / embedded), fallback на inner как есть.
 */
function layoutViewportSize() {
  const iw = window.innerWidth
  const ih = window.innerHeight
  const ow = window.outerWidth
  let z = 1
  if (ow >= 200 && iw > 0) {
    const zoomW = ow / iw
    /* page zoom обычно 0.85…3; outer<<inner — мусорные outer в embedded UI */
    if (zoomW >= 0.85 && zoomW <= 3) z = zoomW
  }
  return { w: iw * z, h: ih * z }
}

/**
 * Desktop: всё содержимое ниже плашек хедера (.page__scale--main) в 75% (включая 1920×1080 @ 100% и 4K).
 * Навбар (.nav) и плашки в хедере (.hero-top) остаются в 100%. Мобила — 100%.
 * transform:scale оставляет layout-высоту — слот обрезается точно по низу .site-footer.
 */
function syncSiteScale() {
  const root = document.documentElement
  const slot = document.querySelector('.page__scale-slot')
  const scaleMain = document.querySelector('.page__scale--main')
  const release = () => {
    if (!slot) return
    slot.style.height = ''
    slot.style.overflow = ''
  }
  if (isMobileLayout()) {
    root.style.setProperty('--site-scale', '1')
    release()
    return
  }
  const cs = getComputedStyle(root)
  const floor = parseFloat(cs.getPropertyValue('--site-scale-floor')) || 0.75
  const scale = floor
  root.style.setProperty('--site-scale', String(scale))
  if (!scaleMain || !slot) return
  if (scale >= 0.999) {
    release()
    return
  }
  const applySlotHeight = () => {
    const mainEl = scaleMain.querySelector('.main') || scaleMain
    const lastEl = mainEl.lastElementChild || mainEl
    const slotTop = slot.getBoundingClientRect().top
    const bottom = Math.max(
      lastEl.getBoundingClientRect().bottom,
      mainEl.getBoundingClientRect().bottom,
    )
    const exactH = Math.ceil(bottom - slotTop)
    if (exactH > 0) {
      const next = `${exactH}px`
      if (slot.style.height !== next) slot.style.height = next
      if (slot.style.overflow !== 'hidden') slot.style.overflow = 'hidden'
    }
  }
  applySlotHeight()
  requestAnimationFrame(applySlotHeight)
}

let scaleObserver = null
function bindScaleObserver() {
  scaleObserver?.disconnect()
  scaleObserver = null
  const scaleMain = document.querySelector('.page__scale--main')
  if (!scaleMain || typeof ResizeObserver === 'undefined') return
  scaleObserver = new ResizeObserver(() => syncSiteScale())
  scaleObserver.observe(scaleMain)
}

let layoutWasMobile = isMobileLayout()
window.addEventListener('resize', () => {
  const nowMobile = isMobileLayout()
  if (nowMobile !== layoutWasMobile) {
    layoutWasMobile = nowMobile
    syncOpenCards()
    syncPopupCloseButton()
    if (!nowMobile) clearPopupChromeTimer()
    else if (state.popup.open) bumpPopupChrome()
  }
  /*
   * Letterbox смотрит на isNarrowViewport (900px), не только на isMobileLayout.
   * Иначе уши/controls обновлялись лишь после next/prev (paintPopupMedia).
   */
  if (state.popup.open) syncPopupVideoLayout()
  fitHeroBlocks()
  syncSiteScale()
  updateNavIndicator()
  updateFloater()
  fitNavLinks()
})

render()
bindScaleObserver()
fitHeroBlocks({ force: true })
syncSiteScale()
if (document.fonts?.ready) {
  document.fonts.ready.then(() => {
    fitHeroBlocks({ force: true })
    syncSiteScale()
  })
}
window.addEventListener('load', () => {
  fitHeroBlocks({ force: true })
  syncSiteScale()
})
updateDeviceShade()
updateNavScrollState()
updateParallax()

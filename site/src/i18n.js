import translations from './translations.json'
import { copy as baseCopy, groups as baseGroups } from './data.js'

export const SUPPORTED_LANGS = ['ru', 'en', 'fr']

function pick(entry, lang, fallback = '') {
  if (!entry || typeof entry !== 'object') return fallback
  return entry[lang] || entry.ru || fallback
}

export function detectInitialLang() {
  try {
    const param = new URLSearchParams(window.location.search).get('lang')?.toLowerCase()
    if (param && SUPPORTED_LANGS.includes(param)) return param
    const saved = window.localStorage?.getItem('vitavie-lang')?.toLowerCase()
    if (saved && SUPPORTED_LANGS.includes(saved)) return saved
  } catch {
    /* ignore storage/URL restrictions */
  }
  return 'ru'
}

export function saveLang(lang) {
  try {
    window.localStorage?.setItem('vitavie-lang', lang)
  } catch {
    /* ignore */
  }
}

export function tMeta(lang, key) {
  return pick(translations.meta?.[key], lang)
}

export function tUi(lang, key) {
  return pick(translations.ui?.[key], lang)
}

export function tAria(lang, key) {
  return pick(translations.aria?.[key], lang)
}

const METRIC_ART_BY_LANG = {
  experience: {
    ru: '/assets/metrics/timeline.png',
    en: '/assets/metrics/timeline-en.png',
    fr: '/assets/metrics/timeline-fr.png',
  },
}

export function getCopy(lang) {
  const trCopy = translations.copy || {}
  const trMetrics = translations.metrics || {}
  const trNav = translations.nav || {}
  const aboutLeftLead = pick(trCopy.aboutLeftLead, lang)
  const aboutLeftBody = pick(trCopy.aboutLeftBody, lang)

  return {
    ...baseCopy,
    role: pick(trCopy.role, lang, baseCopy.role),
    name: pick(trCopy.name, lang, baseCopy.name),
    location: pick(trCopy.location, lang, baseCopy.location),
    locationShort: pick(trCopy.locationShort, lang, baseCopy.locationShort),
    aboutLeftLead,
    aboutLeftBody,
    aboutLeft: aboutLeftLead && aboutLeftBody ? `${aboutLeftLead} ${aboutLeftBody}` : baseCopy.aboutLeft,
    aboutRight: pick(trCopy.aboutRight, lang, baseCopy.aboutRight),
    metrics: baseCopy.metrics.map((m) => {
      const tm = trMetrics[m.id]
      const artByLang = METRIC_ART_BY_LANG[m.id]
      const art = artByLang ? artByLang[lang] || artByLang.ru : m.art
      if (!tm) return { ...m, art }
      return {
        ...m,
        art,
        value: pick(tm.value, lang, m.value),
        label: pick(tm.label, lang, m.label),
        note: m.note ? pick(tm.note, lang, m.note) : undefined,
      }
    }),
    nav: baseCopy.nav.map((item) => ({
      ...item,
      label: pick(trNav[item.id], lang, item.label),
    })),
  }
}

export function getGroups(lang) {
  const trGroups = translations.groups || {}
  return baseGroups.map((g) => {
    const tg = trGroups[g.id]
    if (!tg) return g
    return {
      ...g,
      title: pick(tg.title, lang, g.title),
      body: pick(tg.body, lang, g.body),
      cases: g.cases.map((c) => {
        const tc = tg.cases?.[c.id]
        if (!tc) return c
        return {
          ...c,
          title: pick(tc.title, lang, c.title),
          summary: pick(tc.summary, lang, c.summary),
          links: (c.links || []).map((link, idx) => ({
            ...link,
            label: pick(tc.links?.[idx], lang, link.label),
          })),
        }
      }),
    }
  })
}

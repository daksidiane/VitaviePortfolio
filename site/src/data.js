/** Черновые тексты из макета / кейсов.md — чистовая замена на этапе 5 */

import { asset } from './asset.js'

/** Этап 5: ассеты сертификатов (без подписей — только src / pdf) */
export const certificates = [
  { src: asset('/assets/certs/cert-01-google-ai-en.webp') },
  { src: asset('/assets/certs/cert-04-neuro-pro-en.webp') },
  { src: asset('/assets/certs/cert-05-business-booster.webp') },
  { src: asset('/assets/certs/cert-06-vibe-coding-en.webp') },
  { src: asset('/assets/certs/cert-08-elements-ai.webp') },
  {
    src: asset('/assets/certs/cert-09-inco-linkedin.webp'),
    pdf: asset('/assets/certs/cert-09-inco-linkedin.pdf'),
  },
  { src: asset('/assets/certs/cert-10-project-manager-diploma.webp') },
]

/** Резюме: не подключаем до PDF (файл .doc в assets есть, но не в CTA) */
export const resumeHref = '#'

export const telegramHref = 'https://t.me/Victoria_Danilko_Chelly'
export const linkedinHref = 'https://www.linkedin.com/in/viktoria-danilko-chelly/'

/**
 * gallery[0] = featured; остальное = thumbs.
 * type: image | video; у video — poster для превью thumbs/popup.
 * materials = gallery.length - 1 (если gallery задана); без gallery — 0 (без stub-плит).
 * Кейсы без локальной gallery остаются видимыми (триада + ссылки); пустая зона медиа OK.
 * gifNeeded: true + gifNote — accent-чип: что должно быть на GIF / чего не хватает
 *   (ссылки-доступ.md: нет гостевого доступа / нестабильная витрина).
 * links.href — только живые URL для гостя; GIF-кандидаты без фейковых `#`.
 */
export const groups = [
  {
    id: 'fundraising',
    title: 'Фандрайзинг и коммуникации НКО',
    teaser: 'Контент, который приводит деньги и доноров.',
    body: 'Фонд «В Будущее!»: сборы на Planeta, стратегия рассылок, тексты про животных/проекты, видео для бизнес-партнёров, бот текстов для сборов, зона ответственности фандрайзера.',
    /* Figma image_cases Property 1=Fundrising_NKO */
    image: asset('/assets/image_cases/fundraising.webp'),
    cases: [
      {
        id: 'planeta',
        title: 'Краудфандинг Planeta.ru',
        problem: 'Нужен поток доноров на проекты фонда через крауд-платформу.',
        done: 'Кампании на Planeta.ru, посты о сборе и животных.',
        result: 'Сборы на проекты фонда через публичные кампании.',
        materials: 0,
        featured: 'image',
        /* Planeta ×2 — GIF-кандидаты (307 / нет стабильной витрины) */
        gifNeeded: true,
        gifNote: 'Витрина кампаний Planeta.ru (Здоровый город / 233378)',
        links: [],
      },
      {
        id: 'social-fund',
        title: 'Контент соцсетей фонда и Котошеф',
        problem: 'Аудитория и доверие к фонду требуют регулярного вовлечения.',
        done: 'Посты-отчёты, истории животных, опросы, ссылки VK.',
        result: 'Живой контент для донатов и доверия.',
        materials: 4,
        featured: 'image',
        gallery: [
          { type: 'image', src: asset('/assets/cases/social-fund/featured.webp') },
          { type: 'image', src: asset('/assets/cases/social-fund/01.webp') },
          { type: 'image', src: asset('/assets/cases/social-fund/02.webp') },
          { type: 'image', src: asset('/assets/cases/social-fund/03.webp') },
          { type: 'image', src: asset('/assets/cases/social-fund/04.webp') },
        ],
        links: [
          { label: 'Отчёт for-future.ru', href: 'https://for-future.ru/report-26' },
          { label: 'Пост VK', href: 'https://vk.ru/wall-83276920_1366' },
        ],
      },
      {
        id: 'email',
        title: 'Стратегия email-рассылок',
        problem: 'Нет системного плана привлечения и удержания доноров через почту.',
        done: 'Анализ и стратегия рассылок, зона ответственности фандрайзера.',
        result: 'План email-коммуникаций для доноров.',
        materials: 0,
        featured: 'image',
        gallery: [
          /* featured.webp был photo_22 (док. фото) — снят 2026-11-30 */
          { type: 'image', src: asset('/assets/cases/email/01.webp') },
        ],
        /* Google Doc стратегия — GIF-кандидат (нет /pub) */
        gifNeeded: true,
        gifNote: 'Google Doc: стратегия email-рассылок',
        links: [],
      },
      {
        id: 'b2b',
        title: 'B2B для бизнес-партнёров',
        problem: 'Бизнесу непонятно, зачем участвовать в зоозащите и что они получают взамен.',
        done: 'Видеопрезентация с озвучкой, таймлайн в документе, баннер «Забота — это стандарт».',
        result: 'Упакованное партнёрское предложение: КСО, вовлечение сотрудников, PR.',
        materials: 1,
        featured: 'video',
        gallery: [
          {
            type: 'video',
            src: asset('/assets/cases/b2b/featured.mp4'),
            poster: asset('/assets/cases/b2b/featured-poster.webp'),
          },
          { type: 'image', src: asset('/assets/cases/b2b/01.webp') },
        ],
        /* Google Doc таймлайн — GIF-кандидат; баннер/тезисы — в gallery */
        gifNeeded: true,
        gifNote: 'Google Doc: таймлайн B2B-видео',
        links: [],
      },
    ],
  },
  {
    id: 'social',
    title: 'Контент и присутствие бренда в соцсетях',
    teaser: 'Контент, который держит аудиторию и голос бренда.',
    body: 'Посты ACI Germany / Instagram, VK, LinkedIn (в т.ч. FR), визуалы под посты, карточки товара (Flav Art).',
    /* Figma image_cases Property 1=Content_and_brands */
    image: asset('/assets/image_cases/social.webp'),
    cases: [
      {
        id: 'aci',
        title: 'Instagram ACI Germany / Wisdom Way',
        problem: 'Нужен контент для зарубежного канала.',
        done: 'Серия постов для Instagram.',
        result: 'Регулярное присутствие бренда в ленте.',
        materials: 0,
        featured: 'image',
        links: [{ label: 'Instagram wisdomway.de', href: 'https://www.instagram.com/wisdomway.de' }],
      },
      {
        id: 'linkedin',
        title: 'LinkedIn — статьи и визуалы',
        problem: 'Личный бренд на FR/RU требует экспертных материалов.',
        done: 'Статьи и визуалы под LinkedIn.',
        result: 'Экспертное присутствие и лиды.',
        materials: 3,
        featured: 'image',
        gallery: [
          { type: 'image', src: asset('/assets/cases/linkedin/featured.webp') },
          /* 01.webp = дубль ai-shorts/03.webp — снят, остаётся в ai-shorts */
          { type: 'image', src: asset('/assets/cases/linkedin/02.webp') },
          { type: 'image', src: asset('/assets/cases/linkedin/03.webp') },
          { type: 'image', src: asset('/assets/cases/linkedin/04.webp') },
        ],
        links: [
          {
            label: 'Статья LinkedIn',
            href: 'https://www.linkedin.com/pulse/lautomatisation-plut%C3%B4t-que-les-prompts-complexes-lia-%C3%A0-viktoria-g1rje',
          },
        ],
      },
      {
        id: 'flav',
        title: 'Flav Art — визуалы продукта',
        problem: 'Продукту нужен коммерческий визуальный ряд.',
        done: 'Карточки товара, креативы, короткие ролики.',
        result: 'Готовый визуал бренда еды.',
        materials: 4,
        featured: 'video',
        gallery: [
          {
            type: 'video',
            src: asset('/assets/cases/flav/featured.mp4'),
            poster: asset('/assets/cases/flav/featured-poster.webp'),
          },
          { type: 'image', src: asset('/assets/cases/flav/01.webp') },
          { type: 'image', src: asset('/assets/cases/flav/02.webp') },
          {
            type: 'video',
            src: asset('/assets/cases/flav/03.mp4'),
            poster: asset('/assets/cases/flav/03-poster.webp'),
          },
          {
            type: 'video',
            src: asset('/assets/cases/flav/04.mp4'),
            poster: asset('/assets/cases/flav/04-poster.webp'),
          },
        ],
        links: [],
      },
    ],
  },
  {
    id: 'ai',
    title: 'AI-системы производства контента',
    teaser: 'Не разовые посты, а инструменты, которые ускоряют работу.',
    body: 'Vitavie AI-Ops Suite, Social Media Insight, PostMagic, боты (визуалы LinkedIn, тексты/рассылки, аватары), Visual Crafter, радары Gmail/YouTube/дайджесты → идеи для постов.',
    /* Figma image_cases Property 1=AI_systems */
    image: asset('/assets/image_cases/ai.webp'),
    cases: [
      {
        id: 'ai-ops',
        title: 'Vitavie AI-Ops Suite',
        problem: 'Операционка контента разрознена.',
        done: 'Демо комплекса AI-инструментов.',
        result: 'Единая AI-операционка контента.',
        materials: 0,
        featured: 'video',
        gallery: [
          {
            type: 'video',
            src: asset('/assets/cases/ai-ops/featured.mp4'),
            poster: asset('/assets/cases/ai-ops/featured-poster.webp'),
          },
        ],
        links: [],
      },
      {
        id: 'insight',
        title: 'Social Media Insight AI',
        problem: 'Разбор публикаций вручную занимает время.',
        done: 'Веб-приложение и видеопрезентация.',
        result: 'Мультиязычный анализатор постов.',
        materials: 0,
        featured: 'video',
        links: [
          {
            label: 'Демо приложения',
            href: 'https://social-media-insight-ai-313102575548.europe-west2.run.app/',
          },
          { label: 'Видео на YouTube', href: 'https://youtu.be/0l-SrJ7KYbc' },
        ],
      },
      {
        id: 'postmagic',
        title: 'PostMagic AI',
        problem: 'Нужен помощник по генерации постов.',
        done: 'Веб-сервис PostMagic.',
        result: 'Быстрая генерация черновиков постов.',
        materials: 0,
        featured: 'image',
        links: [{ label: 'postmagic-ai.lovable.app', href: 'https://postmagic-ai.lovable.app/' }],
      },
      {
        id: 'objection',
        title: 'ИИ-помощник при возражениях',
        problem: 'Ответы на возражения готовятся вручную.',
        done: 'Веб-приложение (доступ гостю закрыт — GIF).',
        result: 'Черновики ответов для продаж и коммуникаций.',
        materials: 0,
        featured: 'image',
        /* manus — GIF-кандидат (403) */
        gifNeeded: true,
        gifNote: 'Демо manus: ИИ-помощник при возражениях',
        links: [],
      },
      {
        id: 'avatar-video',
        title: 'Бот-примерка одежды',
        problem: 'Съёмка спикера недоступна.',
        done: 'Ролик с говорящим аватаром.',
        result: 'Контент без съёмки.',
        /* локального avatar-ролика нет — featured = фото пайплайна */
        materials: 6,
        featured: 'image',
        gallery: [
          { type: 'image', src: asset('/assets/cases/avatar-video/featured.webp') },
          { type: 'image', src: asset('/assets/cases/avatar-video/01.webp') },
          { type: 'image', src: asset('/assets/cases/avatar-video/02.webp') },
          { type: 'image', src: asset('/assets/cases/avatar-video/03.webp') },
          { type: 'image', src: asset('/assets/cases/avatar-video/04.webp') },
          { type: 'image', src: asset('/assets/cases/avatar-video/05.webp') },
          { type: 'image', src: asset('/assets/cases/avatar-video/06.webp') },
        ],
        links: [],
      },
    ],
  },
  {
    id: 'sites',
    title: 'Сайты и цифровая упаковка',
    teaser: 'Поверхности, где живёт бренд.',
    body: 'Ведение for-future.ru, ребрендинг flkn.ru, пробные Tilda, Google Sites CV.',
    /* Figma image_cases Property 1=Sites */
    image: asset('/assets/image_cases/sites.webp'),
    cases: [
      {
        id: 'for-future',
        title: 'Ведение for-future.ru',
        problem: 'Сайт фонда нуждается в постоянном ведении.',
        done: 'Оформление и поддержка страниц.',
        result: 'Живой сайт фонда.',
        materials: 0,
        featured: 'image',
        links: [{ label: 'for-future.ru/yellow', href: 'https://for-future.ru/yellow' }],
      },
      {
        id: 'flkn',
        title: 'Ребрендинг flkn.ru',
        problem: 'Устаревший цифровой образ.',
        done: 'Обновление сайта после ребрендинга.',
        result: 'Обновлённая упаковка бренда.',
        materials: 0,
        featured: 'image',
        links: [{ label: 'flkn.ru', href: 'https://flkn.ru/' }],
      },
      {
        id: 'tilda',
        title: 'Прототипы на Tilda',
        problem: 'Нужны быстрые лендинги и CV-сайты.',
        done: 'Прототипы на Tilda.',
        result: 'Готовые быстрые посадочные.',
        materials: 0,
        featured: 'image',
        links: [
          { label: 'Tilda CV', href: 'https://viktoria-cv.tilda.ws/' },
          { label: 'Tilda fitnessprofi', href: 'https://viktoria-cv.tilda.ws/fitnessprofi' },
        ],
      },
    ],
  },
  {
    id: 'video',
    title: 'Видео и motion под задачи',
    teaser: 'Движущийся контент как отдельный результат.',
    body: 'Рилс (Google Flow), презентации с озвучкой, короткие AI-ролики, оверлеи на видео.',
    /* Figma image_cases Property 1=Video_motion */
    image: asset('/assets/image_cases/video.webp'),
    cases: [
      {
        id: 'reels',
        title: 'Рилс на Google Flow',
        problem: 'Нужен короткий вертикальный ролик.',
        done: 'Рилс с процессом на Google Flow.',
        result: 'Готовый вертикальный контент.',
        materials: 0,
        featured: 'video',
        gallery: [
          {
            type: 'video',
            src: asset('/assets/cases/reels/featured.mp4'),
            poster: asset('/assets/cases/reels/featured-poster.webp'),
          },
        ],
        links: [],
      },
      {
        id: 'ai-shorts',
        title: 'Короткие AI-ролики',
        problem: 'Нужен быстрый motion-контент.',
        done: 'Набор коротких AI-роликов и оверлеев.',
        result: 'Пакет motion-экспериментов.',
        materials: 3,
        featured: 'video',
        gallery: [
          {
            type: 'video',
            src: asset('/assets/cases/ai-shorts/featured.mp4'),
            poster: asset('/assets/cases/ai-shorts/featured-poster.webp'),
          },
          {
            type: 'video',
            src: asset('/assets/cases/ai-shorts/01.mp4'),
            poster: asset('/assets/cases/ai-shorts/01-poster.webp'),
          },
          {
            type: 'video',
            src: asset('/assets/cases/ai-shorts/02.mp4'),
            poster: asset('/assets/cases/ai-shorts/02-poster.webp'),
          },
          { type: 'image', src: asset('/assets/cases/ai-shorts/03.webp') },
        ],
        links: [],
      },
    ],
  },
]

export const copy = {
  role: 'Контент менеджер',
  name: 'Виктория Шелли',
  hero: 'Веду контент, рассылки и учебные группы для образовательных проектов и НКО, удерживаю активность участников и сокращаю время на подготовку материалов и ТЗ через ИИ.',
  aboutLeft:
    '17 лет работаю в образовании, маркетинге и НКО. Веду каналы, рассылки и учебные группы, удерживаю активность участников и сокращаю время на тексты и ТЗ с помощью ИИ.',
  aboutRight:
    'Буду рада пообщаться в Telegram и обсудить, как разгрузить команду с контентом и рассылками!',
  phone: '+123 45 67 8910',
  email: 'vitavie@gmail.com',
  nav: [
    { id: 'about', label: 'Обо мне' },
    { id: 'cases', label: 'Кейсы' },
    { id: 'certificates', label: 'Сертификаты' },
    { id: 'contacts', label: 'Контакты' },
  ],
}

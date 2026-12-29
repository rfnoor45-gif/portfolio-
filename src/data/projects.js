/**
 * PROJECTS — the single source of truth for every project on the site.
 * ------------------------------------------------------------------
 * To add a project: append one entry to the array below and drop its
 * images into /public/assets/projects/. Cards, detail pages and the
 * next/previous navigation are all generated from this list.
 *
 * Fields
 *   id        URL slug (letters, digits, hyphens). Page = #project-<id>
 *   name      Display name (same in both languages unless you split it)
 *   category  { ar, en }
 *   summary   { ar, en }  short text used on the project card
 *   overview  { ar, en }  longer intro on the details page
 *   purpose   { ar, en }
 *   features  [{ ar, en }]  only list things the project really does
 *   cover     { src, small, alt: { ar, en } }  WebP/AVIF recommended
 *   gallery   [{ src, alt: { ar, en } }]  real screenshots only
 *   url       Live project link (opens in a new tab, never shown as text).
 *             '' = shows a "coming soon" state
 *   status    'live' | 'in-development' | 'coming-soon'
 *   theme     Visual accent for the card (tones of the brand palette)
 *
 * NOTE: the current covers are original brand artwork, not screenshots.
 * Replace them, and fill `gallery`, with real screenshots when ready.
 */

const img = (file) => `assets/projects/${file}`;

export const projects = [
  {
    id: 'mafia-night',
    name: 'Mafia Night',
    nameAr: 'لعبة المافيا',
    category: { ar: 'ألعاب / تجربة تفاعلية', en: 'Gaming / Interactive Experience' },
    summary: {
      en: 'An interactive social gaming experience built around secret identities, hidden roles, strategy and deception. Designed to bring players together through suspenseful and engaging gameplay.',
      ar: 'تجربة لعبة اجتماعية تفاعلية تعتمد على الهويات السرية والأدوار المخفية والاستراتيجية والخداع، لتقدم تجربة لعب جماعية مليئة بالحماس والتشويق.',
    },
    overview: {
      en: 'Mafia Night turns the classic party game into a single-phone experience. The game host passes one device around the circle and every player privately discovers who they really are.',
      ar: 'تحوّل «لعبة المافيا» لعبة السهرات الكلاسيكية إلى تجربة على هاتف واحد؛ يمرّر مدير اللعبة الجهاز بين اللاعبين ليكتشف كل واحد منهم دوره الحقيقي بسرية.',
    },
    purpose: {
      en: 'To bring friends together around one table — no cards to print, no accounts, just suspense, conversation and strategy.',
      ar: 'جمع الأصدقاء حول طاولة واحدة؛ بلا بطاقات مطبوعة ولا حسابات، فقط التشويق والحوار والاستراتيجية.',
    },
    features: [
      { en: 'Secret role cards dealt privately on a single phone', ar: 'توزيع بطاقات الأدوار بسرية على هاتف واحد' },
      { en: 'Classic roles: Mafia, Detective, Doctor, Sniper and Citizen', ar: 'أدوار كلاسيكية: المافيا، المحقق، الطبيب، القنّاص، والمواطن' },
      { en: 'Fully Arabic, right-to-left interface', ar: 'واجهة عربية بالكامل من اليمين إلى اليسار' },
      { en: 'Works offline — no login, no ads', ar: 'يعمل دون إنترنت — بلا تسجيل دخول وبلا إعلانات' },
    ],
    cover: {
      src: img('mafia-night-cover.webp'),
      small: img('mafia-night-cover-800.webp'),
      alt: { en: 'Mafia Night cover artwork — a fedora under a spotlight with role cards', ar: 'غلاف ليلة المافيا — قبعة تحت الضوء مع بطاقات الأدوار' },
    },
    gallery: [],
    url: 'https://mafia-night-87g.pages.dev/',
    status: 'live',
    theme: 'noir',
  },
  {
    id: 'comp-lab',
    name: 'Comp Lab',
    nameAr: 'مختبر الحاسوب',
    category: { ar: 'تعليم / تقنية', en: 'Education / Technology' },
    summary: {
      en: 'A digital learning platform created for vocational computer students, combining educational resources, interactive lessons and AI-powered learning experiences.',
      ar: 'منصة تعليمية رقمية مخصصة لطلاب المهني في قسم الحاسوب، تجمع المصادر التعليمية والدروس التفاعلية وتجارب التعلم المدعومة بالذكاء الاصطناعي.',
    },
    overview: {
      en: 'Comp Lab gathers what vocational computer students need into one Arabic-first platform — study resources, lessons that invite interaction, and learning supported by AI.',
      ar: 'يجمع «مختبر الحاسوب» ما يحتاجه طالب المهني في قسم الحاسوب في منصة عربية واحدة: مصادر الدراسة، ودروس تفاعلية، وتعلّم مدعوم بالذكاء الاصطناعي.',
    },
    purpose: {
      en: 'To make the vocational computer curriculum easier to reach, understand and revise — wherever the student is.',
      ar: 'تسهيل الوصول إلى منهج الحاسوب المهني وفهمه ومراجعته، أينما كان الطالب.',
    },
    features: [
      { en: 'Educational resources for vocational computer students', ar: 'مصادر تعليمية لطلاب المهني في قسم الحاسوب' },
      { en: 'Interactive lessons', ar: 'دروس تفاعلية' },
      { en: 'AI-powered learning experiences', ar: 'تجارب تعلّم مدعومة بالذكاء الاصطناعي' },
      { en: 'Arabic-first interface', ar: 'واجهة عربية أولًا' },
    ],
    cover: {
      src: img('comp-lab-cover.webp'),
      small: img('comp-lab-cover-800.webp'),
      alt: { en: 'Comp Lab cover artwork — a processor chip beside an abstract lesson panel', ar: 'غلاف مختبر الحاسوب — معالج بجانب لوحة درس تجريدية' },
    },
    gallery: [],
    url: 'https://complab-2.complab.workers.dev/',
    status: 'live',
    theme: 'circuit',
  },
  {
    id: 'orbit',
    name: 'ORBIT',
    nameAr: 'أوربت',
    category: { ar: 'استكشاف الفضاء / تقنية', en: 'Space Exploration / Technology' },
    summary: {
      en: 'An immersive space exploration platform designed to make the universe accessible through interactive planetary exploration, astronomical information and cosmic discoveries.',
      ar: 'منصة تفاعلية لاستكشاف الفضاء والنظام الشمسي، تتيح التعرف على الكواكب والأجرام السماوية والاكتشافات الكونية من خلال تجربة بصرية غامرة.',
    },
    overview: {
      en: 'ORBIT is a visual journey through the solar system and beyond — explore planets, read about celestial bodies and follow cosmic discoveries, in Arabic or English.',
      ar: '«أوربت» رحلة بصرية عبر النظام الشمسي وما بعده: استكشف الكواكب، وتعرّف على الأجرام السماوية، وتابع الاكتشافات الكونية بالعربية أو الإنجليزية.',
    },
    purpose: {
      en: 'To make the universe feel close and approachable for anyone curious about space.',
      ar: 'تقريب الكون من كل شخص فضولي تجاه الفضاء، بأسلوب سهل وجذّاب.',
    },
    features: [
      { en: 'Interactive planetary exploration', ar: 'استكشاف تفاعلي للكواكب' },
      { en: 'Astronomical information on celestial bodies', ar: 'معلومات فلكية عن الأجرام السماوية' },
      { en: 'Cosmic discoveries', ar: 'الاكتشافات الكونية' },
      { en: 'Arabic and English, with full RTL support', ar: 'العربية والإنجليزية مع دعم كامل للاتجاه من اليمين إلى اليسار' },
    ],
    cover: {
      src: img('orbit-cover.webp'),
      small: img('orbit-cover-800.webp'),
      alt: { en: 'ORBIT cover artwork — a banded planet and its moon in deep space', ar: 'غلاف أوربت — كوكب وقمره في أعماق الفضاء' },
    },
    gallery: [],
    url: 'https://orbit-ebd.pages.dev/#home',
    status: 'live',
    theme: 'cosmos',
  },
];

export const getProject = (id) => projects.find((p) => p.id === id);

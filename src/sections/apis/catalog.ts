import type { Actor, ActorWithStats } from '../../data/types.ts'
import type { Language } from '../../i18n.ts'
import { compactNumber, relativeTime } from '../../lib/format.ts'
import type { CategoryFilter } from './shared.ts'

const categories: Record<Exclude<Language, 'en'>, Record<CategoryFilter, string>> = {
  fr: {
    All: 'Tous',
    'AI & RAG': 'IA et RAG',
    'Search & SEO': 'Recherche et SEO',
    'Intel & security': 'Veille et sécurité',
    'Real estate': 'Immobilier',
    Media: 'Médias',
  },
  ar: {
    All: 'الكل',
    'AI & RAG': 'الذكاء الاصطناعي وRAG',
    'Search & SEO': 'البحث وتحسين الظهور',
    'Intel & security': 'الرصد والأمن',
    'Real estate': 'العقارات',
    Media: 'الإعلام',
  },
}

export function categoryLabel(category: CategoryFilter, lang: Language) {
  return lang === 'en' ? category : categories[lang][category]
}

type ActorCopy = Pick<Actor, 'title' | 'tagline' | 'priceLabel'> & Partial<Pick<Actor, 'storeTitle' | 'tags'>>

// Match the curated catalog by stable slug. Keep identifiers and example inputs intact.
const fr: Record<string, ActorCopy> = {
  'ai-ready-webpage-extractor': {
    title: 'Sites web en Markdown',
    storeTitle: 'Conversion de sites en Markdown pour les LLM et le RAG',
    tagline: 'Convertit des pages, des blogs et des sites de documentation en Markdown et en extraits pour le RAG. Exécute le JavaScript et suit les liens ou le plan du site.',
    priceLabel: '5 $ / 1 000 pages',
  },
  'webpage-to-json-for-ai-agents': {
    title: 'Pages web en JSON pour agents IA',
    storeTitle: 'Pages web en JSON pour agents IA (MCP)',
    tagline: 'Décrivez les données voulues en anglais ou avec un schéma JSON. Chaque valeur du JSON obtenu a un type et un extrait de la page qui la justifie.',
    tags: ['Extraction par LLM', 'Schéma JSON', 'MCP'],
    priceLabel: '0,03 $ / page avec données',
  },
  'youtube-transcripts-for-ai': {
    title: 'Transcriptions YouTube pour l’IA',
    storeTitle: 'API de transcription YouTube en lot pour le RAG',
    tagline: 'Extrait en lot les transcriptions de vidéos, Shorts, chaînes, playlists ou résultats de recherche. Fournit du texte, du Markdown, des repères temporels et des extraits pour le RAG.',
    tags: ['Transcriptions', 'Traitement par lots', 'RAG'],
    priceLabel: '3 $ / 1 000 transcriptions',
  },
  'doc-to-markdown': {
    title: 'PDF et Word en Markdown',
    storeTitle: 'PDF et Word en Markdown avec numéros de page pour le RAG',
    tagline: 'À partir d’une URL, convertit un PDF ou un fichier .docx en Markdown et en extraits avec numéros de page pour le RAG. Sans OCR ni API payante.',
    priceLabel: '25 $ / 1 000 documents + pages',
  },
  'google-custom-search-api': {
    title: 'Alternative à Google Custom Search API',
    storeTitle: 'Alternative compatible avec Google Custom Search JSON API',
    tagline: 'Remplace l’API de recherche personnalisée de Google, dont l’arrêt est prévu le 1ᵉʳ janvier 2027. Les paramètres et le format de réponse restent identiques.',
    tags: ['SERP', 'Remplacement direct', 'JSON'],
    priceLabel: '5 $ / 1 000 recherches',
  },
  'google-trends-bulk-compare': {
    title: 'Comparaison en lot sur Google Trends',
    storeTitle: 'Comparaison de plus de 100 mots-clés sur Google Trends',
    tagline: 'Compare jusqu’à 500 mots-clés sur une même échelle, au-delà de la limite de cinq de Google Trends. Fait ressortir les tendances et les variations saisonnières.',
    tags: ['Tendances', 'Mots-clés', 'Traitement par lots'],
    priceLabel: '4 $ / 1 000 mots-clés',
  },
  'sitemap-intelligence-api': {
    title: 'API d’analyse de plans de site',
    tagline: 'Classe les URL d’un plan de site public par type de page, notamment tarifs, documentation, blog, mises à jour, produits, mentions légales et assistance.',
    tags: ['Plans de site', 'Classification'],
    priceLabel: 'Voir le tarif sur Apify',
  },
  'domain-exposure-intel': {
    title: 'Bilan d’exposition d’un domaine',
    tagline: 'Analyse passive de la sécurité et des technologies du domaine. Le rapport inclut une note d’exposition sur 100, les correctifs prioritaires et les correspondances CVE et KEV à vérifier, avec leurs sources.',
    tags: ['Sécurité', 'TLS', 'CVE'],
    priceLabel: '0,08 $ / rapport complet',
  },
  'company-why-now-signals': {
    title: 'Signaux de prospection commerciale',
    tagline: 'Repère et classe les raisons de contacter une entreprise maintenant. Chaque signal est daté et renvoie à une offre d’emploi, un dépôt SEC EDGAR ou un article de presse.',
    tags: ['Prospection', 'SEC EDGAR', 'Recrutement'],
    priceLabel: '0,10 $ / dossier',
  },
  'aqar-scraper': {
    title: 'Extraction des annonces Aqar.fm',
    storeTitle: 'Aqar.fm • Annonces et agents immobiliers en Arabie saoudite',
    tagline: 'Extrait les annonces et les données des agents en arabe et en anglais, avec prix au m², offres sous le prix du marché, coordonnées GPS, photos et licences.',
    tags: ['Arabie saoudite', 'EN/AR', 'Annonces'],
    priceLabel: '5 $ / 1 000 annonces',
  },
  'aqar-monitor': {
    title: 'Suivi des annonces Aqar.fm',
    storeTitle: 'Aqar.fm • Nouvelles annonces et baisses de prix en Arabie saoudite',
    tagline: 'Envoie des alertes programmées pour les nouvelles annonces et les baisses de prix sur Aqar.fm, avec des champs en anglais et en arabe et une comparaison par quartier.',
    tags: ['Suivi', 'Baisses de prix', 'EN/AR'],
    priceLabel: '10 $ / 1 000 changements + contrôles',
  },
  'bilibili-scraper': {
    title: 'Extraction de données Bilibili',
    storeTitle: 'Bilibili • Recherche, commentaires et tendances sans connexion',
    tagline: 'Accède aux résultats de recherche, aux statistiques des vidéos, aux commentaires, aux classements et aux profils sans se connecter. Un mode de suivi ne renvoie que les nouveautés.',
    tags: ['Vidéo', 'Commentaires', 'Tendances'],
    priceLabel: '10 $ / 1 000 vidéos',
  },
}

const ar: Record<string, ActorCopy> = {
  'ai-ready-webpage-extractor': {
    title: 'تحويل المواقع إلى Markdown',
    storeTitle: 'تحويل المواقع إلى Markdown للنماذج اللغوية وأنظمة RAG',
    tagline: 'تحوّل صفحات الويب والمدوّنات ومواقع التوثيق إلى نص Markdown ومقاطع جاهزة لأنظمة RAG. تشغّل JavaScript وتتتبّع الروابط أو خريطة الموقع.',
    priceLabel: '5 دولارات لكل 1000 صفحة',
  },
  'webpage-to-json-for-ai-agents': {
    title: 'تحويل صفحات الويب إلى JSON لوكلاء الذكاء الاصطناعي',
    storeTitle: 'تحويل صفحات الويب إلى JSON لوكلاء الذكاء الاصطناعي عبر MCP',
    tagline: 'صِف البيانات المطلوبة بالإنجليزية أو حدّدها بمخطط JSON. تحصل على بيانات بصيغة JSON مع نوع كل قيمة واقتباس من الصفحة يوضّح مصدرها.',
    tags: ['استخراج بالنماذج اللغوية', 'مخطط JSON', 'MCP'],
    priceLabel: '0.03 دولار لكل صفحة تحتوي على بيانات',
  },
  'youtube-transcripts-for-ai': {
    title: 'نصوص فيديوهات YouTube للذكاء الاصطناعي',
    storeTitle: 'واجهة لاستخراج نصوص YouTube دفعة واحدة لأنظمة RAG',
    tagline: 'تستخرج النصوص من الفيديوهات والمقاطع القصيرة والقنوات وقوائم التشغيل ونتائج البحث دفعة واحدة. توفّر نصًا عاديًا أو بصيغة Markdown مع توقيتات ومقاطع لأنظمة RAG.',
    tags: ['تفريغ نصي', 'معالجة مجمّعة', 'RAG'],
    priceLabel: '3 دولارات لكل 1000 نص',
  },
  'doc-to-markdown': {
    title: 'تحويل ملفات PDF وWord إلى Markdown',
    storeTitle: 'تحويل ملفات PDF وWord إلى Markdown مع أرقام الصفحات لأنظمة RAG',
    tagline: 'تحوّل ملفات PDF وDOCX من روابطها إلى نص Markdown ومقاطع تحمل أرقام الصفحات لأنظمة RAG، دون الحاجة إلى التعرّف الضوئي على الحروف أو واجهات مدفوعة.',
    priceLabel: '25 دولاراً لكل 1000 مستند مع رسوم للصفحات',
  },
  'google-custom-search-api': {
    title: 'بديل لواجهة البحث المخصّص من Google',
    storeTitle: 'بديل متوافق مع Google Custom Search JSON API',
    tagline: 'تحلّ محلّ واجهة البحث المخصّص من Google المقرّر إيقافها في 1 يناير 2027. تستخدم المَعلمات نفسها وتُرجع النتائج بالتنسيق نفسه.',
    tags: ['نتائج البحث', 'بديل مباشر', 'JSON'],
    priceLabel: '5 دولارات لكل 1000 عملية بحث',
  },
  'google-trends-bulk-compare': {
    title: 'مقارنة الكلمات المفتاحية على Google Trends',
    storeTitle: 'مقارنة أكثر من 100 كلمة مفتاحية على Google Trends',
    tagline: 'تقارن ما يصل إلى 500 كلمة مفتاحية على مقياس موحّد، متجاوزة حدّ الخمس كلمات في Google Trends، وتُظهر الاتجاهات والتغيّرات الموسمية.',
    tags: ['الاتجاهات', 'الكلمات المفتاحية', 'معالجة مجمّعة'],
    priceLabel: '4 دولارات لكل 1000 كلمة مفتاحية',
  },
  'sitemap-intelligence-api': {
    title: 'واجهة تحليل خرائط المواقع',
    tagline: 'تصنّف الروابط في خريطة الموقع العامة حسب نوع الصفحة، مثل الأسعار والتوثيق والمدوّنة وسجلّ التحديثات والمنتجات والشؤون القانونية والدعم.',
    tags: ['خرائط المواقع', 'تصنيف'],
    priceLabel: 'راجع الأسعار في متجر Apify',
  },
  'domain-exposure-intel': {
    title: 'تقييم تعرّض النطاق للمخاطر',
    tagline: 'تقرير عن أمن النطاق والتقنيات المستخدمة من مصادر متاحة، مع درجة تعرّض من 0 إلى 100 وإصلاحات مرتّبة حسب الأولوية وتطابقات محتملة مع سجلات CVE وKEV ومصادرها.',
    tags: ['الأمن', 'TLS', 'CVE'],
    priceLabel: '0.08 دولار للتقرير الكامل',
  },
  'company-why-now-signals': {
    title: 'مؤشرات توقيت التواصل مع الشركات',
    tagline: 'تجمع أسباب التواصل مع شركة ما الآن وترتّبها حسب الأولوية. ترفق بكل سبب تاريخه ومصدره من إعلانات التوظيف أو إفصاحات SEC EDGAR أو الأخبار.',
    tags: ['عملاء محتملون', 'SEC EDGAR', 'التوظيف'],
    priceLabel: '0.10 دولار لكل حزمة مؤشرات',
  },
  'aqar-scraper': {
    title: 'استخراج إعلانات عقار Aqar.fm',
    storeTitle: 'استخراج إعلانات العقارات وبيانات الوسطاء في السعودية من Aqar.fm',
    tagline: 'تجمع بيانات الإعلانات والوسطاء بالعربية والإنجليزية، بما فيها سعر المتر المربّع والعروض الأقل من سعر السوق والإحداثيات والصور والتراخيص.',
    tags: ['السعودية', 'العربية والإنجليزية', 'الإعلانات'],
    priceLabel: '5 دولارات لكل 1000 إعلان',
  },
  'aqar-monitor': {
    title: 'متابعة إعلانات عقار Aqar.fm',
    storeTitle: 'متابعة الإعلانات الجديدة وانخفاض الأسعار في السعودية على Aqar.fm',
    tagline: 'ترسل تنبيهات مجدولة عند ظهور إعلانات جديدة أو انخفاض الأسعار، مع حقول بالعربية والإنجليزية ومقارنة بين الأحياء.',
    tags: ['متابعة', 'انخفاض الأسعار', 'العربية والإنجليزية'],
    priceLabel: '10 دولارات لكل 1000 تغيير مع رسوم للفحص',
  },
  'bilibili-scraper': {
    title: 'استخراج بيانات Bilibili',
    storeTitle: 'البحث والتعليقات والمحتوى الرائج على Bilibili دون تسجيل الدخول',
    tagline: 'تجمع نتائج البحث وإحصاءات الفيديوهات والتعليقات وقوائم المحتوى الرائج وملفات صنّاع المحتوى دون تسجيل الدخول. يتيح وضع المتابعة عرض الجديد فقط.',
    tags: ['فيديو', 'التعليقات', 'المحتوى الرائج'],
    priceLabel: '10 دولارات لكل 1000 فيديو',
  },
}

export function localizeActor(actor: ActorWithStats, lang: Language): ActorWithStats {
  if (lang === 'en') return actor
  const catalog = lang === 'fr' ? fr : ar
  if (Object.hasOwn(catalog, actor.slug)) {
    const copy = catalog[actor.slug]
    return { ...actor, ...copy, storeTitle: copy.storeTitle ?? copy.title }
  }

  // New listings arrive from Apify before curated translations are available.
  return {
    ...actor,
    priceLabel: lang === 'fr' ? 'Voir sur Apify' : 'راجع متجر Apify',
    tagline: actor.tagline === 'Live on the Apify Store.'
      ? (lang === 'fr' ? 'Disponible sur Apify.' : 'متاحة في متجر Apify.')
      : actor.tagline,
  }
}

export function runsLabel(runs: number, lang: Language) {
  if (lang === 'fr') return `${runs.toLocaleString('fr')} ${runs > 1 ? 'exécutions' : 'exécution'}`
  if (lang === 'ar') return `عدد مرات التشغيل ${runs.toLocaleString('ar-DZ')}`
  return `${compactNumber(runs)} ${runs === 1 ? 'run' : 'runs'}`
}

export function lastRunLabel(iso: string | undefined, lang: Language, now = Date.now()): string {
  if (lang === 'en') return relativeTime(iso, now)
  if (!iso) return ''
  const minutes = Math.floor((now - Date.parse(iso)) / 60000)
  if (Number.isNaN(minutes)) return ''
  if (minutes < 1) return lang === 'fr' ? 'à l’instant' : 'الآن'
  const format = new Intl.RelativeTimeFormat(lang === 'fr' ? 'fr' : 'ar-DZ', { style: 'short' })
  if (minutes < 60) return format.format(-minutes, 'minute')
  if (minutes < 1440) return format.format(-Math.floor(minutes / 60), 'hour')
  return format.format(-Math.floor(minutes / 1440), 'day')
}

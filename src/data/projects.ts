import type { AppProject, RepoProject } from './types.ts'

const screenshot = (name: string, alt: string) => ({
  src: `/previews/trackr/${name}.webp`,
  thumbnail: `/previews/trackr/thumbs/${name}.webp`,
  alt,
})

export const trackrVersion = 'v2.0.0'

export function localizedTrackr(t: (en: string, fr: string, ar: string) => string): AppProject {
  return {
    slug: 'trackr',
    indexLabel: t('Android watchlist', 'Liste de visionnage sur Android', 'قائمة مشاهدة على أندرويد'),
    title: 'Trackr',
    tagline: t(
      'What did I watch? What should we watch next?',
      'Qu’est-ce que j’ai déjà vu ? Et ce soir, on regarde quoi ?',
      'ماذا شاهدت؟ وماذا سنشاهد معًا الليلة؟',
    ),
    description: t(
      'I built Trackr for Android to keep movies, TV shows and anime in one library. I can log an episode offline, then pick a film with friends from a shared list.',
      'J’ai créé Trackr pour Android afin de réunir films, séries et animés dans une seule bibliothèque. Je peux cocher un épisode hors ligne, puis choisir un film avec des amis dans une liste commune.',
      'طوّرت Trackr لأندرويد لأجمع الأفلام والمسلسلات والأنمي في مكتبة واحدة. أستطيع تسجيل حلقة بلا اتصال ثم اختيار فيلم مع أصدقائي من قائمة مشتركة.',
    ),
    highlights: [
      t('Movie Night voting and scheduling', 'Votes et programmation de soirées ciné', 'التصويت وتحديد موعد سهرة الأفلام'),
      t('Episode guides that hide spoilers', 'Guides des épisodes sans spoilers', 'أدلة حلقات تُخفي تفاصيل الأحداث'),
      t('Tonight’s Pick by mood and runtime', 'Suggestions selon l’humeur et le temps disponible', 'اقتراحات حسب المزاج والوقت المتاح'),
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Hilt', 'Room', 'WorkManager', 'Supabase', 'TMDB', 'AniList GraphQL'],
    repo: 'https://github.com/s3nafps/trackr',
    release: 'https://github.com/s3nafps/trackr/releases/latest',
    features: [
      {
        title: t('Discover', 'Découverte', 'استكشاف'),
        copy: t(
          'Reorder the home screen, browse seasonal anime or ask Tonight’s Pick for a film that fits your evening.',
          'Réorganisez l’accueil, parcourez les animés de saison ou demandez à Tonight’s Pick un film adapté à votre soirée.',
          'رتّب الشاشة الرئيسية وتصفّح أنمي الموسم أو اطلب من Tonight’s Pick فيلمًا يناسب سهرتك.',
        ),
      },
      {
        title: t('Episodes', 'Épisodes', 'الحلقات'),
        copy: t(
          'Swipe to mark a whole run of episodes as watched. Names and stills stay hidden until you watch or reveal them.',
          'Balayez pour marquer plusieurs épisodes comme vus. Les titres et images restent masqués jusqu’au visionnage ou à votre demande.',
          'اسحب لتسجيل كل الحلقات حتى الحلقة المختارة. تبقى الأسماء والصور مخفية حتى تشاهد الحلقة أو تكشفها بنفسك.',
        ),
      },
      {
        title: t('Friends', 'Amis', 'الأصدقاء'),
        copy: t(
          'Compare ratings on titles you’ve both seen, recommend a film or discuss a single episode with friends.',
          'Comparez vos notes sur les titres vus en commun, recommandez un film ou discutez d’un épisode entre amis.',
          'قارن تقييمات الأعمال التي شاهدتماها معًا أو اقترح فيلمًا أو ناقش حلقة بعينها مع أصدقائك.',
        ),
      },
      {
        title: t('Where to watch', 'Où regarder', 'أين تشاهد'),
        copy: t(
          'Check streaming options in your country and save a date on your phone before a film leaves a service.',
          'Consultez les plateformes disponibles dans votre pays et notez sur votre téléphone la date de retrait d’un film.',
          'اطّلع على منصات العرض في بلدك واحفظ على هاتفك موعد مغادرة الفيلم للمنصة.',
        ),
      },
      {
        title: t('Watch history', 'Historique', 'سجل المشاهدة'),
        copy: t(
          'Pin four favorites, browse the monthly calendar or share a year in review.',
          'Épinglez quatre favoris, parcourez le calendrier mensuel ou partagez votre bilan annuel.',
          'ثبّت أربعة أعمال مفضلة وتصفّح التقويم الشهري أو شارك حصيلة العام.',
        ),
      },
      {
        title: t('Your data', 'Vos données', 'بياناتك'),
        copy: t(
          'Import from AniList, MyAnimeList or Letterboxd. Export the library as JSON or CSV.',
          'Importez depuis AniList, MyAnimeList ou Letterboxd. Exportez la bibliothèque en JSON ou CSV.',
          'استورد من AniList أو MyAnimeList أو Letterboxd وصدّر المكتبة بصيغة JSON أو CSV.',
        ),
      },
    ],
    screenshots: [
      screenshot('cinema-home', t('Cinema · Arcane and episodes in progress', 'Cinema · Arcane et épisodes en cours', 'Cinema · آركين والحلقات قيد المشاهدة')),
      screenshot('cinema-library', t('Cinema · Library in poster view', 'Cinema · Bibliothèque en grille d’affiches', 'Cinema · المكتبة بعرض الملصقات')),
      screenshot('cinema-detail', t('Cinema · Dune Part Two rating and trailer', 'Cinema · Note et bande-annonce de Dune, deuxième partie', 'Cinema · تقييم فيلم ديون الجزء الثاني وإعلانه')),
      screenshot('signal-home', t('Signal · Chainsaw Man and what’s up next', 'Signal · Chainsaw Man et séries à suivre', 'Signal · تشينسو مان والمسلسلات التالية')),
      screenshot('signal-library', t('Signal · Episode progress on each ticket', 'Signal · Progression par épisode sur chaque billet', 'Signal · تقدّم المشاهدة على كل تذكرة')),
      screenshot('signal-discover', t('Signal · Discover by genre with Blade Runner 2049', 'Signal · Explorer par genre avec Blade Runner 2049', 'Signal · استكشاف حسب النوع مع بليد رانر 2049')),
      screenshot('cinema-friends', t('Friends’ recommendations, ratings and reactions', 'Recommandations, notes et réactions des amis', 'توصيات الأصدقاء وتقييماتهم وتفاعلاتهم')),
      screenshot('signal-shared', t('Friday Movie Night · Six films from three friends', 'Soirée ciné du vendredi · Six films proposés par trois amis', 'سهرة الجمعة · ستة أفلام من ثلاثة أصدقاء')),
      screenshot('cinema-review', t('Year in review · Favorites and monthly viewing', 'Bilan annuel · Favoris et visionnage par mois', 'حصاد العام · المفضلة والمشاهدة حسب الشهر')),
    ],
  }
}

export const trackr = localizedTrackr((en) => en)

export const repoProjects: RepoProject[] = [
  {
    slug: 'adhealthcheck',
    indexLabel: 'Active Directory audits',
    title: 'ADHealthCheck',
    tagline: 'A five-minute audit of an Active Directory domain.',
    description:
      'I built this PowerShell module for a weekly health check that used to take about three hours. It flags problems and records the findings in HTML and JSON.',
    highlights: ['27 rules across 10 areas', 'Scored HTML + JSON reports', 'Kerberos, delegation, LAPS & replication checks'],
    stack: ['PowerShell 5.1 & 7', 'Pester', 'PSScriptAnalyzer', 'GitHub Actions'],
    repo: 'https://github.com/s3nafps/ADHealthCheck-PowerShell',
    image: '/previews/projects/adhealthcheck-report.webp',
  },
  {
    slug: 'gcp-landing-zone',
    indexLabel: 'Private Kubernetes cluster',
    title: 'GCP Landing Zone',
    tagline: 'A private, hardened GKE platform with keyless CI.',
    description:
      'A Terraform landing zone for Google Cloud: custom VPC, private GKE, customer-managed keys and least-privilege IAM, deployed from GitHub Actions through Workload Identity Federation with no stored keys.',
    highlights: ['Private nodes, Workload Identity, Binary Authorization', 'CMEK with 90-day rotation', 'checkov: 0 failed'],
    stack: ['Terraform', 'Google Cloud', 'GKE', 'Cloud KMS', 'GitHub Actions', 'checkov'],
    repo: 'https://github.com/s3nafps/gcp-landing-zone',
  },
  {
    slug: 'vps-platform',
    indexLabel: 'Linux host automation',
    title: 'VPS Platform',
    tagline: 'One VPS, hardened and run entirely from code.',
    description:
      'One command takes a fresh Ubuntu server to a monitored, backed-up host serving HTTPS: hardening, Caddy, Prometheus, Grafana, Loki, alerting and nightly backups that are restore-tested every month.',
    highlights: ['10 services, only ports 80/443 published', '18 alert rules to Telegram or e-mail', 'Monthly automated restore test'],
    stack: ['Ansible', 'Docker Compose', 'Caddy', 'Prometheus', 'Grafana', 'Loki', 'restic'],
    repo: 'https://github.com/s3nafps/vps-platform',
  },
]

import type { Capability, Experience } from '../data/types.ts'

type Translations<T> = Record<string, { fr: T; ar: T }>

export const skillCopy: Translations<Pick<Capability, 'title' | 'description'>> = {
  'Windows infrastructure': {
    fr: {
      title: 'Infrastructure Windows',
      description: 'J’administre Windows Server, les services d’annuaire et les outils Microsoft associés.',
    },
    ar: {
      title: 'البنية التحتية لأنظمة Windows',
      description: 'أدير خوادم Windows Server وخدمات الدليل وأدوات Microsoft المرتبطة بها.',
    },
  },
  'Networking & security': {
    fr: {
      title: 'Réseaux et sécurité',
      description: 'Je gère le réseau, les pare-feu et les certificats qui assurent sa protection.',
    },
    ar: {
      title: 'الشبكات والأمن',
      description: 'أدير الشبكة وجدران الحماية والشهادات الرقمية التي تحميها.',
    },
  },
  'Cloud & virtualization': {
    fr: {
      title: 'Cloud et virtualisation',
      description: 'J’utilise vSphere et Hyper-V en production et je continue à me former sur Google Cloud.',
    },
    ar: {
      title: 'الحوسبة السحابية والمحاكاة الافتراضية',
      description: 'أستخدم vSphere وHyper-V في بيئات الإنتاج وأواصل تطوير مهاراتي في Google Cloud.',
    },
  },
  Automation: {
    fr: {
      title: 'Automatisation',
      description: 'Je transforme les tâches hebdomadaires en scripts, modules et rapports que mes collègues peuvent exécuter.',
    },
    ar: {
      title: 'الأتمتة',
      description: 'أحوّل المهام الأسبوعية إلى برامج نصية ووحدات برمجية وتقارير يمكن لزملائي تشغيلها.',
    },
  },
  'Data APIs': {
    fr: {
      title: 'API de données',
      description: 'Je crée des API à partir de pages web publiques et je fixe un tarif pour chacune.',
    },
    ar: {
      title: 'واجهات برمجة تطبيقات للبيانات',
      description: 'أتيح بيانات صفحات الويب العامة عبر واجهات برمجية، وأحدّد تعرفة لكل واجهة.',
    },
  },
  Apps: {
    fr: {
      title: 'Applications',
      description: 'J’ai développé Trackr du premier écran à la version signée.',
    },
    ar: {
      title: 'التطبيقات',
      description: 'طوّرت تطبيق Trackr من تصميم الشاشة الأولى إلى توقيع نسخة الإصدار.',
    },
  },
}

export const roleCopy: Translations<Omit<Experience, 'company' | 'location'>> = {
  AGCE: {
    fr: {
      dates: 'Févr. 2025 — aujourd’hui',
      role: 'Support informatique — Infrastructure et automatisation',
      summary: 'J’administre une infrastructure Windows isolée des réseaux externes. J’ai développé au moins trois outils PowerShell et créé des tableaux de bord pour la direction et les équipes de cybersécurité et d’audit.',
      highlights: [
        'Contrôles hebdomadaires ramenés d’environ 3 heures à 5 minutes',
        'Tableau de bord de diagnostic PowerShell déployé dans un conteneur',
        'Modules PowerShell réutilisables pour l’administration de FortiWeb',
      ],
    },
    ar: {
      dates: 'فبراير 2025 — حتى الآن',
      role: 'الدعم التقني — البنية التحتية والأتمتة',
      summary: 'أدير بنية تحتية لأنظمة Windows معزولة ماديًا عن الشبكات الخارجية. طوّرت ثلاث أدوات على الأقل باستخدام PowerShell وأنشأت لوحات معلومات للإدارة وفريقَي الأمن السيبراني والتدقيق.',
      highlights: [
        'تقليص مدة الفحوصات الأسبوعية من نحو 3 ساعات إلى 5 دقائق تقريبًا',
        'تشغيل لوحة تشخيص مبنية بلغة PowerShell داخل حاوية',
        'تطوير وحدات PowerShell قابلة لإعادة الاستخدام لإدارة FortiWeb',
      ],
    },
  },
  'Agrofilm Packaging Algeria': {
    fr: {
      dates: 'Févr. 2024 — août 2024',
      role: 'Administrateur systèmes — Mission contractuelle',
      summary: 'J’ai participé à la reconstruction et à la stabilisation des systèmes et réseaux de plusieurs sites tout en maintenant une disponibilité d’environ 95 %.',
      highlights: [
        'Administration de Windows Server, AD, GPO, DNS et DHCP',
        'Standardisation de la préparation des postes de travail',
        'Interlocuteur principal pour les incidents remontés au support de niveau 2',
      ],
    },
    ar: {
      dates: 'فبراير 2024 — أغسطس 2024',
      role: 'مسؤول أنظمة — بعقد',
      summary: 'ساهمت في إعادة بناء البنية التحتية للأنظمة والشبكات وتحسين استقرارها في عدة مواقع، مع الحفاظ على نسبة توافر تقارب 95٪.',
      highlights: [
        'إدارة Windows Server وAD وGPO وDNS وDHCP',
        'توحيد إجراءات تجهيز محطات العمل',
        'تولّي المسؤولية الأساسية عن الحوادث المحالة إلى المستوى الثاني من الدعم',
      ],
    },
  },
  'Samsung Algeria': {
    fr: {
      dates: 'Déc. 2022 — déc. 2023',
      role: 'Spécialiste du support systèmes',
      summary: 'J’ai administré plus de 20 machines virtuelles et assuré la maintenance des services Active Directory, Exchange, Cisco et FortiGate pour plus de 500 utilisateurs.',
      highlights: [
        'Disponibilité mesurée du réseau de 99,9 %',
        'Gestion des équipements Fortinet et des accès VPN',
        'Automatisation de la maintenance avec PowerShell et les stratégies de groupe (GPO)',
      ],
    },
    ar: {
      dates: 'ديسمبر 2022 — ديسمبر 2023',
      role: 'أخصائي دعم الأنظمة',
      summary: 'أدرت أكثر من 20 جهازًا افتراضيًا وتولّيت صيانة خدمات Active Directory وExchange وCisco وFortiGate لأكثر من 500 مستخدم.',
      highlights: [
        'تسجيل نسبة توافر للشبكة بلغت 99.9٪',
        'إدارة أجهزة Fortinet والوصول عبر الشبكات الخاصة الافتراضية (VPN)',
        'أتمتة الصيانة باستخدام PowerShell وسياسات المجموعة (GPO)',
      ],
    },
  },
  'IRIS Electronics': {
    fr: {
      dates: 'Mai 2022 — nov. 2022',
      role: 'Supervision des infrastructures 24 h/24 et 7 j/7',
      summary: 'Au sein d’une équipe en rotation, j’ai surveillé l’infrastructure informatique de production et résolu les incidents liés aux utilisateurs, aux systèmes et au réseau.',
      highlights: [
        'Analyse et hiérarchisation des alertes systèmes et réseau',
        'Coordination des remontées d’incidents et du rétablissement des services',
      ],
    },
    ar: {
      dates: 'مايو 2022 — نوفمبر 2022',
      role: 'مراقبة البنية التحتية على مدار الساعة طوال الأسبوع',
      summary: 'راقبت البنية التحتية المعلوماتية في بيئة تصنيع تعمل بنظام المناوبات، وعالجت مشكلات المستخدمين والأنظمة والشبكات.',
      highlights: [
        'فرز تنبيهات الأنظمة والشبكات وتحديد أولوياتها',
        'تنسيق تصعيد الحوادث واستعادة الخدمات',
      ],
    },
  },
  'Brandt Algeria': {
    fr: {
      dates: 'Avr. 2021 — avr. 2022',
      role: 'Spécialiste de l’exploitation informatique',
      summary: 'J’ai résolu plus de 150 tickets GLPI par mois pour un parc de plus de 4 000 utilisateurs et participé à la migration de GLPI vers ServiceNow.',
      highlights: [
        'Gestion des actifs et des incidents dans GLPI selon les pratiques ITIL',
        'Administration de Teams et d’Exchange',
      ],
    },
    ar: {
      dates: 'أبريل 2021 — أبريل 2022',
      role: 'أخصائي عمليات تقنية المعلومات',
      summary: 'عالجت أكثر من 150 تذكرة دعم شهريًا عبر GLPI لخدمة أكثر من 4,000 مستخدم، وساهمت في الانتقال من GLPI إلى ServiceNow.',
      highlights: [
        'تنظيم إجراءات إدارة الأصول والحوادث في GLPI وفق ممارسات ITIL',
        'إدارة خدمات Teams وExchange',
      ],
    },
  },
}

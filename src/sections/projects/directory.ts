import { localizedTrackr, repoProjects } from '../../data/projects.ts'
import { useLang } from '../../i18n.ts'

const illustrations: Record<string, string> = {
  adhealthcheck: 'monitor',
  'gcp-landing-zone': 'cloud',
  'vps-platform': 'server',
  trackr: 'cinema',
  apis: 'factory',
}

export function artwork(slug: string) {
  return '/desk/' + illustrations[slug] + '.webp'
}

export function useDirectory() {
  const { t } = useLang()
  const repos = repoProjects.map(project => {
    if (project.slug === 'adhealthcheck') return {
      ...project,
      indexLabel: t(project.indexLabel, 'Audits Active Directory', 'تدقيق Active Directory'),
      tagline: t('Three hours of weekly checks in five minutes.', 'De trois heures à cinq minutes par semaine.', 'من ثلاث ساعات إلى خمس دقائق أسبوعيًا.'),
      description: t(
        'I used to check each part of Active Directory by hand. Now one PowerShell command tests the domain and lists findings in order of severity. The team can read the HTML report or process the JSON output.',
        'Je vérifiais à la main chaque composant d’Active Directory. Une commande PowerShell teste désormais le domaine et classe les résultats par gravité. L’équipe peut lire le rapport HTML ou exploiter les données JSON.',
        'كنت أفحص مكوّنات Active Directory يدويًا. اليوم يفحص أمر PowerShell واحد النطاق ويرتّب النتائج حسب الخطورة. يمكن للفريق قراءة تقرير HTML أو معالجة بيانات JSON.',
      ),
      highlights: [
        t('27 rules across 10 areas', '27 règles couvrant 10 domaines', '٢٧ قاعدة في ١٠ مجالات'),
        t('Checks include Kerberos, delegation, LAPS and replication', 'Contrôles de Kerberos, de la délégation, de LAPS et de la réplication', 'تشمل الفحوصات Kerberos والتفويض وLAPS والنسخ المتماثل'),
      ],
    }
    if (project.slug === 'gcp-landing-zone') return {
      ...project,
      indexLabel: t(project.indexLabel, 'Cluster Kubernetes privé', 'عنقود Kubernetes خاص'),
      tagline: t('Deploy to private GKE without storing a cloud key.', 'Déployer sur GKE privé sans stocker de clé cloud.', 'النشر على عنقود GKE خاص دون تخزين مفاتيح سحابية.'),
      description: t(
        'I wanted GitHub Actions to deploy infrastructure without a long-lived credential. Terraform creates a private cluster in its own VPC. Workload Identity Federation gives the plan and deploy jobs separate, short-lived permissions.',
        'Je voulais déployer depuis GitHub Actions sans identifiants permanents. Terraform crée un cluster privé dans son propre VPC. Workload Identity Federation accorde des droits temporaires distincts aux étapes de planification et de déploiement.',
        'أردت النشر عبر GitHub Actions دون بيانات اعتماد دائمة. ينشئ Terraform عنقودًا خاصًا في شبكة VPC مستقلة. تمنح خدمة Workload Identity Federation صلاحيات مؤقتة منفصلة للتخطيط والنشر.',
      ),
      highlights: [
        t('Cloud KMS rotates encryption keys every 90 days', 'Cloud KMS renouvelle les clés de chiffrement tous les 90 jours', 'يُجدّد Cloud KMS مفاتيح التشفير كل ٩٠ يومًا'),
        t('Zero failed checks in the Checkov scan', 'Aucun échec lors de l’analyse Checkov', 'اجتازت البنية جميع فحوصات Checkov'),
      ],
    }
    return {
      ...project,
      indexLabel: t(project.indexLabel, 'Automatisation sous Linux', 'أتمتة خوادم لينكس'),
      tagline: t('Can I rebuild the server and recover its data?', 'Puis-je recréer le serveur et restaurer ses données ?', 'هل يمكنني إعادة بناء الخادم واسترجاع بياناته؟'),
      description: t(
        'A backup file alone couldn’t answer that. I use Ansible and Docker Compose to configure a fresh Ubuntu host in one command. Restic backs it up nightly and a scheduled restore test checks recovery every month.',
        'Un fichier de sauvegarde ne suffisait pas. Avec Ansible et Docker Compose, je configure un nouveau serveur Ubuntu en une commande. Restic le sauvegarde chaque nuit et un test vérifie la restauration chaque mois.',
        'لم يكن ملف النسخ الاحتياطي كافيًا للإجابة. أستخدم Ansible وDocker Compose لإعداد خادم Ubuntu بأمر واحد. ينسخ Restic البيانات كل ليلة ويختبر النظام استرجاعها شهريًا.',
      ),
      highlights: [
        t('10 services behind Caddy, with only ports 80 and 443 published', '10 services, seuls les ports 80 et 443 de Caddy sont exposés', '١٠ خدمات، ولا يُنشر إلا المنفذان 80 و443 عبر Caddy'),
        t('18 alert rules with delivery by Telegram or email', '18 règles d’alerte par Telegram ou e-mail', '١٨ قاعدة تنبيه عبر تيليغرام أو البريد الإلكتروني'),
      ],
    }
  })
  const entries = [...repos, localizedTrackr(t), {
    slug: 'apis', title: t('Data APIs', 'API de données', 'واجهات البيانات'),
    indexLabel: t('Apify Store catalog', 'Catalogue Apify Store', 'كتالوج Apify Store'),
    stack: ['Apify', 'MCP', 'REST'],
  }].map(project => ({
    ...project, href: project.slug === 'apis' ? '#apis' : '#project-' + project.slug,
  }))
  return { repos, entries }
}

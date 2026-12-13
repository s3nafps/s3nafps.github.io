import type { useLang } from '../i18n.ts'

export function panelNames(t: ReturnType<typeof useLang>['t']) {
  return {
    search: t('Quick search', 'Recherche rapide', 'بحث سريع'),
    monitors: t('Project explorer', 'Explorer les projets', 'تصفّح المشاريع'),
    phone: t('Try Trackr', 'Essayer Trackr', 'جرّب Trackr'),
    server: t('Infrastructure', 'Infrastructure', 'البنية التحتية'),
    books: t('Education & certifications', 'Formation et certifications', 'التكوين والشهادات'),
    window: t('View of Algiers', 'Vue sur Alger', 'إطلالة على الجزائر العاصمة'),
    tea: t('Tea break', 'Pause thé', 'استراحة شاي'),
    portrait: t('About Mohamed', 'À propos de Mohamed', 'نبذة عن محمد'),
  }
}
export type Panel = keyof ReturnType<typeof panelNames>
export type OpenPanel = (panel: Panel) => void

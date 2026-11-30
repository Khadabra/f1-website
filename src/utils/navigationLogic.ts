import {
  PRIMARY_NAVIGATION,
  CONCEPT_PARTNERS,
  GARAGE_HOTSPOTS,
  NEWS_ARTICLES,
  PageRouteId,
} from '../data/brandConcept';

export function resolveInitialIntroState(searchParamsString: string, prefersReducedMotion: boolean): {
  showIntro: boolean;
  skipReason: 'autostart' | 'reduced-motion' | null;
} {
  const params = new URLSearchParams(searchParamsString);
  if (params.get('autostart') === '1') {
    return { showIntro: false, skipReason: 'autostart' };
  }
  if (prefersReducedMotion) {
    return { showIntro: false, skipReason: 'reduced-motion' };
  }
  return { showIntro: true, skipReason: null };
}

export function getDestinationById(id: PageRouteId) {
  return PRIMARY_NAVIGATION.find((item) => item.id === id) ?? PRIMARY_NAVIGATION[0];
}

export function getNextAndPrevDestinations(currentId: PageRouteId) {
  const index = PRIMARY_NAVIGATION.findIndex((item) => item.id === currentId);
  const safeIndex = index === -1 ? 0 : index;
  const prevIndex = (safeIndex - 1 + PRIMARY_NAVIGATION.length) % PRIMARY_NAVIGATION.length;
  const nextIndex = (safeIndex + 1) % PRIMARY_NAVIGATION.length;
  return {
    current: PRIMARY_NAVIGATION[safeIndex],
    prev: PRIMARY_NAVIGATION[prevIndex],
    next: PRIMARY_NAVIGATION[nextIndex],
  };
}

export function filterNewsArticles(category: string) {
  if (!category || category === 'ALL') {
    return NEWS_ARTICLES;
  }
  return NEWS_ARTICLES.filter((article) => article.category === category);
}

export function formatRacingNumber(rawInput: string | number): string {
  const parsed = typeof rawInput === 'number' ? rawInput : parseInt(String(rawInput).replace(/\D/g, ''), 10);
  if (Number.isNaN(parsed) || parsed < 1) return '24';
  if (parsed > 99) return '99';
  return String(parsed).padStart(2, '0');
}

export function validateConceptIntegrity(): {
  navCount: number;
  partnerCount: number;
  hotspotCount: number;
  hasAllRequiredPartners: boolean;
} {
  const requiredNames = [
    'N-Line',
    'S-Oil Company',
    'Samsung Group',
    'Shinsegae International',
    'SK Hynix',
    'KB Financial Group',
  ];
  const partnerNames = CONCEPT_PARTNERS.map((p) => p.name);
  const hasAllRequiredPartners = requiredNames.every((req) => partnerNames.includes(req));

  return {
    navCount: PRIMARY_NAVIGATION.length,
    partnerCount: CONCEPT_PARTNERS.length,
    hotspotCount: GARAGE_HOTSPOTS.length,
    hasAllRequiredPartners,
  };
}

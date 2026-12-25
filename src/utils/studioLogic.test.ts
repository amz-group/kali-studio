import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoInquiryUrl,
  buildWhatsAppInquiryUrl,
  filterAwards,
  filterProjects,
  filterSystems,
  generateInquiryReference,
  getPageFromPath,
  getPageTransitionDirection,
  getPathFromPage,
  getVisualSlideDirection,
  hasValidationErrors,
  interpolateStat,
  parseAnimatedStat,
  toggleFavoriteId,
  validateContactForm,
} from './studioLogic';
import { SOCIAL_MEDIA_APPS } from '../data/studioData';
import {
  getLocalizedAwards,
  getLocalizedProjects,
  getLocalizedServices,
  getLocalizedSystems,
} from '../data/localizedContent';
import { TRANSLATIONS } from '../data/translations';
import type { AwardItem, ProjectItem, SystemItem } from '../types/studio';

const SAMPLE_PROJECTS: ProjectItem[] = [
  {
    id: 'p1',
    title: 'Orion Financial ERP',
    category: 'enterprise',
    categoryLabel: 'Enterprise Systems',
    year: '2026',
    client: 'Orion Group',
    summary: 'Multi-entity accounting and cash-flow platform.',
    challenge: 'Fragmented ledgers.',
    solution: 'Unified real-time ledger.',
    impactLabel: 'Quarter close speed',
    impactValue: '+42% faster',
    stack: ['TypeScript', 'PostgreSQL', 'Node.js'],
    accentGradient: 'from-[#6B3A18] to-[#C67D3B]',
    featured: true,
  },
  {
    id: 'p2',
    title: 'Armony Mobile Banking',
    category: 'mobile',
    categoryLabel: 'Mobile & FinTech',
    year: '2025',
    client: 'Armony Bank',
    summary: 'Consumer wallet and instant settlements.',
    challenge: 'High latency.',
    solution: 'Native mobile engine.',
    impactLabel: 'Active users',
    impactValue: '180K+',
    stack: ['Flutter', 'Rust', 'Kubernetes'],
    accentGradient: 'from-[#4A2511] to-[#A65F2A]',
    featured: true,
  },
];

const SAMPLE_SYSTEMS: SystemItem[] = [
  {
    id: 's1',
    code: 'SYS-01',
    name: 'Kali Core ERP',
    category: 'enterprise',
    categoryLabel: 'Enterprise',
    tagline: 'Unified ERP backbone',
    description: 'Finance and inventory.',
    deploymentTime: '4–6 weeks',
    uptimeSla: '99.98%',
    modules: ['General Ledger', 'HR'],
    architectureNote: 'Multi-tenant PostgreSQL',
    accentGradient: 'from-[#5A2D12] to-[#B86E2E]',
  },
  {
    id: 's2',
    code: 'SYS-02',
    name: 'Kali Cloud Gateway',
    category: 'cloud',
    categoryLabel: 'Cloud & AI',
    tagline: 'Zero-trust edge gateway',
    description: 'API telemetry and SSO.',
    deploymentTime: '2 weeks',
    uptimeSla: '99.99%',
    modules: ['OAuth2', 'Rate Limiter'],
    architectureNote: 'Rust edge proxy',
    accentGradient: 'from-[#42200D] to-[#9A5826]',
  },
];

const SAMPLE_AWARDS: AwardItem[] = [
  {
    id: 'a1',
    year: '2026',
    title: 'Best Enterprise Platform',
    organization: 'MENA Digital Awards',
    project: 'Orion Financial ERP',
    category: 'Enterprise Software',
    location: 'Dubai',
  },
  {
    id: 'a2',
    year: '2025',
    title: 'Studio of the Year',
    organization: 'Kurdistan Tech Summit',
    project: 'Kali Studio',
    category: 'Technology Studio',
    location: 'Erbil',
  },
];

test('filterProjects filters by category and search query', () => {
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'all', '').length, 2);
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'mobile', '').length, 1);
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'all', 'postgresql')[0].id, 'p1');
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'enterprise', 'flutter').length, 0);
});

test('filterSystems filters by system category', () => {
  assert.equal(filterSystems(SAMPLE_SYSTEMS, 'all').length, 2);
  assert.equal(filterSystems(SAMPLE_SYSTEMS, 'cloud').length, 1);
  assert.equal(filterSystems(SAMPLE_SYSTEMS, 'cloud')[0].id, 's2');
});

test('filterAwards filters by award year', () => {
  assert.equal(filterAwards(SAMPLE_AWARDS, 'all').length, 2);
  assert.equal(filterAwards(SAMPLE_AWARDS, '2026').length, 1);
  assert.equal(filterAwards(SAMPLE_AWARDS, '2024').length, 0);
});

test('toggleFavoriteId adds and removes IDs cleanly', () => {
  const added = toggleFavoriteId([], 'p1');
  assert.deepEqual(added, ['p1']);
  const removed = toggleFavoriteId(added, 'p1');
  assert.deepEqual(removed, []);
});

test('validateContactForm rejects empty or invalid inputs and accepts valid data', () => {
  const emptyErrors = validateContactForm({
    name: '',
    email: 'invalid-email',
    company: '',
    topic: '',
    budget: '',
    message: 'short',
  });
  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.topic);
  assert.ok(emptyErrors.message);

  const kuErrors = validateContactForm(
    { name: '', email: 'bad', company: '', topic: '', budget: '', message: '' },
    TRANSLATIONS.ku.contact.validation
  );
  assert.equal(kuErrors.name, TRANSLATIONS.ku.contact.validation.name);
  assert.equal(kuErrors.email, TRANSLATIONS.ku.contact.validation.email);

  const validErrors = validateContactForm({
    name: 'Barzan Ali',
    email: 'barzan@company.com',
    company: 'Zinar Tech',
    topic: 'Enterprise Systems & ERP',
    budget: '$15k – $35k',
    message: 'We need a custom multi-branch ERP platform with cloud sync.',
  });
  assert.equal(hasValidationErrors(validErrors), false);
});

test('generateInquiryReference produces formatted KS reference code', () => {
  const ref = generateInquiryReference(123456);
  assert.match(ref, /^KS-\d{6}$/);
});

test('parseAnimatedStat and interpolateStat handle integers, plus signs, and decimals safely', () => {
  const plusStat = parseAnimatedStat('48+');
  assert.equal(plusStat.target, 48);
  assert.equal(plusStat.suffix, '+');
  assert.equal(interpolateStat(plusStat, 0), '0+');
  assert.equal(interpolateStat(plusStat, -0.5), '0+');
  assert.equal(interpolateStat(plusStat, 1), '48+');

  const pctStat = parseAnimatedStat('99.9%');
  assert.equal(pctStat.target, 99.9);
  assert.equal(pctStat.decimals, 1);
  assert.equal(pctStat.suffix, '%');
  assert.equal(interpolateStat(pctStat, 0), '0.0%');
  assert.equal(interpolateStat(pctStat, 1), '99.9%');
});

test('getPageTransitionDirection and getVisualSlideDirection handle LTR and RTL navigation', () => {
  assert.equal(getPageTransitionDirection('home', 'about'), 'forward');
  assert.equal(getPageTransitionDirection('projects', 'contact'), 'forward');
  assert.equal(getPageTransitionDirection('contact', 'about'), 'backward');
  assert.equal(getPageTransitionDirection('services', 'home'), 'backward');
  assert.equal(getVisualSlideDirection('forward', false), 'forward');
  assert.equal(getVisualSlideDirection('forward', true), 'backward');
  assert.equal(getVisualSlideDirection('backward', true), 'forward');
});

test('localized content returns complete translated entries for KU and AR', () => {
  const kuProjects = getLocalizedProjects('ku');
  const arProjects = getLocalizedProjects('ar');
  assert.equal(kuProjects.length, 7);
  assert.equal(arProjects.length, 7);
  assert.notEqual(kuProjects[0].summary, getLocalizedProjects('en')[0].summary);
  assert.notEqual(arProjects[0].summary, getLocalizedProjects('en')[0].summary);

  const enSystems = getLocalizedSystems('en');
  const kuSystems = getLocalizedSystems('ku');
  const arSystems = getLocalizedSystems('ar');
  assert.ok(kuSystems.length >= 4);
  assert.equal(kuSystems[0].id, 'supermarket-mba-pos');
  assert.equal(kuSystems[1].id, 'restaurants-mba-pos');
  assert.equal(kuSystems[2].id, 'pharmacy-lab-mba');
  assert.equal(kuSystems[3].id, 'fashion-mba-pos');
  assert.equal(kuSystems[0].screenshots?.length, 8);
  assert.equal(kuSystems[1].screenshots?.length, 8);
  assert.equal(kuSystems[2].screenshots?.length, 7);
  assert.equal(kuSystems[3].screenshots?.length, 8);
  assert.equal(filterSystems(enSystems, 'commerce').length, 2);
  assert.equal(filterSystems(enSystems, 'hospitality')[0]?.id, 'restaurants-mba-pos');
  assert.equal(filterSystems(enSystems, 'sector')[0]?.id, 'pharmacy-lab-mba');
  assert.notEqual(kuSystems[0].description, enSystems[0].description);
  assert.notEqual(arSystems[0].description, enSystems[0].description);
  assert.notEqual(kuSystems[1].description, enSystems[1].description);
  assert.notEqual(arSystems[1].description, enSystems[1].description);
  assert.notEqual(kuSystems[2].description, enSystems[2].description);
  assert.notEqual(arSystems[2].description, enSystems[2].description);
  assert.notEqual(kuSystems[3].description, enSystems[3].description);
  assert.notEqual(arSystems[3].description, enSystems[3].description);
  assert.notEqual(
    kuSystems[3].screenshots?.[0].title,
    enSystems[3].screenshots?.[0].title
  );
  assert.notEqual(
    arSystems[3].screenshots?.[0].title,
    enSystems[3].screenshots?.[0].title
  );
  assert.equal(getLocalizedServices('ar').length, 6);
  assert.equal(getLocalizedAwards('ku').length, 6);
});

test('getPageFromPath and getPathFromPage map SPA routes cleanly for Vercel rewrites', () => {
  assert.equal(getPageFromPath('/'), 'home');
  assert.equal(getPageFromPath('/home'), 'home');
  assert.equal(getPageFromPath('/about'), 'about');
  assert.equal(getPageFromPath('/projects/'), 'projects');
  assert.equal(getPageFromPath('/CONTACT'), 'contact');
  assert.equal(getPageFromPath('/awards'), 'home');
  assert.equal(getPageFromPath('/unknown-route'), 'home');

  assert.equal(getPathFromPage('home'), '/');
  assert.equal(getPathFromPage('about'), '/about');
  assert.equal(getPathFromPage('projects'), '/projects');
  assert.equal(getPathFromPage('contact'), '/contact');
});

test('buildWhatsAppInquiryUrl and buildMailtoInquiryUrl encode topics cleanly and exclude Facebook from social cards', () => {
  assert.equal(buildWhatsAppInquiryUrl('+964 751 532 9774'), 'https://wa.me/9647515329774');
  const waWithTopic = buildWhatsAppInquiryUrl('9647515329774', 'System Demo: Kali Core ERP');
  assert.ok(waWithTopic.startsWith('https://wa.me/9647515329774?text='));
  assert.ok(decodeURIComponent(waWithTopic).includes('System Demo: Kali Core ERP'));

  assert.equal(buildMailtoInquiryUrl('hello@kalistudio.tech'), 'mailto:hello@kalistudio.tech');
  const mailWithTopic = buildMailtoInquiryUrl('hello@kalistudio.tech', 'Custom Software');
  assert.ok(mailWithTopic.startsWith('mailto:hello@kalistudio.tech?subject='));
  assert.ok(decodeURIComponent(mailWithTopic).includes('Custom Software'));

  assert.equal(SOCIAL_MEDIA_APPS.length, 5);
  const waApp = SOCIAL_MEDIA_APPS.find((item) => item.id === 'whatsapp');
  assert.equal(waApp?.handle, '0751 532 9774');
  assert.equal(waApp?.href, 'https://wa.me/9647515329774');
  assert.equal(
    SOCIAL_MEDIA_APPS.some(
      (item) => (item.id as string) === 'facebook' || (item.id as string) === 'telegram'
    ),
    false
  );
});





import { navItems, projects, services, type Locale, type Localized } from './content'

const brand: Localized = { ar: 'عدن ويب ديزاين', en: 'Aden Web Design' }
const descriptions: Record<string, Localized> = {
  '': {
    ar: 'عدن ويب ديزاين استوديو رقمي في عدن، اليمن. نصمّم المواقع والمتاجر الإلكترونية والهويات ونطوّر حلول التسويق الرقمي.',
    en: 'Aden Web Design is a digital studio in Aden, Yemen, for website design, online stores, brand identities, and digital marketing.',
  },
  about: {
    ar: 'تعرّف على عدن ويب ديزاين وفريقها ورؤيتها للتصميم والتطوير والتسويق الرقمي من عدن، اليمن.',
    en: 'Meet Aden Web Design, a studio bringing design, development, and digital marketing together from Aden, Yemen.',
  },
  services: {
    ar: 'تصفّح خدمات التصميم والتطوير والتجارة الإلكترونية والتسويق والهوية البصرية من عدن ويب ديزاين.',
    en: 'Explore web development, e-commerce, digital marketing, branding, and technical services from Aden Web Design.',
  },
  work: {
    ar: 'تصفّح المشاريع المنشورة في معرض أعمال عدن ويب ديزاين حسب مجال العمل.',
    en: 'Explore published projects from Aden Web Design and filter the portfolio by discipline.',
  },
  process: {
    ar: 'تعرّف على مراحل العمل في عدن ويب ديزاين، من الاكتشاف والاستراتيجية إلى الإطلاق والمتابعة.',
    en: 'See how Aden Web Design takes a project from discovery and strategy through launch and follow-up.',
  },
  contact: {
    ar: 'تواصل مع عدن ويب ديزاين في عدن، اليمن، عبر البريد أو الهاتف أو واتساب.',
    en: 'Contact Aden Web Design in Aden, Yemen, by email, phone, or WhatsApp.',
  },
  quote: {
    ar: 'جهّز طلب عرض سعر لمشروع تصميم أو تطوير أو تسويق مع عدن ويب ديزاين.',
    en: 'Prepare a quote request for your design, development, or marketing project with Aden Web Design.',
  },
}

function normalizePath(path: string) {
  return path.replace(/\/+$/, '') || '/'
}

export function localeForPath(path: string): Locale {
  return /^\/en(?:\/|$)/.test(path) ? 'en' : 'ar'
}

export function pathInLocale(path: string, locale: Locale) {
  const slug = normalizePath(path).replace(/^\/(ar|en)(?=\/|$)/, '')
  return slug === '/' ? `/${locale}` : `/${locale}${slug}`
}

export function getRoutePaths() {
  const pages = [
    '',
    ...navItems.map((item) => item.slug),
    'quote',
    ...services.map((service) => `services/${service.slug}`),
    ...projects.map((project) => `work/${project.slug}`),
  ]
  return (['ar', 'en'] as const).flatMap((locale) => pages.map((page) => page ? `/${locale}/${page}` : `/${locale}`))
}

export function getRouteMeta(path: string) {
  const locale = localeForPath(path)
  const known = normalizePath(path) === '/' || /^\/(ar|en)(?:\/|$)/.test(path)
  const page = normalizePath(path).replace(/^\/(ar|en)(?=\/|$)/, '').replace(/^\//, '')
  const [section, slug] = page.split('/')
  const detail = section === 'services'
    ? services.find((item) => item.slug === slug)
    : section === 'work'
      ? projects.find((item) => item.slug === slug)
      : undefined
  const detailValid = !!detail && page === `${section}/${slug}`
  const label = detailValid
    ? detail.title[locale]
    : page === 'quote'
      ? locale === 'ar' ? 'طلب عرض سعر' : 'Request a quote'
      : navItems.find((item) => item.slug === page)?.label[locale]
  const description = detailValid ? detail.summary[locale] : Object.hasOwn(descriptions, page) ? descriptions[page][locale] : undefined

  return {
    locale,
    title: known && description ? label ? `${label} | ${brand[locale]}` : brand[locale] : locale === 'ar' ? `الصفحة غير موجودة | ${brand.ar}` : `Page not found | ${brand.en}`,
    description: known && description ? description : descriptions[''][locale],
    valid: known && Boolean(description),
  }
}

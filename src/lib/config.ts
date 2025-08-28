// src/lib/config.ts

/** Small helpers to read env safely on client & server */
const read = (k: string, fallback = '') =>
  (process.env[k] ?? fallback).toString()

const readBool = (k: string, fallback = false) => {
  const v = process.env[k]
  if (v == null) return fallback
  return ['1', 'true', 'yes', 'on'].includes(String(v).toLowerCase())
}

/** Runtime / deployment */
export const Runtime = {
  NODE_ENV: read('NODE_ENV', 'development'),
  IS_PROD: read('NODE_ENV') === 'production',
  IS_DEV: read('NODE_ENV', 'development') === 'development',
  /** e.g. https://example.com (set on Netlify as NEXT_PUBLIC_SITE_URL) */
  BASE_URL: read('NEXT_PUBLIC_SITE_URL', 'http://localhost:3000'),
} as const

/** Brand identity (safe to expose as NEXT_PUBLIC_*) */
export const Brand = {
  NAME: read('NEXT_PUBLIC_BRAND_NAME', 'Acme'),
  TAGLINE: read('NEXT_PUBLIC_BRAND_TAGLINE', 'Modern web solutions'),
  /** main brand color */
  PRIMARY_HEX: read('NEXT_PUBLIC_PRIMARY', '#0A84FF'),
  /** static asset paths (put images in /public/brand/) */
  LOGO_PATH: read('NEXT_PUBLIC_BRAND_LOGO', '/brand/logo.svg'),
  OG_IMAGE: read('NEXT_PUBLIC_BRAND_OG', '/brand/og.png'),
} as const

/** Theme tokens you can inject as CSS variables */
export const Theme = {
  primary: Brand.PRIMARY_HEX,
  background: read('NEXT_PUBLIC_BG', '#ffffff'),
  foreground: read('NEXT_PUBLIC_FG', '#111111'),
  radius: read('NEXT_PUBLIC_RADIUS', '12px'),
  shadowSm: '0 2px 8px rgba(0,0,0,.08)',
  shadowLg: '0 6px 24px rgba(0,0,0,.15)',
} as const

/** Feature flags (gate code by Features.X) */
export const Features = {
  AUTH: readBool('NEXT_PUBLIC_FEATURE_AUTH', false),
  CMS: readBool('NEXT_PUBLIC_FEATURE_CMS', false),
  CONTACT_FORM: readBool('NEXT_PUBLIC_FEATURE_CONTACT', true),
  MULTILINGUAL: readBool('NEXT_PUBLIC_FEATURE_I18N', false),
  MAINTENANCE: readBool('NEXT_PUBLIC_MAINTENANCE', false),
  /** "maintenance" | "building" */
  MAINTENANCE_MODE: read('NEXT_PUBLIC_MAINTENANCE_MODE', 'maintenance') as
    | 'maintenance'
    | 'building',
  /** Optional ETA ISO string: 2025-08-30T10:00:00+07:00 */
  MAINTENANCE_ETA_ISO: read('NEXT_PUBLIC_MAINTENANCE_ETA', ''),
} as const

/** Common routes (avoid sprinkling hardcoded paths) */
export const Routes = {
  home: '/',
  about: '/about',
  services: '/services',
  contact: '/contact',
  blog: '/blog',
  admin: '/admin',
  legal: {
    privacy: '/legal/privacy',
    terms: '/legal/terms',
  },
  system: {
    maintenance: '/maintenance',
  },
} as const

/** SEO defaults (for Next.js metadata) */
export const SEO = {
  titleTemplate: `%s | ${Brand.NAME}`,
  defaultTitle: Brand.NAME,
  description: Brand.TAGLINE,
  keywords: ['nextjs', 'web', 'software', 'solutions'],
  robots: read('NEXT_PUBLIC_ROBOTS', 'index,follow'),
  twitterHandle: read('NEXT_PUBLIC_TWITTER', ''),
  metadataBaseHref: Runtime.BASE_URL,
} as const

/** i18n (keep simple; wire to i18next/next-intl later) */
export const I18N = {
  defaultLocale: read('NEXT_PUBLIC_LOCALE', 'en'),
  locales: read('NEXT_PUBLIC_LOCALES', 'en,th')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean) as string[],
} as const

/** Company + Social (Thai context ready) */
export const Company = {
  legalName: read('NEXT_PUBLIC_COMPANY_NAME', Brand.NAME),
  email: read('NEXT_PUBLIC_CONTACT_EMAIL', 'hello@example.com'),
  phone: read('NEXT_PUBLIC_CONTACT_PHONE', ''),
  address: read('NEXT_PUBLIC_CONTACT_ADDRESS', ''),
} as const

export const Social = {
  lineOfficialId: read('NEXT_PUBLIC_LINE_ID', ''), // e.g. @yourbrand
  facebook: read('NEXT_PUBLIC_FACEBOOK', ''),
  instagram: read('NEXT_PUBLIC_INSTAGRAM', ''),
  youtube: read('NEXT_PUBLIC_YOUTUBE', ''),
  x: read('NEXT_PUBLIC_X', ''),
} as const

/** 3rd-party integrations */
export const Analytics = {
  gtagId: read('NEXT_PUBLIC_GA_ID', ''), // e.g. G-XXXX
  plausibleDomain: read('NEXT_PUBLIC_PLAUSIBLE_DOMAIN', ''), // e.g. example.com
}

export const Sentry = {
  dsn: read('NEXT_PUBLIC_SENTRY_DSN', ''),
}

/** Convenience export to build Next.js Metadata object */
export function baseMetadata() {
  return {
    metadataBase: new URL(SEO.metadataBaseHref),
    title: { default: SEO.defaultTitle, template: SEO.titleTemplate },
    description: SEO.description,
    keywords: SEO.keywords,
    robots: SEO.robots,
    openGraph: {
      title: SEO.defaultTitle,
      description: SEO.description,
      url: SEO.metadataBaseHref,
      siteName: Brand.NAME,
      images: [Brand.OG_IMAGE],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image' as const,
      site: SEO.twitterHandle || undefined,
      title: SEO.defaultTitle,
      description: SEO.description,
      images: [Brand.OG_IMAGE],
    },
    icons: { icon: '/favicon.ico' },
  }
}

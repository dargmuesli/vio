import {
  cloudflare,
  cloudflareTurnstile,
  type CspPreset,
  googleAnalytics,
  nuxt,
  nuxtDevtools,
  nuxtSkewProtection,
  sentry,
} from '@dargmuesli/csp-presets'
import { DEFAULTS } from '@dargmuesli/nuxt-cookie-control/runtime/types.js'
import { helpers } from '@vuelidate/validators'

export { IS_IN_FRONTEND_DEVELOPMENT } from '../../node/static/index.ts'

export const VIO_SITE_NAME = 'Vio'

export const CACHE_VERSION = 'zeMtipb6C9'
export const COOKIE_CONTROL_CONSENT_COOKIE_NAME =
  DEFAULTS.cookieNameIsConsentGiven
export const COOKIE_PREFIX = VIO_SITE_NAME.toLocaleLowerCase()
export const COOKIE_SEPARATOR = '_'
export const FETCH_RETRY_AMOUNT = 3
export const VIO_GET_CSP_PRESETS = ({
  sentry: sentryOptions,
  siteUrl: siteUrlTyped,
}: {
  sentry?: { host: string; projectId: string; replay: boolean }
  siteUrl: URL
}): CspPreset[] => {
  const siteUrl = siteUrlTyped.href

  return [
    ...(process.env.NODE_ENV === 'production' ? [cloudflare({ siteUrl })] : []),
    cloudflareTurnstile(),
    googleAnalytics(),
    nuxt({ siteUrl }),
    ...(process.env.NODE_ENV === 'development' ? [nuxtDevtools()] : []),
    nuxtSkewProtection(),
    ...(sentryOptions?.host && sentryOptions.projectId
      ? [
          sentry({
            dsn: `https://${sentryOptions.host}/${sentryOptions.projectId}`,
            replay: sentryOptions.replay,
          }),
        ]
      : []),
    {
      'frame-src': [
        'https://www.googletagmanager.com', // Google's service worker
      ],
      'img-src': [
        "'self'", // e.g. favicon
        'data:', // external link icon
      ],
      'manifest-src': [`${siteUrl}site.webmanifest`],
      'script-src': [
        'https://cdnjs.cloudflare.com/polyfill/v3/polyfill.min.js', // ESLint plugin compat
      ],
      'style-src': [
        "'unsafe-inline'", // TODO: replace with "'nonce-{{nonce}}'" once vue-sonner supports it
        "'self'", // TODO: `${siteUrl}_nuxt/`, // bundle
      ], // TODO: use `style-src-elem` once Playwright WebKit supports it
      'style-src-attr': [
        "'unsafe-inline'", // vue-sonner, as the hashes of static sites disable `'unsafe-inline'` in `style-src`
      ],
    },
  ]
}
export const GTAG_COOKIE_ID = 'ga'
export const I18N_VUE_CONFIG = {
  fallbackWarn: false, // covered by linting
  missingWarn: false, // covered by linting
}
export const JWT_NAME = () =>
  `${process.env.NODE_ENV === 'production' ? '__Secure-' : ''}jwt`
export const POLYFILLS = [
  'Promise', // op_mini
]
export const REGEX_UUID =
  /^[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}$/
export const SENTRY_COOKIE_ID = 'sentry'
export const STATE_KEY_NOW = 'dateTimeNow'
export const STATE_KEY_FROM_TO = 'dateTimeFromTo'
export const TESTING_COOKIE_NAME = 'vio_is-testing'
export const TIMEZONE_COOKIE_NAME = [COOKIE_PREFIX, 'tz'].join(COOKIE_SEPARATOR)
export const TIMEZONE_HEADER_KEY = `X-${VIO_SITE_NAME}-Timezone`
export const TITLE_TEMPLATE = ({
  siteName,
  title,
}: {
  siteName: string
  title?: string | null
}) => (title && title !== siteName ? `${title} · ${siteName}` : siteName)
export const VERIFICATION_FORMAT_UUID = helpers.regex(REGEX_UUID)

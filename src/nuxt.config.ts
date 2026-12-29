import { fileURLToPath } from 'node:url'

import { applyCspPresets } from '@dargmuesli/csp-presets'
import tailwindcss from '@tailwindcss/vite'
import { defu } from 'defu'
import { createResolver } from 'nuxt/kit'
import type { NuxtSecurityRouteRules } from 'nuxt-security'

import {
  IS_IN_STACK,
  NUXT_PUBLIC_SENTRY_ENVIRONMENT,
  NUXT_PUBLIC_SENTRY_HOST,
  NUXT_PUBLIC_SENTRY_LOGS_ENABLE,
  NUXT_PUBLIC_SENTRY_PROJECT_ID,
  NUXT_PUBLIC_SENTRY_PROJECT_PUBLIC_KEY,
  NUXT_PUBLIC_SENTRY_RELEASE,
  SITE_URL,
  VIO_NUXT_BASE_CONFIG,
} from './node/static/index.ts'
import {
  GTAG_COOKIE_ID,
  TIMEZONE_COOKIE_NAME,
  VIO_GET_CSP_PRESETS,
  VIO_SITE_NAME,
} from './shared/utils/constants.ts'

const { resolve } = createResolver(import.meta.url)
// Nuxt resolves a layer's bare module names from the project's and its own directories before the layer's, so a consumer whose package manager hoists another version of a module would install that one instead of this layer's dependency
const resolveModule = (name: string) => fileURLToPath(import.meta.resolve(name))
// mirrors the suffix `mkcert.sh` and the node and static test servers use for the local certificates
const CERTIFICATE_SUFFIX = process.env.CI ? '-ci' : '-dev'
// `nuxt dev` serves local HTTPS for direct browser access, as in local development and the
// e2e test server. A stack deploy also runs `nuxt dev`, but behind traefik, which talks
// plain HTTP to the backend, so local HTTPS would break it. The stack and the e2e both set
// `NUXT_PUBLIC_I18N_BASE_URL` (making `IS_IN_STACK` true); only the e2e also sets the
// testing flag, so that is what separates the two.
const IS_IN_STACK_DEPLOY =
  IS_IN_STACK && process.env.NUXT_PUBLIC_VIO_IS_TESTING !== 'true'
const SHARED_TYPE_REFERENCES = [
  { path: resolve('shared/types/app-config.d.ts') },
  { path: resolve('shared/types/request-event-context.d.ts') },
]

export default defineNuxtConfig(
  defu(
    {
      app: {
        head: {
          htmlAttrs: {
            lang: 'en', // fallback data to prevent invalid html at generation
          },
        },
        pageTransition: {
          name: 'layout',
        },
      },
      compatibilityDate: '2024-04-03',
      ...(IS_IN_STACK_DEPLOY
        ? {}
        : {
            devServer: {
              host: 'app.localhost',
              https: {
                key: `./.config/certificates/ssl${CERTIFICATE_SUFFIX}.key`,
                cert: `./.config/certificates/ssl${CERTIFICATE_SUFFIX}.crt`,
              },
            },
          }),
      devtools: {
        timeline: {
          enabled: true,
        },
      },
      experimental: {
        early404: true,
        inlineRouteRules: true,
        prefetchPreloadTags: true,
        prerenderErrorPages: true,
        staticRoutes: true,
        strictRouteTypes: true,
        typescriptPlugin: true,
      },
      future: {
        compatibilityVersion: 5,
      },
      hooks: {
        // consumers' generated tsconfigs exclude `node_modules`, so this layer's type augmentations need explicit references
        'prepare:types'({ nodeReferences, references, sharedReferences }) {
          for (const list of [nodeReferences, references, sharedReferences]) {
            list.push(...SHARED_TYPE_REFERENCES)
          }
        },
        'nitro:prepare:types'({ references }) {
          references.push(...SHARED_TYPE_REFERENCES)
        },
      },
      modules: [
        ...[
          '@dargmuesli/nuxt-cookie-control',
          '@nuxt/devtools',
          '@nuxt/eslint',
          '@nuxt/image',
          '@nuxtjs/color-mode',
          '@nuxtjs/html-validator',
          '@nuxtjs/i18n',
          '@nuxtjs/seo',
          '@nuxtjs/turnstile',
          '@pinia/nuxt',
          '@sentry/nuxt/module',
          'nuxt-gtag',
          'shadcn-nuxt',
        ].map(resolveModule),
        (_options, nuxt) => {
          if (nuxt.options.nitro.static) {
            nuxt.options.features.inlineStyles = false
          }
        },
        // nuxt-security: remove invalid `'none'`s and duplicates
        (_options, nuxt) => {
          if (typeof nuxt.options.security == 'boolean') return

          const nuxtConfigSecurityHeaders = nuxt.options.security.headers

          if (
            typeof nuxtConfigSecurityHeaders !== 'boolean' &&
            nuxtConfigSecurityHeaders.contentSecurityPolicy
          ) {
            if (nuxt.options.nitro.static) {
              nuxtConfigSecurityHeaders.contentSecurityPolicy = applyCspPresets(
                nuxtConfigSecurityHeaders.contentSecurityPolicy,
                ...VIO_GET_CSP_PRESETS({
                  sentry: {
                    host: NUXT_PUBLIC_SENTRY_HOST,
                    projectId: NUXT_PUBLIC_SENTRY_PROJECT_ID,
                    replay:
                      nuxt.options.runtimeConfig.public.sentry.features.replay,
                  },
                  siteUrl: new URL(SITE_URL),
                }),
              )
            }

            const csp = nuxtConfigSecurityHeaders.contentSecurityPolicy

            for (const [key, value] of Object.entries(csp)) {
              if (!Array.isArray(value)) continue

              const valueFiltered = value.filter((x) => x !== "'none'")

              if (valueFiltered.length) {
                ;(csp as Record<string, unknown>)[key] = [
                  ...new Set(valueFiltered),
                ]
              }
            }
          }
        },
        resolveModule('nuxt-security'),
      ],
      nitro: {
        compressPublicAssets: true,
      },
      routeRules: {
        '/**': {
          headers: {
            'Document-Policy': 'js-profiling', // required by Sentry's browser profiling (Chromium-based browsers)
          },
        },
      },
      runtimeConfig: {
        public: {
          i18n: {
            baseUrl: SITE_URL,
          },
          sentry: {
            // merged over this layer's data collection floor, so extending projects can relax or
            // tighten individual categories of collected data
            dataCollection: {},
            environment: NUXT_PUBLIC_SENTRY_ENVIRONMENT,
            features: {
              consoleCapture: true,
              // not every extending project uses GraphQL, so this is opt-in
              graphqlClient: false,
              pinia: true,
              profiling: true,
              replay: true,
              securityHeaders: true,
              userTracking: true,
            },
            host: NUXT_PUBLIC_SENTRY_HOST,
            logs: {
              enable: NUXT_PUBLIC_SENTRY_LOGS_ENABLE,
            },
            profiles: {
              sampleRate: 1.0,
            },
            project: {
              id: NUXT_PUBLIC_SENTRY_PROJECT_ID,
              publicKey: NUXT_PUBLIC_SENTRY_PROJECT_PUBLIC_KEY,
            },
            release: NUXT_PUBLIC_SENTRY_RELEASE,
            replays: {
              onError: {
                sampleRate: 1.0,
              },
              session: {
                sampleRate: 0.0,
              },
            },
          },
          site: {
            url: SITE_URL, // TODO: evaluate removal for static builds in favor of i18n.baseUrl
          },
          vio: {
            isTesting: false,
          },
        },
        vio: {
          email: {
            nodemailer: {
              transport: {}, // an object default makes Nuxt parse the environment variable as JSON, any other leaves it a string
            },
          },
        },
      },
      tracingChannel: true,
      typescript: {
        appTsConfig: {
          vueCompilerOptions: {
            htmlAttributes: [], // https://github.com/johnsoncodehk/volar/issues/1970#issuecomment-1276994634
          },
        },
        nodeTsConfig: {
          include: [resolve('./node')],
        },
        // tsConfig: {
        //   compilerOptions: {
        //     noErrorTruncation: true,
        //   },
        // },
        typeCheck: 'dev', // shows type errors in the development error badge, while ci type checks through `lint:ts`
      },
      vite: {
        plugins: [tailwindcss()],
      },

      // modules
      cookieControl: {
        cookies: {
          necessary: [
            {
              description: {
                de: 'Dieser Cookie von uns speichert die Einstellungen, die in diesem Dialog getroffen werden.',
                en: 'This cookie of ours stores the settings made in this dialog.',
              },
              id: 'c',
              name: {
                de: 'Cookie-Präferenzen',
                en: 'Cookie Preferences',
              },
              targetCookieIds: ['ncc_c', 'ncc_e'],
            },
            {
              description: {
                de: 'Dieser Cookie von uns speichert die Zeitzone, in der sich das Gerät zu befinden scheint.',
                en: 'This cookie of ours saves the timezone in which the device appears to be located.',
              },
              id: 't',
              name: {
                de: 'Zeitzone',
                en: 'Timezone',
              },
              targetCookieIds: [TIMEZONE_COOKIE_NAME],
            },
          ],
          optional: [
            {
              description: {
                de: 'Die Cookies vom Drittanbieter Google ermöglichen die Analyse von Nutzerverhalten. Diese Analyse hilft uns unsere Dienste zu verbessern, indem wir verstehen, wie diese Webseite genutzt wird.',
                en: 'The third-party cookies by Google enable the analysis of user behavior. This analysis helps us to improve our services by understanding how this website is used.',
              },
              id: GTAG_COOKIE_ID,
              links: {
                'https://policies.google.com/privacy': 'Google Privacy Policy',
                'https://policies.google.com/terms': 'Google Terms of Service',
              },
              name: 'Analytics',
              targetCookieIds: ['_ga', '_ga_K4R41W62BR'],
            },
          ],
        },
        locales: ['en', 'de'],
      },
      eslint: {
        config: {
          typescript: true,
        },
      },
      gtag: {
        config: {
          cookie_flags: 'samesite=strict',
        },
        initCommands: [
          [
            'consent',
            'default',
            {
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              ad_storage: 'denied',
              analytics_storage: 'denied',
              wait_for_update: 500,
            },
          ],
        ],
        initMode: 'manual',
      },
      htmlValidator: {
        failOnError: true,
        logLevel: 'warning',
      },
      i18n: {
        defaultLocale: 'en', // Must be set for the default prefix_except_default prefix strategy.
        detectBrowserLanguage: false,
      },
      linkChecker: {
        failOnError: true,
      },
      robots: {
        credits: false,
      },
      security: {
        headers: {
          contentSecurityPolicy: {
            'base-uri': ["'none'"], // does not fallback to `default-src`
            'child-src': false as const,
            'connect-src': false as const,
            'default-src': ["'none'"],
            'font-src': false as const,
            'form-action': ["'none'"], // does not fallback to `default-src`
            'frame-ancestors': ["'none'"], // does not fallback to `default-src`
            'frame-src': false as const,
            'img-src': false as const,
            'media-src': false as const,
            'object-src': false as const,
            'prefetch-src': false as const,
            'report-to': undefined,
            'report-uri': false as const,
            // 'require-trusted-types-for': "'script'", // csp-evaluator // TODO: evaluate (https://github.com/maevsi/maevsi/issues/830)
            sandbox: false as const,
            'script-src': false as const,
            'script-src-attr': false as const,
            'script-src-elem': false as const,
            'style-src': false as const,
            'style-src-attr': false as const,
            'style-src-elem': false as const,
            'upgrade-insecure-requests': true,
            'worker-src': false as const,
          },
          xXSSProtection: '1; mode=block', // TODO: set back to `0` once CSP does not use `unsafe-*` anymore (https://github.com/maevsi/maevsi/issues/1047)
        },
        ssg: {
          hashStyles: true,
        },
        strict: true,
      },
      ogImage: {
        // nuxt-og-image falls back to `seo.automaticTwitterTags` for this; keep it explicit,
        // because `automaticTwitterTags` is disabled below to stop the conflicting inferred tag.
        includeTwitter: true,
      },
      sentry: {
        release: {
          name: process.env.RELEASE_NAME || undefined,
        },
        sourcemaps: {
          disable: !process.env.SENTRY_AUTH_TOKEN,
        },
        telemetry: false,
        // `org`, `project` and `authToken` are read from the `SENTRY_ORG`, `SENTRY_PROJECT` and `SENTRY_AUTH_TOKEN` environment variables by the module itself.
      },
      seo: {
        // nuxt-og-image already renders `twitter:card` (`summary_large_image`) per page; seo-utils'
        // inferred `twitter:card` duplicates it and, with unhead >= 3.4.3, can resolve to `summary`
        // after hydration, conflicting with the og-image tag.
        automaticTwitterTags: false,
        minify: false, // TODO: enable (https://github.com/harlan-zw/nuxt-seo-utils/issues/103)
        validateAppHead: false, // `app.head.htmlAttrs.lang` is only a fallback for the routeless SPA pages, as i18n sets the correct language per locale everywhere else.
      },
      shadcn: {
        prefix: '',
        componentDir: resolve('./app/components/scn'),
      },
      sitemap: {
        credits: false,
        zeroRuntime: true,
      },
      skewProtection: false, // needs storage that persists across builds (https://nuxtseo.com/docs/skew-protection/guides/storage-configuration), which docker builds in ci do not provide

      // environments
      $development: {
        devtools: {
          enabled: !process.env.NUXT_PUBLIC_VIO_IS_TESTING,
        },
        nitro: {
          experimental: {
            openAPI: true,
          },
        },
        runtimeConfig: {
          public: {
            vio: {
              isInProduction: false,
            },
          },
        },

        // modules
        security: {
          headers: {
            strictTransportSecurity: false, // prevent endless reload in Chrome
          },
        },
        sentry: {
          enabled: false,
        },
        site: {
          debug: true,
        },
      },
      $production: {
        runtimeConfig: {
          public: {
            vio: {
              isInProduction: true,
            },
          },
        },

        // modules
        gtag: {
          config: {
            cookie_flags: 'samesite=strict;secure',
          },
        },
        security: {
          headers: {
            crossOriginEmbedderPolicy: 'require-corp', // breaks nuxt devtools
            strictTransportSecurity: {
              maxAge: 31536000,
              preload: true,
            },
          },
        },
      },
    },
    VIO_NUXT_BASE_CONFIG({
      siteName: VIO_SITE_NAME,
      stagingHost: 'localhost:3000',
    }),
  ),
)

// nuxt-security types its route rules for Nitro v2 only // TODO: remove once it types them for Nitro v3 (https://github.com/Baroshem/nuxt-security/issues/782)
declare module 'nitro/types' {
  interface RouteRuleConfig {
    security?: NuxtSecurityRouteRules
  }
}

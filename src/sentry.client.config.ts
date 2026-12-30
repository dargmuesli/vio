import * as Sentry from '@sentry/nuxt'

import { getTracePropagationTargets } from './node/networking'
import { getSentryConsent } from './shared/utils/sentry'

const runtimeConfig = useRuntimeConfig()
const sharedSentryConfig = useSharedSentryConfig()

const initialize = () => {
  const features = runtimeConfig.public.sentry.features

  Sentry.init({
    ...sharedSentryConfig,
    integrations: [
      ...(features.profiling ? [Sentry.browserProfilingIntegration()] : []),
      ...(features.consoleCapture ? [Sentry.captureConsoleIntegration()] : []),
      ...(runtimeConfig.public.sentry.logs.enable
        ? [Sentry.consoleLoggingIntegration()]
        : []),
      Sentry.httpClientIntegration(),
      ...(features.graphqlClient
        ? [Sentry.graphqlClientIntegration({ endpoints: [/\/graphql$/] })]
        : []),
      ...(features.pinia ? [Sentry.piniaIntegration(usePinia())] : []),
      ...(features.replay
        ? [
            // replays are personal data, so everything is masked by default (GDPR)
            Sentry.replayIntegration({
              maskAllInputs: true,
              maskAllText: true,
            }),
          ]
        : []),
      Sentry.zodErrorsIntegration(),
    ],
    // v11 replaced `profilesSampleRate` with `profileSessionSampleRate` (defaulting to `0`) and
    // `profileLifecycle` (defaulting to `'manual'`); both are required to keep the v10 behavior
    profileLifecycle: 'trace',
    profileSessionSampleRate: features.profiling
      ? runtimeConfig.public.sentry.profiles.sampleRate
      : 0,
    replaysOnErrorSampleRate: features.replay
      ? runtimeConfig.public.sentry.replays.onError.sampleRate
      : undefined,
    replaysSessionSampleRate: features.replay
      ? runtimeConfig.public.sentry.replays.session.sampleRate
      : undefined,
    tracePropagationTargets: getTracePropagationTargets({
      // consumers see the i18n module's wider type, which also allows a resolver function
      baseUrl:
        typeof runtimeConfig.public.i18n.baseUrl === 'string'
          ? runtimeConfig.public.i18n.baseUrl
          : undefined,
      services: runtimeConfig.public.vio.services,
    }),
  })
}

if (sharedSentryConfig.dsn) {
  const { cookieControl } = runtimeConfig.public
  const consent = getSentryConsent({
    cookieIds: useCookie(cookieControl.cookieNameCookiesEnabledIds).value,
    cookies: cookieControl.cookies,
  })

  if (consent !== false) initialize()

  if (consent !== undefined) {
    // the consent module's state is not available before all plugins ran
    useNuxtApp().hook('app:created', () => {
      watch(useCookieControl().cookiesEnabledIds, (cookieIds) => {
        const isAllowed = !!cookieIds?.includes(SENTRY_COOKIE_ID)
        const client = Sentry.getClient()

        // Tracing only starts with the next page load, as the SDK sets it up before the app exists.
        if (client) client.getOptions().enabled = isAllowed
        else if (isAllowed) initialize()

        if (!isAllowed) Sentry.getReplay()?.stop() // sends on its own, whether or not the client is enabled
      })
    })
  }
} else {
  console.warn(
    'Sentry configuration is incomplete, skipping Sentry initialization.',
  )
}

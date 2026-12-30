import { defineEventHandler, getCookie, useRuntimeConfig } from 'nuxt/server'

import { getSentryConsent } from '../../shared/utils/sentry'

export default defineEventHandler((event) => {
  const runtimeConfig = useRuntimeConfig()
  const sentryConfig = runtimeConfig.public.sentry

  if (
    !sentryConfig.features.securityHeaders ||
    !sentryConfig.host ||
    !sentryConfig.project.id ||
    !sentryConfig.project.publicKey
  ) {
    return
  }

  const securityEndpointParams = [
    `sentry_key=${sentryConfig.project.publicKey}`,
    sentryConfig.environment &&
      `sentry_environment=${sentryConfig.environment}`,
    sentryConfig.release && `sentry_release=${sentryConfig.release}`,
  ]
    .filter(Boolean)
    .join('&')

  const { cookieControl } = runtimeConfig.public
  const consent = getSentryConsent({
    cookieIds: getCookie(event, cookieControl.cookieNameCookiesEnabledIds),
    cookies: cookieControl.cookies,
  })
  const maxAge = consent === false ? 0 : 31536000 // zero makes browsers forget the policy

  event.res.headers.append(
    'NEL',
    `{"report_to":"sentry","max_age":${maxAge},"include_subdomains":true}`,
  )
  event.res.headers.append(
    'Report-To',
    `{"group":"sentry","max_age":${maxAge},"endpoints":[{"url":"https://${sentryConfig.host}/api/${sentryConfig.project.id}/security/?${securityEndpointParams}"}],"include_subdomains":true}`,
  )
})

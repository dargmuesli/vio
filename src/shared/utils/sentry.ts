import { SENTRY_COOKIE_ID } from './constants'

/**
 * Whether the visitor allows Sentry in the browser.
 * It is `undefined` for sites that do not ask, which is the case unless `cookieControl.cookies.optional` has an entry with the id `SENTRY_COOKIE_ID`.
 */
export const getSentryConsent = ({
  cookieIds,
  cookies,
}: {
  /** The value of the cookie in which the consent module stores the enabled ids. */
  cookieIds?: string | null
  cookies: { optional: { id: string }[] }
}) =>
  cookies.optional.some(({ id }) => id === SENTRY_COOKIE_ID)
    ? !!cookieIds?.split('~').includes(SENTRY_COOKIE_ID)
    : undefined

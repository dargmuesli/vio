import { defu } from 'defu'
import { definePlugin } from 'nitro'
import type { ModuleOptions } from 'nuxt-security'

import { VIO_GET_CSP } from '../../shared/utils/constants'
import { useSiteUrl } from '../utils/site'

// remove invalid `'none'`s and duplicates
export const cleanupCsp = (
  nuxtSecurityConfiguration: Partial<ModuleOptions>,
) => {
  if (
    nuxtSecurityConfiguration.headers &&
    typeof nuxtSecurityConfiguration.headers !== 'boolean' &&
    nuxtSecurityConfiguration.headers.contentSecurityPolicy
  ) {
    const csp = nuxtSecurityConfiguration.headers.contentSecurityPolicy

    for (const [key, value] of Object.entries(csp)) {
      if (!Array.isArray(value)) continue

      const valueFiltered = value.filter((x) => x !== "'none'")

      if (valueFiltered.length) {
        ;(csp as Record<string, unknown>)[key] = [...new Set(valueFiltered)]
      }
    }
  }

  return nuxtSecurityConfiguration
}

export default definePlugin((nitroApp) => {
  // TODO: remove once nuxt-security types its hooks for Nitro v3 (https://github.com/Baroshem/nuxt-security/issues/782)
  ;(
    nitroApp.hooks as unknown as {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      hook: (name: string, handler: (routeRules: any) => Promise<void>) => void
    }
  ).hook('nuxt-security:routeRules', async (routeRules) => {
    const { siteUrlTyped: siteUrl } = useSiteUrl()

    routeRules['/**'] = cleanupCsp(
      defu(
        {
          headers: {
            contentSecurityPolicy: VIO_GET_CSP({ siteUrl }),
          },
        },
        routeRules['/**'],
      ),
    )
  })
})

import { type Page, test, expect } from '@playwright/test'

const createDefaultPage = (page: Page) => {
  return {
    page,
    goto: async (
      url: string,
      options?: {
        cookieControl?: boolean
        isLoading?: boolean
      },
    ) => {
      await page.goto(url)

      // if (!options || options.cookieControl !== false) {
      //   await expect(
      //     page.getByRole('button', { name: 'Cookie control' }),
      //   ).toBeVisible()
      // }

      if (!options || options.isLoading !== false) {
        await expect(page.getByTestId('is-loading')).toHaveAttribute(
          'data-is-loading',
          'false',
        )
      }
    },
  }
}

export const vioTest = test.extend<{
  defaultPage: ReturnType<typeof createDefaultPage>
  _autoSnapshotSuffix: unknown
  /** The ids of all configured cookies, which the consent module expects in this order once a choice was made. */
  consentCookieIds: string[]
}>({
  consentCookieIds: [['c', 't', 'ga'], { option: true }],
  defaultPage: async ({ consentCookieIds, context, page }, use) => {
    await context.addCookies([
      {
        domain: 'app.localhost',
        name: 'vio_is-testing',
        path: '/',
        value: 'true',
      },
      {
        domain: 'app.localhost',
        name: 'vio_tz',
        path: '/',
        value: 'Europe/Berlin',
      },
      {
        domain: 'app.localhost',
        name: 'ncc_c',
        path: '/',
        value: consentCookieIds.join(''),
      },
    ])

    const defaultPage = createDefaultPage(page)

    await use(defaultPage)

    // After use a cleanup function could be run for data that has been created for the test
    // await cleanup()
  },
})

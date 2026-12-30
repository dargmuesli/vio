import { definePlugin } from 'nitro'
import { createTransport } from 'nodemailer'
import { useRuntimeConfig, type RequestEvent } from 'nuxt/server'

export default definePlugin((nitroApp) => {
  const { transport } = useRuntimeConfig().vio.email.nodemailer

  if (!Object.keys(transport).length) {
    ;(import.meta.dev ? console.warn : console.error)(
      'The SMTP configuration secret is missing!',
    )
    return
  }

  const transporter = createTransport(transport)

  nitroApp.hooks.hook('request', (event) => {
    // the hook types its event as `HTTPEvent`, which lacks `context`, though the event it passes is a full one
    ;(event as RequestEvent).context.$email = {
      nodemailer: {
        transporter,
      },
    }
  })

  nitroApp.hooks.hook('close', () => {
    transporter.close()
  })
})

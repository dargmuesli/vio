import type { Transporter } from 'nodemailer'

// in `shared/` because typed `$fetch` also type-checks server handlers in the app context
declare module '@nuxt/schema' {
  interface RequestEventContext {
    $email?: {
      nodemailer: {
        transporter: Transporter
      }
    }
    $timeZone?: string
  }
}

// the app types its request event as h3's, whose context does not extend Nuxt's
declare module 'h3' {
  interface H3EventContext {
    $timeZone?: string
  }
}

export {}

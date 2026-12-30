## [24.0.0-beta.13](https://github.com/dargmuesli/vio/compare/24.0.0-beta.12...24.0.0-beta.13) (2026-12-30)

### Features

* **sentry:** wait for consent where a site asks for it ([#520](https://github.com/dargmuesli/vio/issues/520)) ([0a8b490](https://github.com/dargmuesli/vio/commit/0a8b490fbf633f03182ec23aea5da81f78e57aab))

## [24.0.0-beta.12](https://github.com/dargmuesli/vio/compare/24.0.0-beta.11...24.0.0-beta.12) (2026-12-29)

### Bug Fixes

* **csp:** allow style attributes on static sites ([#519](https://github.com/dargmuesli/vio/issues/519)) ([21e0167](https://github.com/dargmuesli/vio/commit/21e0167cf33c6fa80a7a125069ffb96402d083d0))
* **email:** parse transport from environment ([#518](https://github.com/dargmuesli/vio/issues/518)) ([c3cb52e](https://github.com/dargmuesli/vio/commit/c3cb52e50cf13e84bcfc6b787634a0d43c3a9689))

## [24.0.0-beta.11](https://github.com/dargmuesli/vio/compare/24.0.0-beta.10...24.0.0-beta.11) (2026-12-29)

### Bug Fixes

* **csp:** use the shared preset for nuxt devtools ([#517](https://github.com/dargmuesli/vio/issues/517)) ([25d0096](https://github.com/dargmuesli/vio/commit/25d0096639f4961c20374fa5404bed9efb7502a4))

## [24.0.0-beta.10](https://github.com/dargmuesli/vio/compare/24.0.0-beta.9...24.0.0-beta.10) (2026-12-29)

### Features

* **privacy-policy:** cover cloudflare, google analytics and sentry ([#516](https://github.com/dargmuesli/vio/issues/516)) ([3bcff92](https://github.com/dargmuesli/vio/commit/3bcff92930e142d3fdc68438242340e9da750a3f))

## [24.0.0-beta.9](https://github.com/dargmuesli/vio/compare/24.0.0-beta.8...24.0.0-beta.9) (2026-12-29)

### Bug Fixes

* **deps:** bump node-forge from 1.4.6 to 1.5.0 ([#513](https://github.com/dargmuesli/vio/issues/513)) ([97764c4](https://github.com/dargmuesli/vio/commit/97764c49a51b1ef2152c90c0e9c8fe241b8f3814))
* **sentry:** send valid report headers ([#515](https://github.com/dargmuesli/vio/issues/515)) ([984c1d6](https://github.com/dargmuesli/vio/commit/984c1d62214d8e1114cc75d332e44525fe0b00ae))

## [24.0.0-beta.8](https://github.com/dargmuesli/vio/compare/24.0.0-beta.7...24.0.0-beta.8) (2026-12-29)

### ⚠ BREAKING CHANGES

* **csp:** use shared presets (#514)

### Features

* **csp:** use shared presets ([#514](https://github.com/dargmuesli/vio/issues/514)) ([e362dd2](https://github.com/dargmuesli/vio/commit/e362dd253f71d540555cb86b1c532e23a6bc6426))

## [24.0.0-beta.7](https://github.com/dargmuesli/vio/compare/24.0.0-beta.6...24.0.0-beta.7) (2026-12-27)

### Bug Fixes

* **nuxt:** resolve modules from the layer ([#511](https://github.com/dargmuesli/vio/issues/511)) ([c429f38](https://github.com/dargmuesli/vio/commit/c429f388832ce16739c66681b1fc32921c957107))

## [24.0.0-beta.6](https://github.com/dargmuesli/vio/compare/24.0.0-beta.5...24.0.0-beta.6) (2026-12-26)

### Bug Fixes

* **deps:** update all non-major dependencies ([6fd1b78](https://github.com/dargmuesli/vio/commit/6fd1b7894db7650a01625d36f05da5d8a7c4a644))
* **docker:** resolve dockerfile lint findings ([#510](https://github.com/dargmuesli/vio/issues/510)) ([a51a525](https://github.com/dargmuesli/vio/commit/a51a52592d727be09c3cb9c59f6655d4447d1624))
* **sentry:** pin every data collection category ([#509](https://github.com/dargmuesli/vio/issues/509)) ([c279460](https://github.com/dargmuesli/vio/commit/c27946082fdb6fd11dbcba53fc7db7965d4602da))

## [24.0.0-beta.5](https://github.com/dargmuesli/vio/compare/24.0.0-beta.4...24.0.0-beta.5) (2026-12-13)

### Bug Fixes

* **deps:** patch nuxt-security's prerender plugin order ([#508](https://github.com/dargmuesli/vio/issues/508)) ([a4b1615](https://github.com/dargmuesli/vio/commit/a4b16156b9dfd9d68ec334046a89c2e0b14338e9))

## [24.0.0-beta.4](https://github.com/dargmuesli/vio/compare/24.0.0-beta.3...24.0.0-beta.4) (2026-12-13)

### Bug Fixes

* **deps:** drop the fixed nitro v3 workarounds ([#507](https://github.com/dargmuesli/vio/issues/507)) ([7fb2710](https://github.com/dargmuesli/vio/commit/7fb2710ea367097406052b7b420cbdeba6363cc9))

## [24.0.0-beta.3](https://github.com/dargmuesli/vio/compare/24.0.0-beta.2...24.0.0-beta.3) (2026-12-10)

### ⚠ BREAKING CHANGES

* **deps:** build with nitro v3 (#506)

### Features

* **deps:** build with nitro v3 ([#506](https://github.com/dargmuesli/vio/issues/506)) ([9359120](https://github.com/dargmuesli/vio/commit/9359120e160b2687c146fcf0b842e9944a8a319b))

## [24.0.0-beta.2](https://github.com/dargmuesli/vio/compare/24.0.0-beta.1...24.0.0-beta.2) (2026-12-10)

### Features

* **nuxt:** adopt nuxt 4.7 opt-ins ([#503](https://github.com/dargmuesli/vio/issues/503)) ([7662029](https://github.com/dargmuesli/vio/commit/76620295dbb01dfe36e9ee7bc417be38ebca7455))
* **nuxt:** match routes case-sensitively and type-check in development ([#504](https://github.com/dargmuesli/vio/issues/504)) ([98d7a6d](https://github.com/dargmuesli/vio/commit/98d7a6d7af82d62b85d1008e4f6d21eee3e94a81))

### Bug Fixes

* **deps:** update all non-major dependencies ([f35e71f](https://github.com/dargmuesli/vio/commit/f35e71fd0f0f2de356c79ded1879ff7f3c68156b))
* **nuxt:** keep server auto-imports for extending projects ([#505](https://github.com/dargmuesli/vio/issues/505)) ([f7ec6a8](https://github.com/dargmuesli/vio/commit/f7ec6a84dfb93e39f87a6ea15f6e22a40cd87d4f))
* **sentry:** narrow i18n base url for consumers ([#498](https://github.com/dargmuesli/vio/issues/498)) ([ff46404](https://github.com/dargmuesli/vio/commit/ff46404f0ef6eb2d487cd24ce0aaf0a3b68b7904))

## [24.0.0-beta.1](https://github.com/dargmuesli/vio/compare/23.1.10...24.0.0-beta.1) (2026-11-26)

### ⚠ BREAKING CHANGES

* **nuxt:** enable nuxt 5 compatibility (#468)

### Features

* **nuxt:** enable nuxt 5 compatibility ([#468](https://github.com/dargmuesli/vio/issues/468)) ([ef268c9](https://github.com/dargmuesli/vio/commit/ef268c97664881df8d3870abdd5a8c3b00778725))

## [23.3.0](https://github.com/dargmuesli/vio/compare/23.2.6...23.3.0) (2026-12-29)

### Features

* **privacy-policy:** cover cloudflare, google analytics and sentry ([#516](https://github.com/dargmuesli/vio/issues/516)) ([3bcff92](https://github.com/dargmuesli/vio/commit/3bcff92930e142d3fdc68438242340e9da750a3f))

## [23.2.6](https://github.com/dargmuesli/vio/compare/23.2.5...23.2.6) (2026-12-29)

### Bug Fixes

* **sentry:** send valid report headers ([#515](https://github.com/dargmuesli/vio/issues/515)) ([984c1d6](https://github.com/dargmuesli/vio/commit/984c1d62214d8e1114cc75d332e44525fe0b00ae))

## [23.2.5](https://github.com/dargmuesli/vio/compare/23.2.4...23.2.5) (2026-12-29)

### Bug Fixes

* **deps:** bump node-forge from 1.4.6 to 1.5.0 ([#513](https://github.com/dargmuesli/vio/issues/513)) ([97764c4](https://github.com/dargmuesli/vio/commit/97764c49a51b1ef2152c90c0e9c8fe241b8f3814))

## [23.2.4](https://github.com/dargmuesli/vio/compare/23.2.3...23.2.4) (2026-12-27)

### Bug Fixes

* **nuxt:** resolve modules from the layer ([#511](https://github.com/dargmuesli/vio/issues/511)) ([c429f38](https://github.com/dargmuesli/vio/commit/c429f388832ce16739c66681b1fc32921c957107))

## [23.2.3](https://github.com/dargmuesli/vio/compare/23.2.2...23.2.3) (2026-12-16)

### Bug Fixes

* **docker:** resolve dockerfile lint findings ([#510](https://github.com/dargmuesli/vio/issues/510)) ([a51a525](https://github.com/dargmuesli/vio/commit/a51a52592d727be09c3cb9c59f6655d4447d1624))

## [23.2.2](https://github.com/dargmuesli/vio/compare/23.2.1...23.2.2) (2026-12-15)

### Bug Fixes

* **deps:** update all non-major dependencies ([6fd1b78](https://github.com/dargmuesli/vio/commit/6fd1b7894db7650a01625d36f05da5d8a7c4a644))

## [23.2.1](https://github.com/dargmuesli/vio/compare/23.2.0...23.2.1) (2026-12-13)

### Bug Fixes

* **sentry:** pin every data collection category ([#509](https://github.com/dargmuesli/vio/issues/509)) ([c279460](https://github.com/dargmuesli/vio/commit/c27946082fdb6fd11dbcba53fc7db7965d4602da))

## [23.2.0](https://github.com/dargmuesli/vio/compare/23.1.12...23.2.0) (2026-12-10)

### Features

* **nuxt:** adopt nuxt 4.7 opt-ins ([#503](https://github.com/dargmuesli/vio/issues/503)) ([7662029](https://github.com/dargmuesli/vio/commit/76620295dbb01dfe36e9ee7bc417be38ebca7455))
* **nuxt:** match routes case-sensitively and type-check in development ([#504](https://github.com/dargmuesli/vio/issues/504)) ([98d7a6d](https://github.com/dargmuesli/vio/commit/98d7a6d7af82d62b85d1008e4f6d21eee3e94a81))

## [23.1.12](https://github.com/dargmuesli/vio/compare/23.1.11...23.1.12) (2026-12-07)

### Bug Fixes

* **deps:** update all non-major dependencies ([f35e71f](https://github.com/dargmuesli/vio/commit/f35e71fd0f0f2de356c79ded1879ff7f3c68156b))

## [23.1.11](https://github.com/dargmuesli/vio/compare/23.1.10...23.1.11) (2026-11-30)

### Bug Fixes

* **sentry:** narrow i18n base url for consumers ([#498](https://github.com/dargmuesli/vio/issues/498)) ([ff46404](https://github.com/dargmuesli/vio/commit/ff46404f0ef6eb2d487cd24ce0aaf0a3b68b7904))

## [23.1.10](https://github.com/dargmuesli/vio/compare/23.1.9...23.1.10) (2026-11-24)

### Bug Fixes

* **deps:** update all non-major dependencies ([f794027](https://github.com/dargmuesli/vio/commit/f7940275e6a563812446ebf1419fa5e4eb6c9e13))

## [23.1.9](https://github.com/dargmuesli/vio/compare/23.1.8...23.1.9) (2026-11-18)

### Bug Fixes

* **deps:** update all non-major dependencies ([8f82640](https://github.com/dargmuesli/vio/commit/8f82640f4dda0f59460582329e8a6146d564dddd))

## [23.1.8](https://github.com/dargmuesli/vio/compare/23.1.7...23.1.8) (2026-11-12)

### Bug Fixes

* schedule release ([cb65906](https://github.com/dargmuesli/vio/commit/cb6590662a0566d0097f8c8276e67008b92eb9ba))

## [23.1.7](https://github.com/dargmuesli/vio/compare/23.1.6...23.1.7) (2026-11-07)

### Bug Fixes

* schedule release ([ae39c15](https://github.com/dargmuesli/vio/commit/ae39c1586aba71f5ac8b20e5855b88199adcd8ec))

## [23.1.6](https://github.com/dargmuesli/vio/compare/23.1.5...23.1.6) (2026-10-31)

### Bug Fixes

* schedule release ([8ed2a15](https://github.com/dargmuesli/vio/commit/8ed2a159224d1d538ecb86b5c8e6c8055d10cefe))

## [23.1.5](https://github.com/dargmuesli/vio/compare/23.1.4...23.1.5) (2026-10-22)

### Bug Fixes

* **sentry:** extend the dataCollection floor for GDPR ([#479](https://github.com/dargmuesli/vio/issues/479)) ([29eca62](https://github.com/dargmuesli/vio/commit/29eca6269e8ed854e65359f1a239eeb58faa144e))

## [23.1.4](https://github.com/dargmuesli/vio/compare/23.1.3...23.1.4) (2026-10-22)

### Bug Fixes

* **deps:** update dependency @sentry/nuxt to v11 ([#472](https://github.com/dargmuesli/vio/issues/472)) ([12b6ce2](https://github.com/dargmuesli/vio/commit/12b6ce2fd151686d53cb66b902347174db2fe936))

## [23.1.3](https://github.com/dargmuesli/vio/compare/23.1.2...23.1.3) (2026-10-22)

### Bug Fixes

* **tests:** target the test server for the og image url in testOgImage ([a020b6f](https://github.com/dargmuesli/vio/commit/a020b6f7d4911041e8f99b18b7151baf943942a9))

## [23.1.2](https://github.com/dargmuesli/vio/compare/23.1.1...23.1.2) (2026-10-22)

### Bug Fixes

* **tests:** ship the warm-dev-server script in the published package ([c9f7a99](https://github.com/dargmuesli/vio/commit/c9f7a99a76800f8d42332ca87af5d9a73c148ab0))

## [23.1.1](https://github.com/dargmuesli/vio/compare/23.1.0...23.1.1) (2026-10-22)

### Bug Fixes

* **nuxt:** configure the dev server outside stack deploys ([#477](https://github.com/dargmuesli/vio/issues/477)) ([445cc5d](https://github.com/dargmuesli/vio/commit/445cc5d591427a89be1f770e7b74e6729067bd95))

## [23.1.0](https://github.com/dargmuesli/vio/compare/23.0.0...23.1.0) (2026-10-21)

### Features

* **nuxt:** adopt nuxt 4.5 opt-ins ([#473](https://github.com/dargmuesli/vio/issues/473)) ([d519498](https://github.com/dargmuesli/vio/commit/d5194989a900f6856646bdf9093969fc3531e279))

## [23.0.0](https://github.com/dargmuesli/vio/compare/22.0.11...23.0.0) (2026-10-14)

### ⚠ BREAKING CHANGES

* **seo:** upgrade to v6 (#469)
* **nuxt:** adopt nuxt 4.6 features (#467)
* **sentry:** add configurable Sentry integration (#452)
* **networking:** extensible SERVICES map with fixed subdomain/staging-host handling (#448)

### Features

* **nuxt:** adopt nuxt 4.6 features ([#467](https://github.com/dargmuesli/vio/issues/467)) ([c06259b](https://github.com/dargmuesli/vio/commit/c06259b9b7e8df7d7a7ed35cd01d6bd8004bcc0e))
* **sentry:** add configurable Sentry integration ([#452](https://github.com/dargmuesli/vio/issues/452)) ([e95956b](https://github.com/dargmuesli/vio/commit/e95956b87b5e7e5aa057cd0b17a7b3369b91c7f5))
* **seo:** upgrade to v6 ([#469](https://github.com/dargmuesli/vio/issues/469)) ([6ebf63c](https://github.com/dargmuesli/vio/commit/6ebf63c1ea0c11afe7dc9303c9ca0a746225445a))

### Bug Fixes

* **sentry:** use a relative import for the layer-safe config ([#454](https://github.com/dargmuesli/vio/issues/454)) ([92f6ef4](https://github.com/dargmuesli/vio/commit/92f6ef453af571dc2bf0eeabe6b6eb5e7c6c6178))
* **server:** narrow site url type for consumers ([#471](https://github.com/dargmuesli/vio/issues/471)) ([602c3f4](https://github.com/dargmuesli/vio/commit/602c3f4be6c5b98b61677f0a6b44def91a90b904))
* **testing:** tolerate a missing request context in useIsTesting ([#455](https://github.com/dargmuesli/vio/issues/455)) ([27b0e08](https://github.com/dargmuesli/vio/commit/27b0e082243bca7991d7d09e29a74f9b305316fd))
* **turnstile:** add import extension ([09caa13](https://github.com/dargmuesli/vio/commit/09caa13b5173d4937213e9f981998151d367909f))
* **turnstile:** import server helpers explicitly ([1186ebd](https://github.com/dargmuesli/vio/commit/1186ebd58876e51634bd155b3773b194ecf66f2b))
* **types:** reference shared type augmentations for consumers ([3bb1775](https://github.com/dargmuesli/vio/commit/3bb17754a05963700319d9ec182f6e313d9b32ce))

### Code Refactoring

* **networking:** extensible SERVICES map with fixed subdomain/staging-host handling ([#448](https://github.com/dargmuesli/vio/issues/448)) ([5ece556](https://github.com/dargmuesli/vio/commit/5ece556bc0f9e03b4692269361af5319362f0d22))

## [23.0.0-beta.10](https://github.com/dargmuesli/vio/compare/23.0.0-beta.9...23.0.0-beta.10) (2026-10-12)

### Bug Fixes

* **server:** narrow site url type for consumers ([#471](https://github.com/dargmuesli/vio/issues/471)) ([602c3f4](https://github.com/dargmuesli/vio/commit/602c3f4be6c5b98b61677f0a6b44def91a90b904))

## [23.0.0-beta.9](https://github.com/dargmuesli/vio/compare/23.0.0-beta.8...23.0.0-beta.9) (2026-10-12)

### ⚠ BREAKING CHANGES

* **seo:** upgrade to v6 (#469)

### Features

* **seo:** upgrade to v6 ([#469](https://github.com/dargmuesli/vio/issues/469)) ([6ebf63c](https://github.com/dargmuesli/vio/commit/6ebf63c1ea0c11afe7dc9303c9ca0a746225445a))

## [23.0.0-beta.8](https://github.com/dargmuesli/vio/compare/23.0.0-beta.7...23.0.0-beta.8) (2026-10-12)

### Bug Fixes

* **types:** reference shared type augmentations for consumers ([3bb1775](https://github.com/dargmuesli/vio/commit/3bb17754a05963700319d9ec182f6e313d9b32ce))

## [23.0.0-beta.7](https://github.com/dargmuesli/vio/compare/23.0.0-beta.6...23.0.0-beta.7) (2026-10-12)

### Bug Fixes

* **turnstile:** add import extension ([09caa13](https://github.com/dargmuesli/vio/commit/09caa13b5173d4937213e9f981998151d367909f))
* **turnstile:** import server helpers explicitly ([1186ebd](https://github.com/dargmuesli/vio/commit/1186ebd58876e51634bd155b3773b194ecf66f2b))

## [23.0.0-beta.6](https://github.com/dargmuesli/vio/compare/23.0.0-beta.5...23.0.0-beta.6) (2026-10-12)

### ⚠ BREAKING CHANGES

* **nuxt:** adopt nuxt 4.6 features (#467)

### Features

* **nuxt:** adopt nuxt 4.6 features ([#467](https://github.com/dargmuesli/vio/issues/467)) ([c06259b](https://github.com/dargmuesli/vio/commit/c06259b9b7e8df7d7a7ed35cd01d6bd8004bcc0e))

### Bug Fixes

* **deps:** bump pnpm to 11.25.0 (GHSA-vx52-2968-3vc6) ([ad02c2a](https://github.com/dargmuesli/vio/commit/ad02c2a8e8e8b9984f55c53884c7929d70eb3f05))
* schedule release ([5fced6f](https://github.com/dargmuesli/vio/commit/5fced6f31021c4cd5669de9f5234ce3618c85cdc))
* schedule release ([7d34e5c](https://github.com/dargmuesli/vio/commit/7d34e5c913bda5b1839db04c8366878ea76191a3))
* schedule release ([9a43f5f](https://github.com/dargmuesli/vio/commit/9a43f5f8674a1c86a2c80edcec321bce223c6c95))
* schedule release ([6027ba7](https://github.com/dargmuesli/vio/commit/6027ba7ce9393e1baa423e35ba1bce954fc75041))

## [23.0.0-beta.5](https://github.com/dargmuesli/vio/compare/23.0.0-beta.4...23.0.0-beta.5) (2026-08-27)

### Bug Fixes

* **testing:** tolerate a missing request context in useIsTesting ([#455](https://github.com/dargmuesli/vio/issues/455)) ([27b0e08](https://github.com/dargmuesli/vio/commit/27b0e082243bca7991d7d09e29a74f9b305316fd))

## [23.0.0-beta.4](https://github.com/dargmuesli/vio/compare/23.0.0-beta.3...23.0.0-beta.4) (2026-08-27)

### Bug Fixes

* **sentry:** use a relative import for the layer-safe config ([#454](https://github.com/dargmuesli/vio/issues/454)) ([92f6ef4](https://github.com/dargmuesli/vio/commit/92f6ef453af571dc2bf0eeabe6b6eb5e7c6c6178))

## [23.0.0-beta.3](https://github.com/dargmuesli/vio/compare/23.0.0-beta.2...23.0.0-beta.3) (2026-08-25)

### ⚠ BREAKING CHANGES

* **sentry:** add configurable Sentry integration (#452)

### Features

* **sentry:** add configurable Sentry integration ([#452](https://github.com/dargmuesli/vio/issues/452)) ([e95956b](https://github.com/dargmuesli/vio/commit/e95956b87b5e7e5aa057cd0b17a7b3369b91c7f5))

## [23.0.0-beta.2](https://github.com/dargmuesli/vio/compare/23.0.0-beta.1...23.0.0-beta.2) (2026-08-23)

### Bug Fixes

* **networking:** keep multi-label localhost roots in getRootHost ([#451](https://github.com/dargmuesli/vio/issues/451)) ([a8105e1](https://github.com/dargmuesli/vio/commit/a8105e16fbad51f5b6ee2dbcc5da126bf2989ceb))
* **release:** tag npm publishes with the release channel ([#450](https://github.com/dargmuesli/vio/issues/450)) ([091695e](https://github.com/dargmuesli/vio/commit/091695e8701c29dc69f3e48808e3a8f0f3f18331))

## [23.0.0-beta.1](https://github.com/dargmuesli/vio/compare/22.0.4...23.0.0-beta.1) (2026-08-23)

### ⚠ BREAKING CHANGES

* **networking:** extensible SERVICES map with fixed subdomain/staging-host handling (#448)

### Code Refactoring

* **networking:** extensible SERVICES map with fixed subdomain/staging-host handling ([#448](https://github.com/dargmuesli/vio/issues/448)) ([5ece556](https://github.com/dargmuesli/vio/commit/5ece556bc0f9e03b4692269361af5319362f0d22))

## [22.0.11](https://github.com/dargmuesli/vio/compare/22.0.10...22.0.11) (2026-10-12)

### Bug Fixes

* schedule release ([5fced6f](https://github.com/dargmuesli/vio/commit/5fced6f31021c4cd5669de9f5234ce3618c85cdc))

## [22.0.10](https://github.com/dargmuesli/vio/compare/22.0.9...22.0.10) (2026-10-03)

### Bug Fixes

* schedule release ([7d34e5c](https://github.com/dargmuesli/vio/commit/7d34e5c913bda5b1839db04c8366878ea76191a3))

## [22.0.9](https://github.com/dargmuesli/vio/compare/22.0.8...22.0.9) (2026-09-26)

### Bug Fixes

* schedule release ([9a43f5f](https://github.com/dargmuesli/vio/commit/9a43f5f8674a1c86a2c80edcec321bce223c6c95))

## [22.0.8](https://github.com/dargmuesli/vio/compare/22.0.7...22.0.8) (2026-09-12)

### Bug Fixes

* schedule release ([6027ba7](https://github.com/dargmuesli/vio/commit/6027ba7ce9393e1baa423e35ba1bce954fc75041))

## [22.0.7](https://github.com/dargmuesli/vio/compare/22.0.6...22.0.7) (2026-09-01)

### Bug Fixes

* **deps:** bump pnpm to 11.25.0 (GHSA-vx52-2968-3vc6) ([ad02c2a](https://github.com/dargmuesli/vio/commit/ad02c2a8e8e8b9984f55c53884c7929d70eb3f05))

## [22.0.6](https://github.com/dargmuesli/vio/compare/22.0.5...22.0.6) (2026-08-23)

### Bug Fixes

* **networking:** keep multi-label localhost roots in getRootHost ([#451](https://github.com/dargmuesli/vio/issues/451)) ([a8105e1](https://github.com/dargmuesli/vio/commit/a8105e16fbad51f5b6ee2dbcc5da126bf2989ceb))

## [22.0.5](https://github.com/dargmuesli/vio/compare/22.0.4...22.0.5) (2026-08-23)

### Bug Fixes

* **release:** tag npm publishes with the release channel ([#450](https://github.com/dargmuesli/vio/issues/450)) ([091695e](https://github.com/dargmuesli/vio/commit/091695e8701c29dc69f3e48808e3a8f0f3f18331))

## [22.0.4](https://github.com/dargmuesli/vio/compare/22.0.3...22.0.4) (2026-08-22)

### Bug Fixes

* schedule release ([b7a601f](https://github.com/dargmuesli/vio/commit/b7a601f9f6fc41217af5a462cba4df949f50e12a))

## [22.0.3](https://github.com/dargmuesli/vio/compare/22.0.2...22.0.3) (2026-08-08)

## [22.0.2](https://github.com/dargmuesli/vio/compare/22.0.1...22.0.2) (2026-07-31)

## [22.0.1](https://github.com/dargmuesli/vio/compare/22.0.0...22.0.1) (2026-07-31)

## [22.0.0](https://github.com/dargmuesli/vio/compare/21.0.16...22.0.0) (2026-07-29)

## [22.0.0-beta.6](https://github.com/dargmuesli/vio/compare/22.0.0-beta.5...22.0.0-beta.6) (2026-07-28)

## [22.0.0-beta.5](https://github.com/dargmuesli/vio/compare/22.0.0-beta.4...22.0.0-beta.5) (2026-07-27)

## [22.0.0-beta.4](https://github.com/dargmuesli/vio/compare/22.0.0-beta.3...22.0.0-beta.4) (2026-07-27)

## [22.0.0-beta.3](https://github.com/dargmuesli/vio/compare/22.0.0-beta.2...22.0.0-beta.3) (2026-06-11)

### ⚠ BREAKING CHANGES

* **vue:** lint alphabetical attribute sorting

### Bug Fixes

* schedule release ([11d4575](https://github.com/dargmuesli/vio/commit/11d457583d9b8e4ac2b595f5ba55b684aea4e5da))

### Code Refactoring

* **vue:** lint alphabetical attribute sorting ([5e078f5](https://github.com/dargmuesli/vio/commit/5e078f58e62d016e388940ec048c79d120639679))

## [22.0.0-beta.2](https://github.com/dargmuesli/vio/compare/22.0.0-beta.1...22.0.0-beta.2) (2026-05-29)

### ⚠ BREAKING CHANGES

* **strapi:** use default name

### Features

* **dargstack:** add unset secret constant ([822f58f](https://github.com/dargmuesli/vio/commit/822f58fdd35607b3b9727d04f08624cf97d38713))
* **networking:** add path to service href ([3f51f5a](https://github.com/dargmuesli/vio/commit/3f51f5acbc7aa32909eb97d5aed254dd14a1dc7c))
* **networking:** add service fetch ([972d95c](https://github.com/dargmuesli/vio/commit/972d95cb9efb06a6a4d140897af08b8b649f7aa0))
* **strapi:** use default name ([9bcb983](https://github.com/dargmuesli/vio/commit/9bcb983f43e611e2718c4a78bec7111eb71d54bb))

## [22.0.0-beta.1](https://github.com/dargmuesli/vio/compare/21.0.10...22.0.0-beta.1) (2026-05-29)

### ⚠ BREAKING CHANGES

* **date-time:** align
* **networking:** align
* **testing:** align

### Features

* **date-time:** align ([9d8015d](https://github.com/dargmuesli/vio/commit/9d8015d4575b85eed2e81472444b41fdea23dffb))
* **networking:** align ([b21d191](https://github.com/dargmuesli/vio/commit/b21d191c5952b7aea90b57730be127e48338e914))
* **testing:** align ([d44b025](https://github.com/dargmuesli/vio/commit/d44b025b1874ba5525e470e900f0dc0309e8839d))

## [21.0.16](https://github.com/dargmuesli/vio/compare/21.0.15...21.0.16) (2026-07-28)

## [21.0.15](https://github.com/dargmuesli/vio/compare/21.0.14...21.0.15) (2026-07-25)

## [21.0.14](https://github.com/dargmuesli/vio/compare/21.0.13...21.0.14) (2026-07-11)

## [21.0.13](https://github.com/dargmuesli/vio/compare/21.0.12...21.0.13) (2026-06-30)

## [21.0.12](https://github.com/dargmuesli/vio/compare/21.0.11...21.0.12) (2026-06-20)

### Bug Fixes

* schedule release ([14954f6](https://github.com/dargmuesli/vio/commit/14954f626b4e6e2e2cb52eb8767ce1913fd434c2))

## [21.0.11](https://github.com/dargmuesli/vio/compare/21.0.10...21.0.11) (2026-06-06)

### Bug Fixes

* schedule release ([11d4575](https://github.com/dargmuesli/vio/commit/11d457583d9b8e4ac2b595f5ba55b684aea4e5da))

## [21.0.10](https://github.com/dargmuesli/vio/compare/21.0.9...21.0.10) (2026-05-28)

### Bug Fixes

* **ci:** release using pnpm ([b15ee0d](https://github.com/dargmuesli/vio/commit/b15ee0d9d2c69c3b703b820b2d5ea0c43fe04fa2))

## [21.0.9](https://github.com/dargmuesli/vio/compare/21.0.8...21.0.9) (2026-05-28)

### Bug Fixes

* **components:** show stacktrace as plain text ([646474d](https://github.com/dargmuesli/vio/commit/646474df3e9930dc1cdae745d82db9b7256c83f1))

## [21.0.8](https://github.com/dargmuesli/vio/compare/21.0.7...21.0.8) (2026-05-27)

### Bug Fixes

* **deps:** update ([d8b9781](https://github.com/dargmuesli/vio/commit/d8b9781b7474e430de38df872899decf0bc990dc))

## [21.0.7](https://github.com/dargmuesli/vio/compare/21.0.6...21.0.7) (2026-05-23)

### Bug Fixes

* schedule release ([a19ec50](https://github.com/dargmuesli/vio/commit/a19ec50e83d4e727e1529e31ed2c16acfcb8fc9e))

## [21.0.6](https://github.com/dargmuesli/vio/compare/21.0.5...21.0.6) (2026-05-09)

### Bug Fixes

* schedule release ([5ca2085](https://github.com/dargmuesli/vio/commit/5ca2085801b65f18a7a3210b471598863c3117bb))

## [21.0.5](https://github.com/dargmuesli/vio/compare/21.0.4...21.0.5) (2026-05-02)

### Bug Fixes

* schedule release ([1cc3850](https://github.com/dargmuesli/vio/commit/1cc38502853ab9be5ca0cdb027443b8d448f69aa))

## [21.0.4](https://github.com/dargmuesli/vio/compare/21.0.3...21.0.4) (2026-04-18)

### Bug Fixes

* schedule release ([e017a18](https://github.com/dargmuesli/vio/commit/e017a18ffbaa5e1bb0f2f81f6a636643a6596000))

## [21.0.3](https://github.com/dargmuesli/vio/compare/21.0.2...21.0.3) (2026-04-11)

### Bug Fixes

* schedule release ([c2aa5ad](https://github.com/dargmuesli/vio/commit/c2aa5ad4cb1e707fa93e25a0cd1f8ab776e2935b))

## [21.0.2](https://github.com/dargmuesli/vio/compare/21.0.1...21.0.2) (2026-04-02)

### Bug Fixes

* **deps:** lock file maintenance ([d3c74b9](https://github.com/dargmuesli/vio/commit/d3c74b96f4e66a03a53908de3f5a93b9dfd178a4))

## [21.0.1](https://github.com/dargmuesli/vio/compare/21.0.0...21.0.1) (2026-03-31)

### Bug Fixes

* **seo:** allow og image properties to be set ([7a68422](https://github.com/dargmuesli/vio/commit/7a6842288d63a456ca24f5e6f1db9a9eea6e532f))

## [21.0.0](https://github.com/dargmuesli/vio/compare/20.7.8...21.0.0) (2026-03-31)

### ⚠ BREAKING CHANGES

* **deps:** update dependency @nuxtjs/seo to v5
* **seo:** switch from satori to takumi
* **router:** remove `append` utility
* **components:** rework link
* **i18n:** simplify configuration
* **components:** remove outdated status properties
* **site:** use i18n base url
* **site:** unify url
* **composables:** allow for reactive time
* **util:** drop `copyText`

### Features

* **components:** remove outdated status properties ([a4f7349](https://github.com/dargmuesli/vio/commit/a4f734985bf718a3b5445b76de10c3103d3ed648))
* **components:** rework link ([5afa7e7](https://github.com/dargmuesli/vio/commit/5afa7e7b956601930336af7c1055fbe2da8e184c))
* **composables:** allow for reactive time ([8e9cf57](https://github.com/dargmuesli/vio/commit/8e9cf579c685df573f2801302e8da65d0fa16522))
* **csp:** upgrade insecure requests ([b9609aa](https://github.com/dargmuesli/vio/commit/b9609aab3c3e1d8ae61806abd1868a37ea355fc3))
* **i18n:** simplify configuration ([c191aff](https://github.com/dargmuesli/vio/commit/c191affd13ad91a6b1e2dbb202ca83dc1677b22f))
* **nuxt:** enable experimental typed pages ([f350de7](https://github.com/dargmuesli/vio/commit/f350de7c852764a39e550aee38f847c2f53f0f96))
* **nuxt:** use `app.localhost` as development server host ([52e5ebb](https://github.com/dargmuesli/vio/commit/52e5ebb94b3ff5d311895f2af2223f3ce4fce19c))
* **router:** remove `append` utility ([3008746](https://github.com/dargmuesli/vio/commit/3008746b4e58ddeedaac1d6b6caea365d5a1dfda))
* **seo:** allow to configure open graph image in app configuration ([23329e4](https://github.com/dargmuesli/vio/commit/23329e42eaf3cb07203f65cd0832322819650126))
* **seo:** switch from satori to takumi ([1aa80ef](https://github.com/dargmuesli/vio/commit/1aa80ef30718eb990ab9b9f23ac62bfb041cb846))
* **util:** drop `copyText` ([da0e36f](https://github.com/dargmuesli/vio/commit/da0e36fccca59cec94e4cb19f7ce6b2a1fa92f5d))

### Bug Fixes

* **nuxt:** correct development server host key placement ([d0b8d98](https://github.com/dargmuesli/vio/commit/d0b8d98b947289a908f83795308188f475097cfc))
* schedule release ([3cb1ea0](https://github.com/dargmuesli/vio/commit/3cb1ea0be9738781bde4fef9ce1801ce3cfd6bb7))
* **seo:** correct open graph image title ([4e67bbd](https://github.com/dargmuesli/vio/commit/4e67bbd7d73425b07ad547c66cfc5b5cb2a5880f))
* **typescript:** use relative import path for shadcn ([496d617](https://github.com/dargmuesli/vio/commit/496d617427ee6fd7bc3b985aca99ca1b8adc8c6e))

### Miscellaneous Chores

* **deps:** update dependency @nuxtjs/seo to v5 ([adc44ce](https://github.com/dargmuesli/vio/commit/adc44cedb15ef713f52a707a68f50f67cd705d53))

### Code Refactoring

* **site:** unify url ([0b792d9](https://github.com/dargmuesli/vio/commit/0b792d96f8a75e05693f45c2f086479344a6a113))
* **site:** use i18n base url ([88f9246](https://github.com/dargmuesli/vio/commit/88f92461ed857769323a5a47c770b79cb56ff086))

## [21.0.0-beta.14](https://github.com/dargmuesli/vio/compare/21.0.0-beta.13...21.0.0-beta.14) (2026-03-31)

### ⚠ BREAKING CHANGES

* **deps:** update dependency @nuxtjs/seo to v5

### Miscellaneous Chores

* **deps:** update dependency @nuxtjs/seo to v5 ([adc44ce](https://github.com/dargmuesli/vio/commit/adc44cedb15ef713f52a707a68f50f67cd705d53))

## [21.0.0-beta.13](https://github.com/dargmuesli/vio/compare/21.0.0-beta.12...21.0.0-beta.13) (2026-03-31)

### Bug Fixes

* schedule release ([3cb1ea0](https://github.com/dargmuesli/vio/commit/3cb1ea0be9738781bde4fef9ce1801ce3cfd6bb7))

## [21.0.0-beta.12](https://github.com/dargmuesli/vio/compare/21.0.0-beta.11...21.0.0-beta.12) (2026-03-30)

### Bug Fixes

* **head:** unblock manifest link ([374a427](https://github.com/dargmuesli/vio/commit/374a427277c235f04712f2abf6be662e9ab90505))
* schedule release ([ff71dab](https://github.com/dargmuesli/vio/commit/ff71dab40d5fb126f1bb3c6c19abfc0ba0de38f9))
* schedule release ([9a88e85](https://github.com/dargmuesli/vio/commit/9a88e855b58a345d54b414577383d231fa5d1109))

## [21.0.0-beta.11](https://github.com/dargmuesli/vio/compare/21.0.0-beta.10...21.0.0-beta.11) (2026-03-05)

### ⚠ BREAKING CHANGES

* **seo:** switch from satori to takumi

### Features

* **seo:** switch from satori to takumi ([1aa80ef](https://github.com/dargmuesli/vio/commit/1aa80ef30718eb990ab9b9f23ac62bfb041cb846))

## [21.0.0-beta.10](https://github.com/dargmuesli/vio/compare/21.0.0-beta.9...21.0.0-beta.10) (2026-03-04)

### Features

* **seo:** allow to configure open graph image in app configuration ([23329e4](https://github.com/dargmuesli/vio/commit/23329e42eaf3cb07203f65cd0832322819650126))

### Bug Fixes

* **seo:** correct open graph image title ([4e67bbd](https://github.com/dargmuesli/vio/commit/4e67bbd7d73425b07ad547c66cfc5b5cb2a5880f))

## [21.0.0-beta.9](https://github.com/dargmuesli/vio/compare/21.0.0-beta.8...21.0.0-beta.9) (2026-03-02)

### Bug Fixes

* **typescript:** use relative import path for shadcn ([496d617](https://github.com/dargmuesli/vio/commit/496d617427ee6fd7bc3b985aca99ca1b8adc8c6e))

## [21.0.0-beta.8](https://github.com/dargmuesli/vio/compare/21.0.0-beta.7...21.0.0-beta.8) (2026-03-02)

### Bug Fixes

* **nuxt:** correct development server host key placement ([d0b8d98](https://github.com/dargmuesli/vio/commit/d0b8d98b947289a908f83795308188f475097cfc))

## [21.0.0-beta.7](https://github.com/dargmuesli/vio/compare/21.0.0-beta.6...21.0.0-beta.7) (2026-03-01)

### Features

* **nuxt:** use `app.localhost` as development server host ([52e5ebb](https://github.com/dargmuesli/vio/commit/52e5ebb94b3ff5d311895f2af2223f3ce4fce19c))

## [21.0.0-beta.6](https://github.com/dargmuesli/vio/compare/21.0.0-beta.5...21.0.0-beta.6) (2026-03-01)

### ⚠ BREAKING CHANGES

* **router:** remove `append` utility

### Features

* **nuxt:** enable experimental typed pages ([f350de7](https://github.com/dargmuesli/vio/commit/f350de7c852764a39e550aee38f847c2f53f0f96))
* **router:** remove `append` utility ([3008746](https://github.com/dargmuesli/vio/commit/3008746b4e58ddeedaac1d6b6caea365d5a1dfda))
* **tests:** compile ([2440d4c](https://github.com/dargmuesli/vio/commit/2440d4c36bdfcc38e836013c75fe447c9b8b7edd))

### Bug Fixes

* **ci:** upgrade to dargmuesli/github-actions v5.0.0-beta.1 ([9a209a6](https://github.com/dargmuesli/vio/commit/9a209a65f20bcb1a42903ecc578789c8d0f40278))
* **deps:** lockfile maintenance ([b023895](https://github.com/dargmuesli/vio/commit/b0238951de4616e958c099d343daccadb9a41883))
* **deps:** update all non-major dependencies ([2dcb195](https://github.com/dargmuesli/vio/commit/2dcb195831f4ec9bdb33174504cbbf9588b8c472))
* **docker:** correct user and ground id passing ([54545c0](https://github.com/dargmuesli/vio/commit/54545c0def3cc8dc3ec84cec07fa073a9fbed541))
* **node:** improve scripts export ([78678b4](https://github.com/dargmuesli/vio/commit/78678b442fd171caedb834971ad845de2e019a94))
* **package:** release scripts ([e1fbeb5](https://github.com/dargmuesli/vio/commit/e1fbeb5ff1a1ddd3610e2c3d2e492b6888eba1bc))
* schedule release ([9a95fa0](https://github.com/dargmuesli/vio/commit/9a95fa0e13e88e8697027a868b0c6f24ff4f6a13))
* **test:** correct import path ([6eab10b](https://github.com/dargmuesli/vio/commit/6eab10b425180c71113c1631d91abb45e6cd0e7f))
* **typescript:** correct import paths ([6604172](https://github.com/dargmuesli/vio/commit/66041726ddd1e5873a6b0c228fd4259a980cf49d))
* **typescript:** use path aliases ([c43f6ae](https://github.com/dargmuesli/vio/commit/c43f6aeafe07d78729bbf4d6f4a609e83eb228ea))

## [21.0.0-beta.5](https://github.com/dargmuesli/vio/compare/21.0.0-beta.4...21.0.0-beta.5) (2026-02-09)

### Features

* **csp:** upgrade insecure requests ([b9609aa](https://github.com/dargmuesli/vio/commit/b9609aab3c3e1d8ae61806abd1868a37ea355fc3))

## [21.0.0-beta.4](https://github.com/dargmuesli/vio/compare/21.0.0-beta.3...21.0.0-beta.4) (2026-02-08)

### Features

* **date-time:** index to 0 for testing ([9bb674f](https://github.com/dargmuesli/vio/commit/9bb674fc6d6f36388ce0d2872ee2d29c8d446c86))

### Bug Fixes

* **package:** correct node export ([4c84ad2](https://github.com/dargmuesli/vio/commit/4c84ad2859711ed2a2fb5ded69e68d3be4055203))
* schedule release ([3e7a7a5](https://github.com/dargmuesli/vio/commit/3e7a7a584809e0e19c0afa4d23014e84928e173b))
* **test:** correct import path ([119c4a9](https://github.com/dargmuesli/vio/commit/119c4a9487a94d02818ff75fcc2aaefe0feb8781))

### Performance Improvements

* **sitemap:** enable zero runtime mode ([90dbcb6](https://github.com/dargmuesli/vio/commit/90dbcb6eb30ea493ff47fd6af94a19e43dea98dd))

## [21.0.0-beta.3](https://github.com/dargmuesli/vio/compare/21.0.0-beta.2...21.0.0-beta.3) (2026-02-03)

### ⚠ BREAKING CHANGES

* **components:** rework link
* **i18n:** simplify configuration
* **components:** remove outdated status properties

### Features

* **components:** add loading indicator to form button ([b179dbe](https://github.com/dargmuesli/vio/commit/b179dbe277c4cb8c2a5676bc630ecec33b78eb4a))
* **components:** add shared form input captcha component ([dbb483f](https://github.com/dargmuesli/vio/commit/dbb483f17e5786e51ce89490f6272cab739fb66f))
* **components:** migrate turnstile and contact form to vio ([b0fd70d](https://github.com/dargmuesli/vio/commit/b0fd70d6a850c4a7132e588eb7ad7e5970440a41))
* **components:** remove outdated status properties ([a4f7349](https://github.com/dargmuesli/vio/commit/a4f734985bf718a3b5445b76de10c3103d3ed648))
* **components:** rework link ([5afa7e7](https://github.com/dargmuesli/vio/commit/5afa7e7b956601930336af7c1055fbe2da8e184c))
* **email:** add nodemailer ([f03d8c7](https://github.com/dargmuesli/vio/commit/f03d8c76ae33e21337a8dee76cc3da6047a8aae2))
* **i18n:** simplify configuration ([c191aff](https://github.com/dargmuesli/vio/commit/c191affd13ad91a6b1e2dbb202ca83dc1677b22f))
* **turnstile:** add ([d39af2b](https://github.com/dargmuesli/vio/commit/d39af2b6d5830ae925fa9fc8e79d21b7681d05c3))

### Bug Fixes

* **deps:** include nodemailer types in release ([fcf8dce](https://github.com/dargmuesli/vio/commit/fcf8dceac386173b5e5bbfa3bec09d348eab495b))
* schedule release ([7dedd9e](https://github.com/dargmuesli/vio/commit/7dedd9eff9bb04ff067fe52c762eec7644a978ea))

## [21.0.0-beta.2](https://github.com/dargmuesli/vio/compare/21.0.0-beta.1...21.0.0-beta.2) (2026-01-07)

### ⚠ BREAKING CHANGES

* **site:** use i18n base url
* **site:** unify url

### Bug Fixes

* **deps:** pin nuxt-og-image to v5.1.12 ([cb34c21](https://github.com/dargmuesli/vio/commit/cb34c21ad6edf78120bd65259c71557bb0479343))
* **deps:** unpin @nuxtjs/sitemap ([0fa0900](https://github.com/dargmuesli/vio/commit/0fa0900ef274e93a2c9e9cfd3ec2a2798fa4b955))
* **nitro:** correct experimental async context availability ([66c81aa](https://github.com/dargmuesli/vio/commit/66c81aa76315a71380ede9f4b4e5efdc3007b659))
* schedule release ([b8b730e](https://github.com/dargmuesli/vio/commit/b8b730e83100b597462486e978f65fe120e419a3))
* schedule release ([503f8c6](https://github.com/dargmuesli/vio/commit/503f8c61cb2b93f216d0bcaee68a3df4a3aa5ec9))

### Code Refactoring

* **site:** unify url ([0b792d9](https://github.com/dargmuesli/vio/commit/0b792d96f8a75e05693f45c2f086479344a6a113))
* **site:** use i18n base url ([88f9246](https://github.com/dargmuesli/vio/commit/88f92461ed857769323a5a47c770b79cb56ff086))

## [21.0.0-beta.1](https://github.com/dargmuesli/vio/compare/20.0.0...21.0.0-beta.1) (2025-11-28)

### ⚠ BREAKING CHANGES

* **composables:** allow for reactive time
* **util:** drop `copyText`

### Features

* **composables:** add `useCopy` ([1d916ff](https://github.com/dargmuesli/vio/commit/1d916ffc6cb0494af22a27998aab1f4679673f1d))
* **composables:** allow for reactive time ([8e9cf57](https://github.com/dargmuesli/vio/commit/8e9cf579c685df573f2801302e8da65d0fa16522))
* **util:** drop `copyText` ([da0e36f](https://github.com/dargmuesli/vio/commit/da0e36fccca59cec94e4cb19f7ce6b2a1fa92f5d))

## [20.7.8](https://github.com/dargmuesli/vio/compare/20.7.7...20.7.8) (2026-03-30)

### Bug Fixes

* schedule release ([ff71dab](https://github.com/dargmuesli/vio/commit/ff71dab40d5fb126f1bb3c6c19abfc0ba0de38f9))

## [20.7.7](https://github.com/dargmuesli/vio/compare/20.7.6...20.7.7) (2026-03-21)

### Bug Fixes

* schedule release ([9a88e85](https://github.com/dargmuesli/vio/commit/9a88e855b58a345d54b414577383d231fa5d1109))

## [20.7.6](https://github.com/dargmuesli/vio/compare/20.7.5...20.7.6) (2026-03-12)

### Bug Fixes

* **head:** unblock manifest link ([374a427](https://github.com/dargmuesli/vio/commit/374a427277c235f04712f2abf6be662e9ab90505))

## [20.7.5](https://github.com/dargmuesli/vio/compare/20.7.4...20.7.5) (2026-02-22)

### Bug Fixes

* schedule release ([9a95fa0](https://github.com/dargmuesli/vio/commit/9a95fa0e13e88e8697027a868b0c6f24ff4f6a13))

## [20.7.4](https://github.com/dargmuesli/vio/compare/20.7.3...20.7.4) (2026-02-22)

### Bug Fixes

* **ci:** upgrade to dargmuesli/github-actions v5.0.0-beta.1 ([9a209a6](https://github.com/dargmuesli/vio/commit/9a209a65f20bcb1a42903ecc578789c8d0f40278))

## [20.7.3](https://github.com/dargmuesli/vio/compare/20.7.2...20.7.3) (2026-02-22)

### Bug Fixes

* **deps:** lockfile maintenance ([b023895](https://github.com/dargmuesli/vio/commit/b0238951de4616e958c099d343daccadb9a41883))

## [20.7.2](https://github.com/dargmuesli/vio/compare/20.7.1...20.7.2) (2026-02-19)

### Bug Fixes

* **deps:** update all non-major dependencies ([2dcb195](https://github.com/dargmuesli/vio/commit/2dcb195831f4ec9bdb33174504cbbf9588b8c472))

## [20.7.1](https://github.com/dargmuesli/vio/compare/20.7.0...20.7.1) (2026-02-09)

### Bug Fixes

* **typescript:** use path aliases ([c43f6ae](https://github.com/dargmuesli/vio/commit/c43f6aeafe07d78729bbf4d6f4a609e83eb228ea))

## [20.7.0](https://github.com/dargmuesli/vio/compare/20.6.7...20.7.0) (2026-02-09)

### Features

* **tests:** compile ([2440d4c](https://github.com/dargmuesli/vio/commit/2440d4c36bdfcc38e836013c75fe447c9b8b7edd))

## [20.6.7](https://github.com/dargmuesli/vio/compare/20.6.6...20.6.7) (2026-02-09)

### Bug Fixes

* **node:** improve scripts export ([78678b4](https://github.com/dargmuesli/vio/commit/78678b442fd171caedb834971ad845de2e019a94))

## [20.6.6](https://github.com/dargmuesli/vio/compare/20.6.5...20.6.6) (2026-02-09)

### Bug Fixes

* **docker:** correct user and ground id passing ([54545c0](https://github.com/dargmuesli/vio/commit/54545c0def3cc8dc3ec84cec07fa073a9fbed541))
* **package:** release scripts ([e1fbeb5](https://github.com/dargmuesli/vio/commit/e1fbeb5ff1a1ddd3610e2c3d2e492b6888eba1bc))

## [20.6.5](https://github.com/dargmuesli/vio/compare/20.6.4...20.6.5) (2026-02-09)

### Bug Fixes

* **test:** correct import path ([6eab10b](https://github.com/dargmuesli/vio/commit/6eab10b425180c71113c1631d91abb45e6cd0e7f))

## [20.6.4](https://github.com/dargmuesli/vio/compare/20.6.3...20.6.4) (2026-02-08)

### Bug Fixes

* **typescript:** correct import paths ([6604172](https://github.com/dargmuesli/vio/commit/66041726ddd1e5873a6b0c228fd4259a980cf49d))

## [20.6.3](https://github.com/dargmuesli/vio/compare/20.6.2...20.6.3) (2026-02-08)

### Bug Fixes

* **test:** correct import path ([119c4a9](https://github.com/dargmuesli/vio/commit/119c4a9487a94d02818ff75fcc2aaefe0feb8781))

## [20.6.2](https://github.com/dargmuesli/vio/compare/20.6.1...20.6.2) (2026-02-07)

### Bug Fixes

* **package:** correct node export ([4c84ad2](https://github.com/dargmuesli/vio/commit/4c84ad2859711ed2a2fb5ded69e68d3be4055203))

## [20.6.1](https://github.com/dargmuesli/vio/compare/20.6.0...20.6.1) (2026-02-05)

### Performance Improvements

* **sitemap:** enable zero runtime mode ([90dbcb6](https://github.com/dargmuesli/vio/commit/90dbcb6eb30ea493ff47fd6af94a19e43dea98dd))

## [20.6.0](https://github.com/dargmuesli/vio/compare/20.5.2...20.6.0) (2026-02-05)

### Features

* **date-time:** index to 0 for testing ([9bb674f](https://github.com/dargmuesli/vio/commit/9bb674fc6d6f36388ce0d2872ee2d29c8d446c86))

## [20.5.2](https://github.com/dargmuesli/vio/compare/20.5.1...20.5.2) (2026-02-03)

### Bug Fixes

* schedule release ([3e7a7a5](https://github.com/dargmuesli/vio/commit/3e7a7a584809e0e19c0afa4d23014e84928e173b))

## [20.5.1](https://github.com/dargmuesli/vio/compare/20.5.0...20.5.1) (2026-01-30)

### Bug Fixes

* **deps:** include nodemailer types in release ([fcf8dce](https://github.com/dargmuesli/vio/commit/fcf8dceac386173b5e5bbfa3bec09d348eab495b))

## [20.5.0](https://github.com/dargmuesli/vio/compare/20.4.0...20.5.0) (2026-01-30)

### Features

* **email:** add nodemailer ([f03d8c7](https://github.com/dargmuesli/vio/commit/f03d8c76ae33e21337a8dee76cc3da6047a8aae2))

## [20.4.0](https://github.com/dargmuesli/vio/compare/20.3.0...20.4.0) (2026-01-30)

### Features

* **turnstile:** add ([d39af2b](https://github.com/dargmuesli/vio/commit/d39af2b6d5830ae925fa9fc8e79d21b7681d05c3))

## [20.3.0](https://github.com/dargmuesli/vio/compare/20.2.0...20.3.0) (2026-01-30)

### Features

* **components:** add shared form input captcha component ([dbb483f](https://github.com/dargmuesli/vio/commit/dbb483f17e5786e51ce89490f6272cab739fb66f))
* **components:** migrate turnstile and contact form to vio ([b0fd70d](https://github.com/dargmuesli/vio/commit/b0fd70d6a850c4a7132e588eb7ad7e5970440a41))

## [20.2.0](https://github.com/dargmuesli/vio/compare/20.1.6...20.2.0) (2026-01-29)

### Features

* **components:** add loading indicator to form button ([b179dbe](https://github.com/dargmuesli/vio/commit/b179dbe277c4cb8c2a5676bc630ecec33b78eb4a))

## [20.1.6](https://github.com/dargmuesli/vio/compare/20.1.5...20.1.6) (2026-01-17)

### Bug Fixes

* schedule release ([7dedd9e](https://github.com/dargmuesli/vio/commit/7dedd9eff9bb04ff067fe52c762eec7644a978ea))

## [20.1.5](https://github.com/dargmuesli/vio/compare/20.1.4...20.1.5) (2026-01-06)

### Bug Fixes

* **deps:** unpin @nuxtjs/sitemap ([0fa0900](https://github.com/dargmuesli/vio/commit/0fa0900ef274e93a2c9e9cfd3ec2a2798fa4b955))

## [20.1.4](https://github.com/dargmuesli/vio/compare/20.1.3...20.1.4) (2026-01-02)

### Bug Fixes

* **nitro:** correct experimental async context availability ([66c81aa](https://github.com/dargmuesli/vio/commit/66c81aa76315a71380ede9f4b4e5efdc3007b659))

## [20.1.3](https://github.com/dargmuesli/vio/compare/20.1.2...20.1.3) (2025-12-26)

### Bug Fixes

* **deps:** pin nuxt-og-image to v5.1.12 ([cb34c21](https://github.com/dargmuesli/vio/commit/cb34c21ad6edf78120bd65259c71557bb0479343))

## [20.1.2](https://github.com/dargmuesli/vio/compare/20.1.1...20.1.2) (2025-12-20)

### Bug Fixes

* schedule release ([b8b730e](https://github.com/dargmuesli/vio/commit/b8b730e83100b597462486e978f65fe120e419a3))

## [20.1.1](https://github.com/dargmuesli/vio/compare/20.1.0...20.1.1) (2025-12-06)

### Bug Fixes

* schedule release ([503f8c6](https://github.com/dargmuesli/vio/commit/503f8c61cb2b93f216d0bcaee68a3df4a3aa5ec9))

## [20.1.0](https://github.com/dargmuesli/vio/compare/20.0.0...20.1.0) (2025-11-28)

### Features

* **composables:** add `useCopy` ([1d916ff](https://github.com/dargmuesli/vio/commit/1d916ffc6cb0494af22a27998aab1f4679673f1d))

## [20.0.0](https://github.com/dargmuesli/vio/compare/19.1.0...20.0.0) (2025-11-26)

### ⚠ BREAKING CHANGES

* **components:** merge time default
* **deps:** drop `sweetalert2`
* **deps:** replace `dayjs` with `Intl`

### Features

* **components:** separate time default ([9788594](https://github.com/dargmuesli/vio/commit/9788594ff58d88ecd335dc753ca4f63c6b5c1a1b))
* **composables:** add `useFromNow` ([26bf674](https://github.com/dargmuesli/vio/commit/26bf6744e49ed71ac0aea908b001621dbbbb6089))
* **deps:** drop `sweetalert2` ([326fb26](https://github.com/dargmuesli/vio/commit/326fb2618d72c8213269dc9e682523723293c12f))

### Bug Fixes

* **components:** use computed property forwarding for time ([f2906e8](https://github.com/dargmuesli/vio/commit/f2906e810aedfb7bbf4ce07037adb70f8b6c3539))
* correct layer imports ([da10e44](https://github.com/dargmuesli/vio/commit/da10e44bc48b323e4c97746f53174a3b0d47658d))
* revert "chore(lint): drop redundant `vue-i18n` configuration" ([43b5cec](https://github.com/dargmuesli/vio/commit/43b5cec8169830229d0dadc6663bda2afd63f1b8))
* **security:** revert removal of unsafe inline style source ([b647ff3](https://github.com/dargmuesli/vio/commit/b647ff35ba37076fe6ec841ccf5d51a553e8c7d5))

### Performance Improvements

* **deps:** replace `dayjs` with `Intl` ([98077dc](https://github.com/dargmuesli/vio/commit/98077dc72cf55755dafe72ec767d39d3e139e61a))

### Code Refactoring

* **components:** merge time default ([337638f](https://github.com/dargmuesli/vio/commit/337638f79c5c390e78b160e4bd7bde1505b544a9))

## [20.0.0-beta.8](https://github.com/dargmuesli/vio/compare/20.0.0-beta.7...20.0.0-beta.8) (2025-11-26)

### Features

* **composables:** add `useFromNow` ([26bf674](https://github.com/dargmuesli/vio/commit/26bf6744e49ed71ac0aea908b001621dbbbb6089))

## [20.0.0-beta.7](https://github.com/dargmuesli/vio/compare/20.0.0-beta.6...20.0.0-beta.7) (2025-11-26)

### Bug Fixes

* **components:** use computed property forwarding for time ([f2906e8](https://github.com/dargmuesli/vio/commit/f2906e810aedfb7bbf4ce07037adb70f8b6c3539))

## [20.0.0-beta.6](https://github.com/dargmuesli/vio/compare/20.0.0-beta.5...20.0.0-beta.6) (2025-11-26)

### ⚠ BREAKING CHANGES

* **components:** merge time default

### Code Refactoring

* **components:** merge time default ([337638f](https://github.com/dargmuesli/vio/commit/337638f79c5c390e78b160e4bd7bde1505b544a9))

## [20.0.0-beta.5](https://github.com/dargmuesli/vio/compare/20.0.0-beta.4...20.0.0-beta.5) (2025-11-25)

### Features

* **components:** separate time default ([9788594](https://github.com/dargmuesli/vio/commit/9788594ff58d88ecd335dc753ca4f63c6b5c1a1b))

## [20.0.0-beta.4](https://github.com/dargmuesli/vio/compare/20.0.0-beta.3...20.0.0-beta.4) (2025-11-25)

### Bug Fixes

* correct layer imports ([da10e44](https://github.com/dargmuesli/vio/commit/da10e44bc48b323e4c97746f53174a3b0d47658d))

## [20.0.0-beta.3](https://github.com/dargmuesli/vio/compare/20.0.0-beta.2...20.0.0-beta.3) (2025-11-25)

### Bug Fixes

* **security:** revert removal of unsafe inline style source ([b647ff3](https://github.com/dargmuesli/vio/commit/b647ff35ba37076fe6ec841ccf5d51a553e8c7d5))

## [20.0.0-beta.2](https://github.com/dargmuesli/vio/compare/20.0.0-beta.1...20.0.0-beta.2) (2025-11-25)

### ⚠ BREAKING CHANGES

* **deps:** drop `sweetalert2`

### Features

* **deps:** drop `sweetalert2` ([326fb26](https://github.com/dargmuesli/vio/commit/326fb2618d72c8213269dc9e682523723293c12f))
* **nitro:** enable experimental async context ([9b13ee0](https://github.com/dargmuesli/vio/commit/9b13ee049d8b16c864596e19c591e025f77291d9))
* **nitro:** reenable open api ([54b0e6e](https://github.com/dargmuesli/vio/commit/54b0e6ecf4e21f2b13e4057cffa16f1b286f8628))

### Bug Fixes

* schedule release ([c7b7e4e](https://github.com/dargmuesli/vio/commit/c7b7e4e1b635401fdce8308134499cf89a202ff5))

## [20.0.0-beta.1](https://github.com/dargmuesli/vio/compare/19.0.2...20.0.0-beta.1) (2025-11-12)

### ⚠ BREAKING CHANGES

* **deps:** replace `dayjs` with `Intl`

### Performance Improvements

* **deps:** replace `dayjs` with `Intl` ([98077dc](https://github.com/dargmuesli/vio/commit/98077dc72cf55755dafe72ec767d39d3e139e61a))

## [19.1.0](https://github.com/dargmuesli/vio/compare/19.0.3...19.1.0) (2025-11-25)

### Features

* **nitro:** enable experimental async context ([9b13ee0](https://github.com/dargmuesli/vio/commit/9b13ee049d8b16c864596e19c591e025f77291d9))
* **nitro:** reenable open api ([54b0e6e](https://github.com/dargmuesli/vio/commit/54b0e6ecf4e21f2b13e4057cffa16f1b286f8628))

## [19.0.3](https://github.com/dargmuesli/vio/compare/19.0.2...19.0.3) (2025-11-22)

### Bug Fixes

* schedule release ([c7b7e4e](https://github.com/dargmuesli/vio/commit/c7b7e4e1b635401fdce8308134499cf89a202ff5))

## [19.0.2](https://github.com/dargmuesli/vio/compare/19.0.1...19.0.2) (2025-11-12)

### Bug Fixes

* schedule release ([6604f1a](https://github.com/dargmuesli/vio/commit/6604f1a511e91a72e6efe30cb13b21f109c07cb4))

## [19.0.1](https://github.com/dargmuesli/vio/compare/19.0.0...19.0.1) (2025-11-06)

### Bug Fixes

* **ci:** permit id token write ([81ba2f4](https://github.com/dargmuesli/vio/commit/81ba2f4fa9006ecc7c048be696e0086ee0fda8e8))

## [19.0.0](https://github.com/dargmuesli/vio/compare/18.3.17...19.0.0) (2025-11-06)

### ⚠ BREAKING CHANGES

* major release

### Continuous Integration

* major release ([e3f52be](https://github.com/dargmuesli/vio/commit/e3f52be7b3112d0a886e87f458fd5ba9f25c2a60))

## [18.3.17](https://github.com/dargmuesli/vio/compare/18.3.16...18.3.17) (2025-11-01)

### Bug Fixes

* schedule release ([6493cf2](https://github.com/dargmuesli/vio/commit/6493cf2a04399c6acc8a8dd268d86cd96eb88fbc))

## [18.3.16](https://github.com/dargmuesli/vio/compare/18.3.15...18.3.16) (2025-10-18)

### Bug Fixes

* schedule release ([5e2a0a5](https://github.com/dargmuesli/vio/commit/5e2a0a5e4324ce06418ab1b57e1e5a71eb0ef0da))

## [18.3.15](https://github.com/dargmuesli/vio/compare/18.3.14...18.3.15) (2025-10-04)

### Bug Fixes

* schedule release ([cbda6ba](https://github.com/dargmuesli/vio/commit/cbda6ba3b7221202d62278f820591efb4c38e3f9))

## [18.3.14](https://github.com/dargmuesli/vio/compare/18.3.13...18.3.14) (2025-09-20)

### Bug Fixes

* schedule release ([56e098b](https://github.com/dargmuesli/vio/commit/56e098bac6a6a596b75fe94b661570ac6bedd93b))

## [18.3.13](https://github.com/dargmuesli/vio/compare/18.3.12...18.3.13) (2025-09-10)

### Bug Fixes

* revert "fix(deps): make @nuxtjs/i18n a peer dependency" ([0c331b7](https://github.com/dargmuesli/vio/commit/0c331b7df08fd5c3745564a49bcbd0904e18d650))

## [18.3.12](https://github.com/dargmuesli/vio/compare/18.3.11...18.3.12) (2025-09-09)

### Bug Fixes

* **deps:** update dependency @nuxtjs/i18n to v10.1.0 ([fd3d682](https://github.com/dargmuesli/vio/commit/fd3d682a738725f8f478880b5907613be079aa1c))

## [18.3.11](https://github.com/dargmuesli/vio/compare/18.3.10...18.3.11) (2025-09-09)

### Bug Fixes

* **deps:** make @nuxtjs/i18n a peer dependency ([e3f2594](https://github.com/dargmuesli/vio/commit/e3f2594445cf3a979e37fdd4d949e62f5638f3a8))

## [18.3.10](https://github.com/dargmuesli/vio/compare/18.3.9...18.3.10) (2025-09-05)

### Bug Fixes

* **deps:** broaden peer dependency ranges ([08b2c6c](https://github.com/dargmuesli/vio/commit/08b2c6c6d311c12d8a705fc7056759f6daacce55))

## [18.3.9](https://github.com/dargmuesli/vio/compare/18.3.8...18.3.9) (2025-08-23)

### Bug Fixes

* schedule release ([68a78c6](https://github.com/dargmuesli/vio/commit/68a78c64b38cf54e60e74683af1982003a8d2d13))

## [18.3.8](https://github.com/dargmuesli/vio/compare/18.3.7...18.3.8) (2025-08-15)

### Bug Fixes

* schedule release ([ba7ab98](https://github.com/dargmuesli/vio/commit/ba7ab987cad96deffa30f0a43f4c2667b3d2cad9))

## [18.3.7](https://github.com/dargmuesli/vio/compare/18.3.6...18.3.7) (2025-08-09)

### Bug Fixes

* schedule release ([538990a](https://github.com/dargmuesli/vio/commit/538990a7a25fefa6651348176530c9ffe68a9789))

## [18.3.6](https://github.com/dargmuesli/vio/compare/18.3.5...18.3.6) (2025-07-26)

### Bug Fixes

* schedule release ([789183d](https://github.com/dargmuesli/vio/commit/789183db42f8cbaa18fb4d5ced58c8425ebb23eb))

## [18.3.5](https://github.com/dargmuesli/vio/compare/18.3.4...18.3.5) (2025-07-17)

### Bug Fixes

* **composables:** correct i18n scope ([0967bc9](https://github.com/dargmuesli/vio/commit/0967bc998e01e91dca125406eeac4e1b6397ffa8))

## [18.3.4](https://github.com/dargmuesli/vio/compare/18.3.3...18.3.4) (2025-07-17)

### Bug Fixes

* schedule release ([eb2738a](https://github.com/dargmuesli/vio/commit/eb2738a8f47578661a46336dc239f89868a3d1bd))

## [18.3.3](https://github.com/dargmuesli/vio/compare/18.3.2...18.3.3) (2025-07-12)

### Bug Fixes

* schedule release ([2cc6b76](https://github.com/dargmuesli/vio/commit/2cc6b76683f9b54157c363a1b1f71b5f0b026247))

## [18.3.2](https://github.com/dargmuesli/vio/compare/18.3.1...18.3.2) (2025-07-05)

### Bug Fixes

* schedule release ([bedc3da](https://github.com/dargmuesli/vio/commit/bedc3da37817f91c61c51bfe8045728f588b497f))

## [18.3.1](https://github.com/dargmuesli/vio/compare/18.3.0...18.3.1) (2025-06-26)

### Bug Fixes

* schedule release ([f74401a](https://github.com/dargmuesli/vio/commit/f74401a0ff5151b88a493dd31e611966791f9c8f))

## [18.3.0](https://github.com/dargmuesli/vio/compare/18.2.8...18.3.0) (2025-06-23)

### Features

* **composables:** use id instead of route for loading indicator ([38ab102](https://github.com/dargmuesli/vio/commit/38ab102e6301b7e5c41885e244114ea5a883a7a4))

## [18.2.8](https://github.com/dargmuesli/vio/compare/18.2.7...18.2.8) (2025-06-21)

### Bug Fixes

* schedule release ([6550343](https://github.com/dargmuesli/vio/commit/65503439c3efbc596cefd995dcb5697e8b4bce56))

## [18.2.7](https://github.com/dargmuesli/vio/compare/18.2.6...18.2.7) (2025-06-11)

### Bug Fixes

* prefer `nitro.static` over `_generate` ([f8bcdaa](https://github.com/dargmuesli/vio/commit/f8bcdaa0ddbd41cc8c56b9d3909a334833a4719e))

## [18.2.6](https://github.com/dargmuesli/vio/compare/18.2.5...18.2.6) (2025-06-07)

### Bug Fixes

* schedule release ([15b0a10](https://github.com/dargmuesli/vio/commit/15b0a10f6597ce078a4cbd9fccae6eb7303660c3))

## [18.2.5](https://github.com/dargmuesli/vio/compare/18.2.4...18.2.5) (2025-05-24)

### Bug Fixes

* schedule release ([42667a1](https://github.com/dargmuesli/vio/commit/42667a1098c2710b1a503cfe68a9e5ead3b6c7e2))

## [18.2.4](https://github.com/dargmuesli/vio/compare/18.2.3...18.2.4) (2025-05-10)

### Bug Fixes

* schedule release ([28ae3f6](https://github.com/dargmuesli/vio/commit/28ae3f6d89fdb533127eddf6859359079c8b05e6))

## [18.2.3](https://github.com/dargmuesli/vio/compare/18.2.2...18.2.3) (2025-04-26)

### Bug Fixes

* schedule release ([53cbd5b](https://github.com/dargmuesli/vio/commit/53cbd5b460c4d49f4c29904915a459d06a47960a))

## [18.2.2](https://github.com/dargmuesli/vio/compare/18.2.1...18.2.2) (2025-04-12)

### Bug Fixes

* schedule release ([d7d4fd0](https://github.com/dargmuesli/vio/commit/d7d4fd0ab8190d3598d7db962c894da6389a1081))

## [18.2.1](https://github.com/dargmuesli/vio/compare/18.2.0...18.2.1) (2025-03-29)

### Bug Fixes

* schedule release ([8055037](https://github.com/dargmuesli/vio/commit/8055037305eb6c8cb85162c1a379ee3d7ef4b489))

## [18.2.0](https://github.com/dargmuesli/vio/compare/18.1.0...18.2.0) (2025-03-20)

### Features

* **site:** add url utility ([3c6fe0e](https://github.com/dargmuesli/vio/commit/3c6fe0e7faf4d85e1e9758e5e6ab128a5e88fff9))

## [18.1.0](https://github.com/dargmuesli/vio/compare/18.0.1...18.1.0) (2025-03-20)

### Features

* **node:** add environment variables ([4a995d0](https://github.com/dargmuesli/vio/commit/4a995d04fa3825e9090d5226b7056d914f819493))

## [18.0.1](https://github.com/dargmuesli/vio/compare/18.0.0...18.0.1) (2025-03-20)

### Bug Fixes

* **head:** drop deprecated composable ([9a58d66](https://github.com/dargmuesli/vio/commit/9a58d66db486e61e7b1bfbdc21cbc29e990884ac))

## [18.0.0](https://github.com/dargmuesli/vio/compare/17.0.4...18.0.0) (2025-03-20)

### ⚠ BREAKING CHANGES

* **nuxt:** refactor to compatibility version 4
* **privacy-policy:** change content defaults
* **nuxt:** upgrade to v3.16.0

### Features

* **nuxt:** refactor to compatibility version 4 ([c2476ad](https://github.com/dargmuesli/vio/commit/c2476ad4359659a95047ada50dab47fdb4d7a6db))
* **privacy-policy:** change content defaults ([84c99d6](https://github.com/dargmuesli/vio/commit/84c99d6bf8fb9e6456a56bbc6ba773a55c3e2c3e))

### Bug Fixes

* **page:** don't set head title in components ([10d4153](https://github.com/dargmuesli/vio/commit/10d4153bcbd83cb12a6cc248ae64672397d2b47e))
* **security:** correct csp array for frame source ([a37e795](https://github.com/dargmuesli/vio/commit/a37e79565ac16c91b413150562b622c1e67d7209))

### Code Refactoring

* **nuxt:** upgrade to v3.16.0 ([f24ef42](https://github.com/dargmuesli/vio/commit/f24ef42d0c02944b9490bce9e70a9a8888cbcc42))

## [17.0.4](https://github.com/dargmuesli/vio/compare/17.0.3...17.0.4) (2025-03-15)

### Bug Fixes

* schedule release ([14f7b0d](https://github.com/dargmuesli/vio/commit/14f7b0de9ad0756e6ba5a9a5302a911d578ba5c6))

## [17.0.3](https://github.com/dargmuesli/vio/compare/17.0.2...17.0.3) (2025-03-08)

### Bug Fixes

* schedule release ([18fac3d](https://github.com/dargmuesli/vio/commit/18fac3d425390298ea2dc8ab21c1b00cc6850cb0))

## [17.0.2](https://github.com/dargmuesli/vio/compare/17.0.1...17.0.2) (2025-02-25)

### Bug Fixes

* **style:** correct source ([7f79ad4](https://github.com/dargmuesli/vio/commit/7f79ad42455cd8cde153d7b1d85a3c9c6ba7c63f))
* **style:** reference root in child layer ([f33aaa7](https://github.com/dargmuesli/vio/commit/f33aaa7e298e5d283634e9b84db7bccad0068fdd))

## [17.0.2-beta.2](https://github.com/dargmuesli/vio/compare/17.0.2-beta.1...17.0.2-beta.2) (2025-02-25)

### Bug Fixes

* **style:** correct source ([7f79ad4](https://github.com/dargmuesli/vio/commit/7f79ad42455cd8cde153d7b1d85a3c9c6ba7c63f))

## [17.0.2-beta.1](https://github.com/dargmuesli/vio/compare/17.0.1...17.0.2-beta.1) (2025-02-24)

### Bug Fixes

* **style:** reference root in child layer ([f33aaa7](https://github.com/dargmuesli/vio/commit/f33aaa7e298e5d283634e9b84db7bccad0068fdd))

## [17.0.1](https://github.com/dargmuesli/vio/compare/17.0.0...17.0.1) (2025-02-24)

### Bug Fixes

* **style:** specify source ([c667459](https://github.com/dargmuesli/vio/commit/c667459013a53ca4260938f695395b81fc00e7d2))

## [17.0.0](https://github.com/dargmuesli/vio/compare/16.0.5...17.0.0) (2025-02-18)

### ⚠ BREAKING CHANGES

* **release:** beta (#287)

### Miscellaneous Chores

* **release:** beta ([#287](https://github.com/dargmuesli/vio/issues/287)) ([b20300d](https://github.com/dargmuesli/vio/commit/b20300d7493bd3917e5372c0c8fcbfbdd053ecc9)), closes [#274](https://github.com/dargmuesli/vio/issues/274)

## [17.0.0-beta.5](https://github.com/dargmuesli/vio/compare/17.0.0-beta.4...17.0.0-beta.5) (2025-02-18)

### Bug Fixes

* **nuxt:** load style relative to layer ([f4092cf](https://github.com/dargmuesli/vio/commit/f4092cfe5ea7ac7b35400d26dd8844e471adf02f))

## [17.0.0-beta.4](https://github.com/dargmuesli/vio/compare/17.0.0-beta.3...17.0.0-beta.4) (2025-02-18)

### Features

* **style:** rename stylesheet to `vio.css` ([494faa5](https://github.com/dargmuesli/vio/commit/494faa505da4116e9d3e9ce4b2cb39860917b802))

## [17.0.0-beta.3](https://github.com/dargmuesli/vio/compare/17.0.0-beta.2...17.0.0-beta.3) (2025-02-18)

### Bug Fixes

* **style:** add custom dark variant ([daa371c](https://github.com/dargmuesli/vio/commit/daa371c2686254a9772b1267660b40cebf10a72e))

## [17.0.0-beta.2](https://github.com/dargmuesli/vio/compare/17.0.0-beta.1...17.0.0-beta.2) (2025-02-18)

### Bug Fixes

* **package:** use `@tailwindcss/vite` as normal dependency ([d86d729](https://github.com/dargmuesli/vio/commit/d86d729db23a009e120004235efb9387eea67287))

## [17.0.0-beta.1](https://github.com/dargmuesli/vio/compare/16.0.5...17.0.0-beta.1) (2025-02-18)

### ⚠ BREAKING CHANGES

* **deps:** update dependency tailwindcss to v4 (#274)

### Miscellaneous Chores

* **deps:** update dependency tailwindcss to v4 ([#274](https://github.com/dargmuesli/vio/issues/274)) ([53db15e](https://github.com/dargmuesli/vio/commit/53db15e9adc1ff4a83ebc8944c54d73cbffa000c))

## [16.0.5](https://github.com/dargmuesli/vio/compare/16.0.4...16.0.5) (2025-02-15)

### Bug Fixes

* schedule release ([7d13ef6](https://github.com/dargmuesli/vio/commit/7d13ef60680a7641318715f3b1cce775812cd4dd))

## [16.0.4](https://github.com/dargmuesli/vio/compare/16.0.3...16.0.4) (2025-02-01)

### Bug Fixes

* schedule release ([baa639c](https://github.com/dargmuesli/vio/commit/baa639ca35d6cc5364cfcd31250c68cfc862cee0))

## [16.0.3](https://github.com/dargmuesli/vio/compare/16.0.2...16.0.3) (2025-01-25)

### Bug Fixes

* schedule release ([66ee331](https://github.com/dargmuesli/vio/commit/66ee33192e300d83ebe3100dfada40a16ac1e293))

## [16.0.2](https://github.com/dargmuesli/vio/compare/16.0.1...16.0.2) (2025-01-14)

### Bug Fixes

* **security:** add frame source for google service worker ([#268](https://github.com/dargmuesli/vio/issues/268)) ([1ac4381](https://github.com/dargmuesli/vio/commit/1ac438142d14e1af3a78eb7b4d63cc95ad62ad96))

## [16.0.1](https://github.com/dargmuesli/vio/compare/16.0.0...16.0.1) (2025-01-14)

### Bug Fixes

* **deps:** pin @nuxtjs/tailwindcss to v6.12.2 ([#266](https://github.com/dargmuesli/vio/issues/266)) ([ec741a3](https://github.com/dargmuesli/vio/commit/ec741a30f1878d6b633cbb207d27fb86570deeb0)), closes [#261](https://github.com/dargmuesli/vio/issues/261)

## [16.0.0](https://github.com/dargmuesli/vio/compare/15.1.1...16.0.0) (2025-01-13)

### ⚠ BREAKING CHANGES

* beta (#265)

### Features

* beta ([#265](https://github.com/dargmuesli/vio/issues/265)) ([a589b24](https://github.com/dargmuesli/vio/commit/a589b24b22038a1d1a3a2d84e3fe85903360c3fd))

### Bug Fixes

* schedule release ([b41ec35](https://github.com/dargmuesli/vio/commit/b41ec35e2343e8936f9b5dd53619ceb37b1a4e63))

## [16.0.0-beta.1](https://github.com/dargmuesli/vio/compare/15.1.1...16.0.0-beta.1) (2025-01-13)

### ⚠ BREAKING CHANGES

* **style:** extract components

### Features

* **style:** extract components ([fe91e44](https://github.com/dargmuesli/vio/commit/fe91e447ee343e744a8fe61c121bb8e29a4e0312))

## [15.1.1](https://github.com/dargmuesli/vio/compare/15.1.0...15.1.1) (2025-01-04)

### Bug Fixes

* schedule release ([b0177ac](https://github.com/dargmuesli/vio/commit/b0177ac5de2b88ec0fc2afc26851eabff84679e4))

## [15.1.0](https://github.com/dargmuesli/vio/compare/15.0.4...15.1.0) (2024-12-28)

### Features

* **constants:** add cookie control consent cookie name ([#259](https://github.com/dargmuesli/vio/issues/259)) ([7b9d503](https://github.com/dargmuesli/vio/commit/7b9d50354d6ed81df145b98189b05ea74078e1cf))

## [15.0.4](https://github.com/dargmuesli/vio/compare/15.0.3...15.0.4) (2024-12-18)

### Bug Fixes

* **security:** make frame source more flexible for development ([#258](https://github.com/dargmuesli/vio/issues/258)) ([b1860c2](https://github.com/dargmuesli/vio/commit/b1860c27149827be065b657d1d38b5f30eec4656))

## [15.0.3](https://github.com/dargmuesli/vio/compare/15.0.2...15.0.3) (2024-12-18)

### Bug Fixes

* **security:** disable trusted types requirement ([#257](https://github.com/dargmuesli/vio/issues/257)) ([05ed980](https://github.com/dargmuesli/vio/commit/05ed9807533f4da990da070a978a1cc635094590))

## [15.0.2](https://github.com/dargmuesli/vio/compare/15.0.1...15.0.2) (2024-12-18)

### Bug Fixes

* **security:** correct trusted type requirement ([2552e89](https://github.com/dargmuesli/vio/commit/2552e893401077d5c4a53541c47e1827d1bdf9e6))

## [15.0.1](https://github.com/dargmuesli/vio/compare/15.0.0...15.0.1) (2024-12-10)

### Bug Fixes

* **i18n:** correct package export ([87b5c30](https://github.com/dargmuesli/vio/commit/87b5c30ed5a4803e2f78b2733a589dbe13bd8d42))

## [15.0.0](https://github.com/dargmuesli/vio/compare/14.1.3...15.0.0) (2024-12-10)

### ⚠ BREAKING CHANGES

* **i18n:** migrate to v9

### Code Refactoring

* **i18n:** migrate to v9 ([df40f67](https://github.com/dargmuesli/vio/commit/df40f67a2819974cc28a3143a4bf9c278ae1b1ab))

## [14.1.3](https://github.com/dargmuesli/vio/compare/14.1.2...14.1.3) (2024-12-07)

### Bug Fixes

* schedule release ([78fc5b9](https://github.com/dargmuesli/vio/commit/78fc5b9c33ccc68108321ad76a50690dbfe21fab))

## [14.1.2](https://github.com/dargmuesli/vio/compare/14.1.1...14.1.2) (2024-11-28)

### Bug Fixes

* **lint:** remove two rule customizations ([eac1e21](https://github.com/dargmuesli/vio/commit/eac1e211de79aeac01f87ea6e180f88bf2489e03))

## [14.1.2-beta.1](https://github.com/dargmuesli/vio/compare/14.1.1...14.1.2-beta.1) (2024-11-28)

### Bug Fixes

* **lint:** remove two rule customizations ([eac1e21](https://github.com/dargmuesli/vio/commit/eac1e211de79aeac01f87ea6e180f88bf2489e03))

## [14.1.1](https://github.com/dargmuesli/vio/compare/14.1.0...14.1.1) (2024-11-28)

### Bug Fixes

* schedule release ([cfac51f](https://github.com/dargmuesli/vio/commit/cfac51fdda1b63cc3a29c157bbbb0558aa322f79))

## [14.1.0](https://github.com/dargmuesli/vio/compare/14.0.11...14.1.0) (2024-11-19)

### Features

* **security:** require trusted types for script ([8789984](https://github.com/dargmuesli/vio/commit/8789984eda1b129c609a92b53d55f9dfe4c160e2))

### Bug Fixes

* **nuxt:** disable open api ([6b4adab](https://github.com/dargmuesli/vio/commit/6b4adabadc21a525bc318b38f8bc474153ae4370))

## [14.0.11](https://github.com/dargmuesli/vio/compare/14.0.10...14.0.11) (2024-11-19)

### Bug Fixes

* schedule release ([84eebcb](https://github.com/dargmuesli/vio/commit/84eebcbb513780910fcb960baa1f012625fc0d6b))

## [14.0.10](https://github.com/dargmuesli/vio/compare/14.0.9...14.0.10) (2024-11-18)

### Bug Fixes

* schedule release ([ea81f95](https://github.com/dargmuesli/vio/commit/ea81f9525cece42986f6a37f72dfbff0dc295a14))

## [14.0.9](https://github.com/dargmuesli/vio/compare/14.0.8...14.0.9) (2024-11-09)

### Bug Fixes

* schedule release ([fdbccce](https://github.com/dargmuesli/vio/commit/fdbccceda346ce86c57728309cff776b75e991d6))

## [14.0.8](https://github.com/dargmuesli/vio/compare/14.0.7...14.0.8) (2024-10-26)

### Bug Fixes

* schedule release ([5028c88](https://github.com/dargmuesli/vio/commit/5028c88ac9dd1edd1848aa0de68e1d2352f10800))

## [14.0.7](https://github.com/dargmuesli/vio/compare/14.0.6...14.0.7) (2024-10-13)

### Bug Fixes

* **security:** correct content security policy for cloudflare ([0a9ed39](https://github.com/dargmuesli/vio/commit/0a9ed390ce138e20fc6b0fd0f811a373d7d57683))
* **timezone:** correct getter ([6834015](https://github.com/dargmuesli/vio/commit/683401551f2bb3d5886730a0754b65eb78e711cc))

## [14.0.6](https://github.com/dargmuesli/vio/compare/14.0.5...14.0.6) (2024-10-12)

### Bug Fixes

* schedule release ([1168b8b](https://github.com/dargmuesli/vio/commit/1168b8b74ba6cf25c7c11caa030b967bc78ff5e8))

## [14.0.5](https://github.com/dargmuesli/vio/compare/14.0.4...14.0.5) (2024-09-29)

### Bug Fixes

* **deps:** use `@urql/vue` as normal dependency ([94fbf65](https://github.com/dargmuesli/vio/commit/94fbf650065fd7e7b142c0080efb8239138d8d7a))

## [14.0.4](https://github.com/dargmuesli/vio/compare/14.0.3...14.0.4) (2024-09-29)

### Bug Fixes

* **deps:** use jiti as normal dependency ([78f24aa](https://github.com/dargmuesli/vio/commit/78f24aa2a49309fd690eb13ae8f2fffa9b0cf7d1))

## [14.0.3](https://github.com/dargmuesli/vio/compare/14.0.2...14.0.3) (2024-09-29)

### Bug Fixes

* schedule release ([e13b7c7](https://github.com/dargmuesli/vio/commit/e13b7c78ce8ea6ded193d468de724991db9e9464))

## [14.0.2](https://github.com/dargmuesli/vio/compare/14.0.1...14.0.2) (2024-09-29)

### Bug Fixes

* **gtag:** correct initialization update ([2a5b6b1](https://github.com/dargmuesli/vio/commit/2a5b6b1b446230546693f8a3f2b4203eb8ee5137))

## [14.0.1](https://github.com/dargmuesli/vio/compare/14.0.0...14.0.1) (2024-09-28)

### Bug Fixes

* schedule release ([7b41e26](https://github.com/dargmuesli/vio/commit/7b41e269e7c94137402b0ff11714ba6b1345b484))

## [14.0.0](https://github.com/dargmuesli/vio/compare/13.3.0...14.0.0) (2024-09-19)

### ⚠ BREAKING CHANGES

* **strapi:** adapt new api structure

### Features

* **strapi:** adapt new api structure ([87f1b9c](https://github.com/dargmuesli/vio/commit/87f1b9c99932e30f30c2a13953c21fd28413ba46))

## [13.3.0](https://github.com/dargmuesli/vio/compare/13.2.8...13.3.0) (2024-09-13)

### Features

* **polyfills:** reenable ([d6f481f](https://github.com/dargmuesli/vio/commit/d6f481fe0cd740740ccde193202af403a8099eda))

## [13.2.8](https://github.com/dargmuesli/vio/compare/13.2.7...13.2.8) (2024-09-13)

### Bug Fixes

* **playground:** add missing button type ([548dad3](https://github.com/dargmuesli/vio/commit/548dad34fa033f6e61f5cf756bb2339f577b48cb))

## [13.2.7](https://github.com/dargmuesli/vio/compare/13.2.6...13.2.7) (2024-08-31)

### Bug Fixes

* schedule release ([2ccc581](https://github.com/dargmuesli/vio/commit/2ccc581e7434475e6778d50e44abcdd5a191bbaa))

## [13.2.6](https://github.com/dargmuesli/vio/compare/13.2.5...13.2.6) (2024-08-23)

### Bug Fixes

* **dayjs:** declare plugin type ([bbdea3e](https://github.com/dargmuesli/vio/commit/bbdea3eac2d641af559f9d748fda7cc3014496b1))

## [13.2.5](https://github.com/dargmuesli/vio/compare/13.2.4...13.2.5) (2024-08-17)

### Bug Fixes

* schedule release ([713b772](https://github.com/dargmuesli/vio/commit/713b772a0f2b25cf17947392771a9e33c4029476))

## [13.2.4](https://github.com/dargmuesli/vio/compare/13.2.3...13.2.4) (2024-08-07)

### Bug Fixes

* schedule release ([cd7d4a9](https://github.com/dargmuesli/vio/commit/cd7d4a9f3b91c4bea46efad357b1b166bf4e6717))

## [13.2.3](https://github.com/dargmuesli/vio/compare/13.2.2...13.2.3) (2024-08-03)

### Bug Fixes

* schedule release ([74e24dc](https://github.com/dargmuesli/vio/commit/74e24dc46e35b9b5891d5fdb1dc80a85d00c3830))

## [13.2.2](https://github.com/dargmuesli/vio/compare/13.2.1...13.2.2) (2024-07-20)

### Bug Fixes

* schedule release ([1b4ca38](https://github.com/dargmuesli/vio/commit/1b4ca38edfb0d0da110bc0e72fdd41d19ace8876))

## [13.2.1](https://github.com/dargmuesli/vio/compare/13.2.0...13.2.1) (2024-07-07)

### Bug Fixes

* **seo:** correct title hydration ([c647b57](https://github.com/dargmuesli/vio/commit/c647b57567534dce84f2c8be580824332cdda4e6))
* **seo:** let title change client side ([c3d5b49](https://github.com/dargmuesli/vio/commit/c3d5b491d12cc039d3b6f837dc0ca3d3fe83c190))

## [13.2.0](https://github.com/dargmuesli/vio/compare/13.1.21...13.2.0) (2024-07-06)

### Features

* **button:** expose optional mouse event ([1f2ad91](https://github.com/dargmuesli/vio/commit/1f2ad91afa25dbf18fa26ae9bed1969472bea4e3))

### Bug Fixes

* **csp:** allow frame ancestor `self` in development ([2f4c4bc](https://github.com/dargmuesli/vio/commit/2f4c4bc2bbb5e9ef70a5d2727876e19fe697a008))

## [13.1.21](https://github.com/dargmuesli/vio/compare/13.1.20...13.1.21) (2024-07-05)

### Bug Fixes

* **csp:** correct devtools frame path ([7e62502](https://github.com/dargmuesli/vio/commit/7e62502c2f6c9715fa8d4bfed52191e2b33f8e92))

## [13.1.20](https://github.com/dargmuesli/vio/compare/13.1.19...13.1.20) (2024-07-05)

### Bug Fixes

* **breadcrumb:** use path only for current item ([a321c07](https://github.com/dargmuesli/vio/commit/a321c070d5ac404db379fa111884192cea188240))

## [13.1.19](https://github.com/dargmuesli/vio/compare/13.1.18...13.1.19) (2024-07-05)

### Bug Fixes

* **breadcrumbs:** link current page ([fe1c76b](https://github.com/dargmuesli/vio/commit/fe1c76bb121e4c5af6b0915727ead7629f9ee67f))
* **csp:** correct protocol ([0bea54f](https://github.com/dargmuesli/vio/commit/0bea54fd71f08e2fe4b00fe0f8555cdad8b9a651))

## [13.1.18](https://github.com/dargmuesli/vio/compare/13.1.17...13.1.18) (2024-07-05)

### Performance Improvements

* **csp:** simplify `connect-src` ([916ef66](https://github.com/dargmuesli/vio/commit/916ef6657a058aad8702ba13de935313fc7f3735))

## [13.1.17](https://github.com/dargmuesli/vio/compare/13.1.16...13.1.17) (2024-07-05)

### Bug Fixes

* **package:** don't export e2e specs ([48ea2a9](https://github.com/dargmuesli/vio/commit/48ea2a9bdba163e2ed332166482778efa8ee0843))

## [13.1.16](https://github.com/dargmuesli/vio/compare/13.1.15...13.1.16) (2024-07-05)

### Bug Fixes

* **csp:** support cloudflare email abfuscation ([601dc75](https://github.com/dargmuesli/vio/commit/601dc75f28e08d5aa6c3eff7b562bd10b73c45f4))

## [13.1.15](https://github.com/dargmuesli/vio/compare/13.1.14...13.1.15) (2024-07-04)

### Bug Fixes

* schedule release ([ef59081](https://github.com/dargmuesli/vio/commit/ef59081bf432f4e64e57dc69a1e120be526792e7))

## [13.1.14](https://github.com/dargmuesli/vio/compare/13.1.13...13.1.14) (2024-07-03)

### Bug Fixes

* **security:** export cleanup csp function ([852418f](https://github.com/dargmuesli/vio/commit/852418f1db4611179983841628b4229b2abc07ab))

## [13.1.13](https://github.com/dargmuesli/vio/compare/13.1.12...13.1.13) (2024-07-03)

### Bug Fixes

* **nuxt:** use http in stack ([129de7b](https://github.com/dargmuesli/vio/commit/129de7b46c92f198a246d09891cad16cfc005057))
* **types:** add `CollectionItem` ([bb181c1](https://github.com/dargmuesli/vio/commit/bb181c13635c38ad8f32b7428da502a5521bc9ae))

## [13.1.12](https://github.com/dargmuesli/vio/compare/13.1.11...13.1.12) (2024-07-02)

### Bug Fixes

* **sentry:** correct csp url ([1aba1af](https://github.com/dargmuesli/vio/commit/1aba1af5029e023cf558d98c80b3eba7bb633c94))

## [13.1.11](https://github.com/dargmuesli/vio/compare/13.1.10...13.1.11) (2024-07-02)

### Bug Fixes

* **csp:** allow unsafe inline styles ([02d6f11](https://github.com/dargmuesli/vio/commit/02d6f113d9af5fcbf434ee9ef0a58fa7c7c0ac88))

## [13.1.10](https://github.com/dargmuesli/vio/compare/13.1.9...13.1.10) (2024-06-29)

### Bug Fixes

* **ci:** correct action version ([8ebff0b](https://github.com/dargmuesli/vio/commit/8ebff0bc8f427cf567cba7b062c4d85fe9b9758a))

## [13.1.9](https://github.com/dargmuesli/vio/compare/13.1.8...13.1.9) (2024-06-28)

### Bug Fixes

* **polyfill:** remove ([fa8af11](https://github.com/dargmuesli/vio/commit/fa8af110efc38f5a373474f2f127dd58a4a1b589))

## [13.1.8](https://github.com/dargmuesli/vio/compare/13.1.7...13.1.8) (2024-06-28)

### Bug Fixes

* **timezone:** use h3's request ip ([b8cc5eb](https://github.com/dargmuesli/vio/commit/b8cc5eb0d5983b8c241b2a9c56d1cb9958627aed))

## [13.1.7](https://github.com/dargmuesli/vio/compare/13.1.6...13.1.7) (2024-06-27)

### Bug Fixes

* **timezone:** log real ip header ([052d7e4](https://github.com/dargmuesli/vio/commit/052d7e46f7ce6f597eeca7458d8c20c95fa73f91))

## [13.1.6](https://github.com/dargmuesli/vio/compare/13.1.5...13.1.6) (2024-06-23)

### Bug Fixes

* schedule release ([51b9697](https://github.com/dargmuesli/vio/commit/51b9697ba0365a7dc8b9ece9182139b8631b047f))

## [13.1.5](https://github.com/dargmuesli/vio/compare/13.1.4...13.1.5) (2024-06-17)

### Bug Fixes

* **lint:** don't check browser compatibility for server only content ([4a23e0d](https://github.com/dargmuesli/vio/commit/4a23e0d5f3ce45b8c10faecbf4142da7fbc031f7))

## [13.1.4](https://github.com/dargmuesli/vio/compare/13.1.3...13.1.4) (2024-06-17)

### Bug Fixes

* schedule release ([349df63](https://github.com/dargmuesli/vio/commit/349df63e3eaeaa306a8708eaac3cfeb7d3189178))

## [13.1.3](https://github.com/dargmuesli/vio/compare/13.1.2...13.1.3) (2024-06-17)

### Bug Fixes

* **playwright:** use relative import for configuration ([c691233](https://github.com/dargmuesli/vio/commit/c6912338652572c6d8fde8d564d568dfe1482279))

## [13.1.2](https://github.com/dargmuesli/vio/compare/13.1.1...13.1.2) (2024-06-17)

### Bug Fixes

* **test:** detach import path from source ([d13abf1](https://github.com/dargmuesli/vio/commit/d13abf1920a3e590d1b33ed94560f84adec2bbfc))

## [13.1.1](https://github.com/dargmuesli/vio/compare/13.1.0...13.1.1) (2024-06-17)

### Bug Fixes

* **package:** export typescript configuration for tests ([d53d3d5](https://github.com/dargmuesli/vio/commit/d53d3d56ec1eb409cf80d0c15f9c55ab3d57cdee))

## [13.1.0](https://github.com/dargmuesli/vio/compare/13.0.0...13.1.0) (2024-06-17)

### Features

* **tests:** release separately ([e70edc8](https://github.com/dargmuesli/vio/commit/e70edc804862f180e293cd0636501d6e1c0cae3b))

## [13.0.0](https://github.com/dargmuesli/vio/compare/12.1.1...13.0.0) (2024-06-16)

### ⚠ BREAKING CHANGES

* **nuxt:** enable ssl

### Features

* **nuxt:** enable ssl ([c4dac17](https://github.com/dargmuesli/vio/commit/c4dac1746b20ec032f3ae38d15dc76beac9c0b97))

## [12.1.1](https://github.com/dargmuesli/vio/compare/12.1.0...12.1.1) (2024-06-16)


### Bug Fixes

* **deps:** use vue-tsc as normal dependency ([18bb353](https://github.com/dargmuesli/vio/commit/18bb353532df4d74b908a063dd47e8fd2477cbb5))

## [12.1.0](https://github.com/dargmuesli/vio/compare/12.0.7...12.1.0) (2024-06-16)


### Features

* **a11y:** add route announcer ([c71bac2](https://github.com/dargmuesli/vio/commit/c71bac206efe62114882adf76d22aa5dae83f238))

## [12.0.7](https://github.com/dargmuesli/vio/compare/12.0.6...12.0.7) (2024-06-12)


### Bug Fixes

* **deps:** use @eslint/compat as normal dependency ([b6d132d](https://github.com/dargmuesli/vio/commit/b6d132d657e08e4d17dd065998666e78e28859cf))

## [12.0.6](https://github.com/dargmuesli/vio/compare/12.0.5...12.0.6) (2024-06-12)


### Bug Fixes

* **csp:** allow frame source for pinia in development ([c667785](https://github.com/dargmuesli/vio/commit/c667785d81127d04e1666d9d7e82374268899f47))

## [12.0.5](https://github.com/dargmuesli/vio/compare/12.0.4...12.0.5) (2024-06-01)


### Bug Fixes

* schedule release ([75d8252](https://github.com/dargmuesli/vio/commit/75d8252b8cb4262d2888bc99e2094c6373e0e839))

## [12.0.4](https://github.com/dargmuesli/vio/compare/12.0.3...12.0.4) (2024-05-20)


### Bug Fixes

* **networking:** allow build-time access ([c47bedb](https://github.com/dargmuesli/vio/commit/c47bedbd444b9dcf6494c6e487375f44fde2a54c))

## [12.0.3](https://github.com/dargmuesli/vio/compare/12.0.2...12.0.3) (2024-05-18)


### Bug Fixes

* **site:** correct url ([d8b5f10](https://github.com/dargmuesli/vio/commit/d8b5f107bb5532dba56b51fe713e459d1fdeab42))

## [12.0.2](https://github.com/dargmuesli/vio/compare/12.0.1...12.0.2) (2024-05-17)


### Bug Fixes

* **playwright:** ignore https errors ([d795207](https://github.com/dargmuesli/vio/commit/d795207861a551b4b168d901c5d748ee3c4bf6fa))

## [12.0.1](https://github.com/dargmuesli/vio/compare/12.0.0...12.0.1) (2024-05-17)


### Bug Fixes

* **headers:** correct app configuration typing ([a749669](https://github.com/dargmuesli/vio/commit/a749669c5181cd40f664a1d2a0ae6561bab6099b))

## [12.0.0](https://github.com/dargmuesli/vio/compare/11.2.6...12.0.0) (2024-05-16)


### ⚠ BREAKING CHANGES

* **headers:** migrate to runtime configuration

### Features

* **headers:** migrate to runtime configuration ([638fd02](https://github.com/dargmuesli/vio/commit/638fd0249e3dd1264d36d0b500bebe8262d38cdb))
* **headers:** split between build- and runtime ([184f45e](https://github.com/dargmuesli/vio/commit/184f45e698cbde5771a38cd03e200b036466b08f))
* **timezone:** rewrite ([a50ff56](https://github.com/dargmuesli/vio/commit/a50ff56b346638faaf34227bfadee11c98134ed0))


### Bug Fixes

* **headers:** revert to build time configuration ([e0e7672](https://github.com/dargmuesli/vio/commit/e0e767261d9e65e0150254e490e289b34eead4d0))

## [11.2.6](https://github.com/dargmuesli/vio/compare/11.2.5...11.2.6) (2024-05-15)


### Bug Fixes

* schedule release ([7be3ad3](https://github.com/dargmuesli/vio/commit/7be3ad363aa74b6e44d62ff42be6161f9033a6db))

## [11.2.5](https://github.com/dargmuesli/vio/compare/11.2.4...11.2.5) (2024-05-12)


### Bug Fixes

* schedule release ([dd47f6b](https://github.com/dargmuesli/vio/commit/dd47f6b923583343d4531c921852796998ab21b5))

## [11.2.4](https://github.com/dargmuesli/vio/compare/11.2.3...11.2.4) (2024-05-11)


### Bug Fixes

* schedule release ([01ebb66](https://github.com/dargmuesli/vio/commit/01ebb6606114fa7169e5f62b2333d0c4fe4508b2))

## [11.2.3](https://github.com/dargmuesli/vio/compare/11.2.2...11.2.3) (2024-05-03)


### Bug Fixes

* **deps:** correct versions ([5a818e1](https://github.com/dargmuesli/vio/commit/5a818e1d73dd9c8fa9d289d142e50d882fa00777))
* revert "test(meta): update url paths" ([a3c729b](https://github.com/dargmuesli/vio/commit/a3c729b17b44c45ee71c5d50d48f20f923fd913f))

## [11.2.2](https://github.com/dargmuesli/vio/compare/11.2.1...11.2.2) (2024-05-02)


### Bug Fixes

* **vite:** do not optimize dependencies ([46a56b5](https://github.com/dargmuesli/vio/commit/46a56b504035d2ba1d6c26281ada1b6bdb4311e9))

## [11.2.1](https://github.com/dargmuesli/vio/compare/11.2.0...11.2.1) (2024-04-27)


### Bug Fixes

* schedule release ([f73acbb](https://github.com/dargmuesli/vio/commit/f73acbbd158a9eba5282fa527cd53328c0da90d2))

## [11.2.0](https://github.com/dargmuesli/vio/compare/11.1.1...11.2.0) (2024-04-15)


### Features

* **deps:** provide for eslint ([ce2739f](https://github.com/dargmuesli/vio/commit/ce2739ffad785c8c8a23bd6974f44afd41c09630))


### Bug Fixes

* **types:** correct backend error ([634beb8](https://github.com/dargmuesli/vio/commit/634beb87ec6254a680769a9a78ec4053169d8951))

## [11.1.1](https://github.com/dargmuesli/vio/compare/11.1.0...11.1.1) (2024-04-15)


### Bug Fixes

* **package:** correct linting configuration export ([2466483](https://github.com/dargmuesli/vio/commit/24664831d7d667244298e62cf757c9629b47533b))

## [11.1.0](https://github.com/dargmuesli/vio/compare/11.0.2...11.1.0) (2024-04-15)


### Features

* **lint:** export eslint configuration ([9be03df](https://github.com/dargmuesli/vio/commit/9be03dfbe031e2ce90be950f783752181f0cd318))

## [11.0.2](https://github.com/dargmuesli/vio/compare/11.0.1...11.0.2) (2024-04-13)


### Bug Fixes

* schedule release ([8c17e8b](https://github.com/dargmuesli/vio/commit/8c17e8b55965a5254150fd0c354a4ec0ccfd539b))

## [11.0.1](https://github.com/dargmuesli/vio/compare/11.0.0...11.0.1) (2024-03-30)


### Bug Fixes

* schedule release ([d35b7cd](https://github.com/dargmuesli/vio/commit/d35b7cdcc542246cc56b54db492744da6013a9af))

## [11.0.0](https://github.com/dargmuesli/vio/compare/10.3.0...11.0.0) (2024-03-20)


### ⚠ BREAKING CHANGES

* **head:** remove duplicate
* **tailwind:** remove custom utilities

### Features

* **head:** remove duplicate ([d1f4505](https://github.com/dargmuesli/vio/commit/d1f450509d6afa895f3a4681e7a2056c26b463b4))
* **site-config:** remove url ([102a962](https://github.com/dargmuesli/vio/commit/102a962785a263b3c7836c4b2d623e3bc84ef4c5))
* **tailwind:** remove custom utilities ([25f08a2](https://github.com/dargmuesli/vio/commit/25f08a281ddeea2ba949fff8228d72d8b2fea8f3))


### Bug Fixes

* **head:** simplify seo description ([70687fb](https://github.com/dargmuesli/vio/commit/70687fbbf7892edba4abecc124916c26b8365eb9))
* revert "feat(site-config): remove url" ([22a0f92](https://github.com/dargmuesli/vio/commit/22a0f92253261758cf6a383f8fc7f1fcbeb67f29))

## [11.0.0-beta.5](https://github.com/dargmuesli/vio/compare/11.0.0-beta.4...11.0.0-beta.5) (2024-03-20)


### Features

* **cookies:** migrate to `nuxt-gtag` and google analytics consent mode ([0a9cfe7](https://github.com/dargmuesli/vio/commit/0a9cfe7186a5f2b722f1af5e388bbfff57c9e740))


### Bug Fixes

* **gtag:** conditionally set secure ([ce53575](https://github.com/dargmuesli/vio/commit/ce535757cd9a1e2122e8673922e981c2a003917d))

## [11.0.0-beta.4](https://github.com/dargmuesli/vio/compare/11.0.0-beta.3...11.0.0-beta.4) (2024-03-15)


### Bug Fixes

* **head:** simplify seo description ([70687fb](https://github.com/dargmuesli/vio/commit/70687fbbf7892edba4abecc124916c26b8365eb9))

## [11.0.0-beta.3](https://github.com/dargmuesli/vio/compare/11.0.0-beta.2...11.0.0-beta.3) (2024-03-09)


### ⚠ BREAKING CHANGES

* **head:** remove duplicate

### Features

* **head:** remove duplicate ([d1f4505](https://github.com/dargmuesli/vio/commit/d1f450509d6afa895f3a4681e7a2056c26b463b4))
* **site-config:** remove url ([102a962](https://github.com/dargmuesli/vio/commit/102a962785a263b3c7836c4b2d623e3bc84ef4c5))


### Bug Fixes

* revert "feat(site-config): remove url" ([22a0f92](https://github.com/dargmuesli/vio/commit/22a0f92253261758cf6a383f8fc7f1fcbeb67f29))

## [11.0.0-beta.2](https://github.com/dargmuesli/vio/compare/11.0.0-beta.1...11.0.0-beta.2) (2024-03-09)


### Bug Fixes

* **app:** drop server only meta rendering ([fec8779](https://github.com/dargmuesli/vio/commit/fec87790820c0fb6173c48f5405bdd98f7ed2f8f))
* **nuxt:** configure vite instead of aliases ([82e9f5e](https://github.com/dargmuesli/vio/commit/82e9f5e13b843e11ff6c4249f02b34b2a949c106))
* schedule release ([673f7e4](https://github.com/dargmuesli/vio/commit/673f7e48ad95cf7670d6049d2772f16736cbd929))
* schedule release ([831de26](https://github.com/dargmuesli/vio/commit/831de2617eabec81f607adee3c1dd4f98d859da9))
* schedule release ([fabed76](https://github.com/dargmuesli/vio/commit/fabed76c3bb35d6f1127453223f91ca6d9820664))
* schedule release ([b8a9fbe](https://github.com/dargmuesli/vio/commit/b8a9fbe2cf2d65e5857b0868f85c605d0a026db4))
* schedule release ([7bc6b0f](https://github.com/dargmuesli/vio/commit/7bc6b0ff5320156a3df900600a35e4e05a5cb876))

## [11.0.0-beta.1](https://github.com/dargmuesli/vio/compare/10.2.4...11.0.0-beta.1) (2024-01-25)


### ⚠ BREAKING CHANGES

* **tailwind:** remove custom utilities

### Features

* **tailwind:** remove custom utilities ([25f08a2](https://github.com/dargmuesli/vio/commit/25f08a281ddeea2ba949fff8228d72d8b2fea8f3))

## [10.3.0](https://github.com/dargmuesli/vio/compare/10.2.11...10.3.0) (2024-03-20)


### Features

* **cookies:** migrate to `nuxt-gtag` and google analytics consent mode ([0a9cfe7](https://github.com/dargmuesli/vio/commit/0a9cfe7186a5f2b722f1af5e388bbfff57c9e740))


### Bug Fixes

* **gtag:** conditionally set secure ([ce53575](https://github.com/dargmuesli/vio/commit/ce535757cd9a1e2122e8673922e981c2a003917d))

## [10.2.11](https://github.com/dargmuesli/vio/compare/10.2.10...10.2.11) (2024-03-02)


### Bug Fixes

* schedule release ([673f7e4](https://github.com/dargmuesli/vio/commit/673f7e48ad95cf7670d6049d2772f16736cbd929))

## [10.2.10](https://github.com/dargmuesli/vio/compare/10.2.9...10.2.10) (2024-02-18)


### Bug Fixes

* schedule release ([831de26](https://github.com/dargmuesli/vio/commit/831de2617eabec81f607adee3c1dd4f98d859da9))

## [10.2.9](https://github.com/dargmuesli/vio/compare/10.2.8...10.2.9) (2024-02-18)


### Bug Fixes

* schedule release ([fabed76](https://github.com/dargmuesli/vio/commit/fabed76c3bb35d6f1127453223f91ca6d9820664))

## [10.2.8](https://github.com/dargmuesli/vio/compare/10.2.7...10.2.8) (2024-02-13)


### Bug Fixes

* **nuxt:** configure vite instead of aliases ([82e9f5e](https://github.com/dargmuesli/vio/commit/82e9f5e13b843e11ff6c4249f02b34b2a949c106))

## [10.2.7](https://github.com/dargmuesli/vio/compare/10.2.6...10.2.7) (2024-02-05)


### Bug Fixes

* schedule release ([b8a9fbe](https://github.com/dargmuesli/vio/commit/b8a9fbe2cf2d65e5857b0868f85c605d0a026db4))

## [10.2.6](https://github.com/dargmuesli/vio/compare/10.2.5...10.2.6) (2024-02-02)


### Bug Fixes

* **app:** drop server only meta rendering ([fec8779](https://github.com/dargmuesli/vio/commit/fec87790820c0fb6173c48f5405bdd98f7ed2f8f))

## [10.2.5](https://github.com/dargmuesli/vio/compare/10.2.4...10.2.5) (2024-01-31)


### Bug Fixes

* schedule release ([7bc6b0f](https://github.com/dargmuesli/vio/commit/7bc6b0ff5320156a3df900600a35e4e05a5cb876))

## [10.2.4](https://github.com/dargmuesli/vio/compare/10.2.3...10.2.4) (2024-01-23)


### Bug Fixes

* **error:** wrap nuxt layout root ([f5481a5](https://github.com/dargmuesli/vio/commit/f5481a596140ba7aa330579a5e61db972e148876))

## [10.2.3](https://github.com/dargmuesli/vio/compare/10.2.2...10.2.3) (2024-01-23)


### Performance Improvements

* revert most dynamic imports ([31b7207](https://github.com/dargmuesli/vio/commit/31b7207c4249df09267044ca528840ba7d3e7120))

## [10.2.2](https://github.com/dargmuesli/vio/compare/10.2.1...10.2.2) (2024-01-17)


### Bug Fixes

* schedule release ([e243db1](https://github.com/dargmuesli/vio/commit/e243db1ee80c322cc35a121904d246faa639d6a3))

## [10.2.1](https://github.com/dargmuesli/vio/compare/10.2.0...10.2.1) (2024-01-08)


### Bug Fixes

* **deps:** inline clipboardy import ([5f69e3b](https://github.com/dargmuesli/vio/commit/5f69e3be1b3c0ff9865d2cc0375712fc79767dc7))

## [10.2.0](https://github.com/dargmuesli/vio/compare/10.1.0...10.2.0) (2024-01-06)


### Features

* **tailwind:** allow to disable external link icon ([3c65b35](https://github.com/dargmuesli/vio/commit/3c65b35a97a72e99c2f1681ea440d00998c678b7))

## [10.1.0](https://github.com/dargmuesli/vio/compare/10.0.2...10.1.0) (2024-01-06)


### Features

* **sitemap:** remove api pages exclusion ([4c5a1e9](https://github.com/dargmuesli/vio/commit/4c5a1e97ea2663bf9f1bf8791280549ec64e85ad))

## [10.0.2](https://github.com/dargmuesli/vio/compare/10.0.1...10.0.2) (2024-01-06)


### Bug Fixes

* **csp:** correct cloudflare connect source ([9b5fbed](https://github.com/dargmuesli/vio/commit/9b5fbed6109aafb288fa6bd5a7791df18a81c336))
* schedule release ([5414060](https://github.com/dargmuesli/vio/commit/5414060d6ec000cd7d35c5c1bbc5751a44c6f1c2))


### Performance Improvements

* **client:** decrease bundle size ([16abd51](https://github.com/dargmuesli/vio/commit/16abd51a175b262faaea485064db28321a0d4405))
* **polyfills:** remove for promise ([bb33ec7](https://github.com/dargmuesli/vio/commit/bb33ec7dfb065c2a0e8e059bfab92314ebdfe923))

## [10.0.1](https://github.com/dargmuesli/vio/compare/10.0.0...10.0.1) (2023-12-23)


### Bug Fixes

* schedule release ([466de19](https://github.com/dargmuesli/vio/commit/466de191070615c1fae0cac0ee6b6c594147a67d))

## [10.0.0](https://github.com/dargmuesli/vio/compare/9.0.5...10.0.0) (2023-12-12)


### ⚠ BREAKING CHANGES

* **og-image:** update to v3

### Features

* **og-image:** update to v3 ([da7f869](https://github.com/dargmuesli/vio/commit/da7f869bb8840160e166e0f9dcfc24609dfc9990))

## [9.0.5](https://github.com/dargmuesli/vio/compare/9.0.4...9.0.5) (2023-12-09)


### Bug Fixes

* schedule release ([f11fcb6](https://github.com/dargmuesli/vio/commit/f11fcb61ff9b95445d083ea448c89a1eea8f0588))

## [9.0.4](https://github.com/dargmuesli/vio/compare/9.0.3...9.0.4) (2023-11-25)


### Bug Fixes

* schedule release ([4d91f5f](https://github.com/dargmuesli/vio/commit/4d91f5f55efc9ba916d6255f0a9e301c40c17a12))

## [9.0.3](https://github.com/dargmuesli/vio/compare/9.0.2...9.0.3) (2023-11-17)


### Bug Fixes

* **csp:** allow self scripts ([049a6d4](https://github.com/dargmuesli/vio/commit/049a6d40d16317c05786e058f876d2cdf5a712a6))
* **csp:** disable level 3 features ([c575a80](https://github.com/dargmuesli/vio/commit/c575a805874a12ac55ead9575d3933f06f429d7a))
* **csp:** use `script-src` ([26fa246](https://github.com/dargmuesli/vio/commit/26fa24657677f84dbd50b1ec2f83ef8b533b366b))
* **html-validator:** disable temporarily ([bacc8c6](https://github.com/dargmuesli/vio/commit/bacc8c6f71de16b4e3c55e332e6b8de1535bccfa))

## [9.0.2](https://github.com/dargmuesli/vio/compare/9.0.1...9.0.2) (2023-11-17)


### Bug Fixes

* **nuxt-i18n:** correct base url setter placement ([ce96b7b](https://github.com/dargmuesli/vio/commit/ce96b7be5a0aee259899f827c2b54dcc489946de))

## [9.0.1](https://github.com/dargmuesli/vio/compare/9.0.0...9.0.1) (2023-11-07)


### Performance Improvements

* **ci:** speed up dockerfile ([2a6cfbb](https://github.com/dargmuesli/vio/commit/2a6cfbb95ca6454b82d7711410183f4ccd8dc19a))

## [9.0.0](https://github.com/dargmuesli/vio/compare/8.4.3...9.0.0) (2023-11-07)


### ⚠ BREAKING CHANGES

* **package:** use devDependencies
* **deps:** use as development dependencies

### Features

* **package:** use devDependencies ([434c07b](https://github.com/dargmuesli/vio/commit/434c07b03a50b7f573d95a83b633d6eec217a0b7))


### Bug Fixes

* **deps:** mark @urql/core as non-dev dependency ([33b124b](https://github.com/dargmuesli/vio/commit/33b124b19baee7d08e5de412805f695904902243))
* **fetch:** drop dependency ([f739911](https://github.com/dargmuesli/vio/commit/f739911cd79dfd6bf66620b2ae6ed10eb7e6aef2))
* **vio-error:** properly display stacktrace ([908bb60](https://github.com/dargmuesli/vio/commit/908bb60ce177be360ae82134f6ebeb045d5bc49f))


### Miscellaneous Chores

* **deps:** use as development dependencies ([efe3459](https://github.com/dargmuesli/vio/commit/efe345974b9359a7d8986986f8b47b37ad9da952))

## [9.0.0-beta.7](https://github.com/dargmuesli/vio/compare/9.0.0-beta.6...9.0.0-beta.7) (2023-11-07)


### Bug Fixes

* **vio-error:** properly display stacktrace ([908bb60](https://github.com/dargmuesli/vio/commit/908bb60ce177be360ae82134f6ebeb045d5bc49f))

## [9.0.0-beta.6](https://github.com/dargmuesli/vio/compare/9.0.0-beta.5...9.0.0-beta.6) (2023-11-07)


### Bug Fixes

* **fetch:** drop dependency ([f739911](https://github.com/dargmuesli/vio/commit/f739911cd79dfd6bf66620b2ae6ed10eb7e6aef2))

## [9.0.0-beta.5](https://github.com/dargmuesli/vio/compare/9.0.0-beta.4...9.0.0-beta.5) (2023-11-07)


### Bug Fixes

* **deps:** mark @urql/core as non-dev dependency ([33b124b](https://github.com/dargmuesli/vio/commit/33b124b19baee7d08e5de412805f695904902243))

## [9.0.0-beta.4](https://github.com/dargmuesli/vio/compare/9.0.0-beta.3...9.0.0-beta.4) (2023-11-07)


### ⚠ BREAKING CHANGES

* **package:** use devDependencies

### Features

* **package:** use devDependencies ([434c07b](https://github.com/dargmuesli/vio/commit/434c07b03a50b7f573d95a83b633d6eec217a0b7))


### Bug Fixes

* **deps:** declare nuxt as peer dependency ([c580735](https://github.com/dargmuesli/vio/commit/c58073531ff61d54c9476480bbca289898869384))
* schedule release ([a4b798a](https://github.com/dargmuesli/vio/commit/a4b798a90d86f39fb8634dac71d37cf36b3633da))

## [9.0.0-beta.3](https://github.com/dargmuesli/vio/compare/9.0.0-beta.2...9.0.0-beta.3) (2023-10-27)


### ⚠ BREAKING CHANGES

* **deps:** use as development dependencies

### Features

* **nitro:** enable open api ([4e2fcf8](https://github.com/dargmuesli/vio/commit/4e2fcf8abcd1fa020e3b5384f98e542021f857f3))


### Bug Fixes

* **csp:** rework headers ([bb5a849](https://github.com/dargmuesli/vio/commit/bb5a8499ec962c0c5d24526be3db73590e73276f))
* **deps:** update ([8525083](https://github.com/dargmuesli/vio/commit/8525083b7f71af1d6faaeca64aac16ea88bb0077))


### Miscellaneous Chores

* **deps:** use as development dependencies ([efe3459](https://github.com/dargmuesli/vio/commit/efe345974b9359a7d8986986f8b47b37ad9da952))

## [9.0.0-beta.2](https://github.com/dargmuesli/vio/compare/9.0.0-beta.1...9.0.0-beta.2) (2023-10-22)


### Reverts

* Revert "chore(deps)!: use as development dependencies" ([b3742cf](https://github.com/dargmuesli/vio/commit/b3742cf26835d0c7b91f7ef6cf051440e2c72108))

## [9.0.0-beta.1](https://github.com/dargmuesli/vio/compare/8.3.4...9.0.0-beta.1) (2023-10-22)


### ⚠ BREAKING CHANGES

* **deps:** use as development dependencies

### Miscellaneous Chores

* **deps:** use as development dependencies ([33b2adf](https://github.com/dargmuesli/vio/commit/33b2adf7ed6b3cbd0a6dc2320c9691912fcc70af))

## [8.4.3](https://github.com/dargmuesli/vio/compare/8.4.2...8.4.3) (2023-11-05)


### Bug Fixes

* **deps:** declare nuxt as peer dependency ([c580735](https://github.com/dargmuesli/vio/commit/c58073531ff61d54c9476480bbca289898869384))

## [8.4.2](https://github.com/dargmuesli/vio/compare/8.4.1...8.4.2) (2023-11-04)


### Bug Fixes

* schedule release ([a4b798a](https://github.com/dargmuesli/vio/commit/a4b798a90d86f39fb8634dac71d37cf36b3633da))

## [8.4.1](https://github.com/dargmuesli/vio/compare/8.4.0...8.4.1) (2023-10-26)


### Bug Fixes

* **deps:** update ([8525083](https://github.com/dargmuesli/vio/commit/8525083b7f71af1d6faaeca64aac16ea88bb0077))

## [8.4.0](https://github.com/dargmuesli/vio/compare/8.3.4...8.4.0) (2023-10-22)


### Features

* **nitro:** enable open api ([4e2fcf8](https://github.com/dargmuesli/vio/commit/4e2fcf8abcd1fa020e3b5384f98e542021f857f3))


### Bug Fixes

* **csp:** rework headers ([bb5a849](https://github.com/dargmuesli/vio/commit/bb5a8499ec962c0c5d24526be3db73590e73276f))

## [8.3.4](https://github.com/dargmuesli/vio/compare/8.3.3...8.3.4) (2023-10-22)


### Bug Fixes

* **csp:** add `nuxt-og-image` ([1bb3aa4](https://github.com/dargmuesli/vio/commit/1bb3aa4ffd376d4287225f84f8b9db8ba6324c3c))
* **modules:** correct order ([21c2fb7](https://github.com/dargmuesli/vio/commit/21c2fb73d7d5df0cfd7d7586a6efcd514d83520b))
* **modules:** correct order ([8f671ee](https://github.com/dargmuesli/vio/commit/8f671ee11158ff30fd8cc2deecff076aa057a10a))
* **modules:** tweak nuxt-security configuration ([efa37e2](https://github.com/dargmuesli/vio/commit/efa37e2aaca2736c13c9ef5c95466e0995f24e20))
* **nuxt-security:** add cloudflare csp ([d7aa969](https://github.com/dargmuesli/vio/commit/d7aa96968bb5bee71b0499529995acda0f805f4c))

## [8.3.3](https://github.com/dargmuesli/vio/compare/8.3.2...8.3.3) (2023-10-22)


### Bug Fixes

* **deps:** update dargmuesli/github-actions action to v1.1.7 ([1544880](https://github.com/dargmuesli/vio/commit/15448809a47f157b873068ad9b73efd5e8defe11))

## [8.3.2](https://github.com/dargmuesli/vio/compare/8.3.1...8.3.2) (2023-10-22)


### Bug Fixes

* schedule release ([8bdeb1d](https://github.com/dargmuesli/vio/commit/8bdeb1db707947eb77c345ea82ee7e9d3717704c))

## [8.3.1](https://github.com/dargmuesli/vio/compare/8.3.0...8.3.1) (2023-10-22)


### Bug Fixes

* schedule release ([c848204](https://github.com/dargmuesli/vio/commit/c84820448e3c2428e1133ae743362b77e2fcf791))

## [8.3.0](https://github.com/dargmuesli/vio/compare/8.2.5...8.3.0) (2023-10-21)


### Features

* **api:** only respond to get requests ([de3b57a](https://github.com/dargmuesli/vio/commit/de3b57a0d5828fca2984092d026fe0334d3b9b05))
* **error:** use title in head ([8733f06](https://github.com/dargmuesli/vio/commit/8733f062c682872f770d6d31aac085a474d18836))
* **nuxt:** add security module ([14b4c2a](https://github.com/dargmuesli/vio/commit/14b4c2aeb7996c160b38b574e4938085ceef3ad9))
* **webmanifest:** add start url ([7d5fa19](https://github.com/dargmuesli/vio/commit/7d5fa19f657b0e353d4e970a08a19392f8a8ada8))


### Bug Fixes

* **csp:** allow build metadata ([8dcdab9](https://github.com/dargmuesli/vio/commit/8dcdab9c039216ef27251999601f242a43da379f))
* **csp:** allow connection source 'self' ([41d7839](https://github.com/dargmuesli/vio/commit/41d783930fd78fa81847d10016ec7c8da7c63ef7))
* **csp:** update websocket port ([6271510](https://github.com/dargmuesli/vio/commit/6271510c2752783b028e7825b79b6e80186e891f))
* **nuxt-security:** extend content security policy configuration ([ef96907](https://github.com/dargmuesli/vio/commit/ef9690765e1752d0a2efb76dfe041b0df4b0e0c2))
* **nuxt-security:** update configuration ([5204b65](https://github.com/dargmuesli/vio/commit/5204b65ad4cd165ba37a03f103057129d8fdc23b))
* **security:** improve content security policy ([2371a29](https://github.com/dargmuesli/vio/commit/2371a2981be592313e8a908ba94fa8a691ed0172))

## [8.2.5](https://github.com/dargmuesli/vio/compare/8.2.4...8.2.5) (2023-10-20)


### Bug Fixes

* **nuxt:** workaround `extends` types ([068bd75](https://github.com/dargmuesli/vio/commit/068bd755a003a4b08709c843a16382f518b5da99))

## [8.2.4](https://github.com/dargmuesli/vio/compare/8.2.3...8.2.4) (2023-10-16)


### Bug Fixes

* **deps:** update ([2d43e1b](https://github.com/dargmuesli/vio/commit/2d43e1b331318a068bec29b5aff7a18546c8d694))

## [8.2.3](https://github.com/dargmuesli/vio/compare/8.2.2...8.2.3) (2023-10-11)


### Bug Fixes

* schedule release ([63c27a2](https://github.com/dargmuesli/vio/commit/63c27a260f1c939a3d6e9139fa95dcd39ea944b1))

## [8.2.2](https://github.com/dargmuesli/vio/compare/8.2.1...8.2.2) (2023-10-07)


### Bug Fixes

* schedule release ([4d3fa34](https://github.com/dargmuesli/vio/commit/4d3fa34eabd7ea18ddc59485f34f88271da5f0d4))

## [8.2.1](https://github.com/dargmuesli/vio/compare/8.2.0...8.2.1) (2023-09-23)


### Bug Fixes

* schedule release ([5078ce8](https://github.com/dargmuesli/vio/commit/5078ce85da9fa40ef66211089404b5931882909d))

## [8.2.0](https://github.com/dargmuesli/vio/compare/8.1.2...8.2.0) (2023-09-15)


### Features

* **components:** add contact form ([48e9d90](https://github.com/dargmuesli/vio/commit/48e9d900e21209e00407230ad84b0970f7a99ab5))
* **form-input:** add name property ([375119e](https://github.com/dargmuesli/vio/commit/375119e03fda1ee9a92009de2b1aa08faba16fa8))


### Bug Fixes

* **form-input-email-address:** always show form error ([d3ca3d2](https://github.com/dargmuesli/vio/commit/d3ca3d2258822a941bc486140e243d212f20b778))

## [8.1.2](https://github.com/dargmuesli/vio/compare/8.1.1...8.1.2) (2023-09-14)


### Bug Fixes

* **form-input:** use site id ([95aaa3c](https://github.com/dargmuesli/vio/commit/95aaa3cf34c2261212d692f896a3aed7d2165121))

## [8.1.1](https://github.com/dargmuesli/vio/compare/8.1.0...8.1.1) (2023-09-14)


### Bug Fixes

* **form-input-email-address:** add `required` attribute ([ccfb18e](https://github.com/dargmuesli/vio/commit/ccfb18ee61648b8bf40bb9ad6aadcaa4b16991d4))

## [8.1.0](https://github.com/dargmuesli/vio/compare/8.0.0...8.1.0) (2023-09-14)


### Features

* **layout:** add screen height ([80fd608](https://github.com/dargmuesli/vio/commit/80fd6085c4f09c7b7fe945ac9bad1be02614cc2a))
* **layout:** correct padding ([068a03c](https://github.com/dargmuesli/vio/commit/068a03c84de5bf47b343815ce1b41eb89c9203a9))

## [8.0.0](https://github.com/dargmuesli/vio/compare/7.0.0...8.0.0) (2023-09-14)


### ⚠ BREAKING CHANGES

* **html-validator:** enable

### Features

* **html-validator:** enable ([94a1e97](https://github.com/dargmuesli/vio/commit/94a1e97b354f6d5fae7a7ba1fc9c0e871ffb2c8e))
* **icon-container:** make title optional ([4946aee](https://github.com/dargmuesli/vio/commit/4946aee061352af6752d45b192e50eab652d06ac))
* **icons:** add "arrow left" icon ([58e56c9](https://github.com/dargmuesli/vio/commit/58e56c9bbe5e1163e00fc00f47f00d33219a85f6))
* **layout:** add header and footer slots ([d9e0d00](https://github.com/dargmuesli/vio/commit/d9e0d005f8599c58b4887b1d1faaf95a60e217a3))

## [7.0.0](https://github.com/dargmuesli/vio/compare/6.0.0...7.0.0) (2023-09-14)


### ⚠ BREAKING CHANGES

* **form:** upgrade validator function

### Features

* **form:** adapt more inputs ([16d7faf](https://github.com/dargmuesli/vio/commit/16d7fafcfe7bff877cd2ee216e5f6a280cac1ba9))
* **form:** upgrade validator function ([b994692](https://github.com/dargmuesli/vio/commit/b994692cd6907959b7cb8de0825c6b96a9593e62))

## [6.0.0](https://github.com/dargmuesli/vio/compare/5.0.2...6.0.0) (2023-09-14)


### ⚠ BREAKING CHANGES

* **site:** set description using plugin

### Features

* **error:** make status code optional ([1674458](https://github.com/dargmuesli/vio/commit/16744582dd3dcc615d8c905bcdb25aab58d3e922))
* **site:** set description using plugin ([6c53ed6](https://github.com/dargmuesli/vio/commit/6c53ed6a97b3d39d780e91720eaff3d5d9ac09d4))


### Bug Fixes

* **site-config:** use default plugin enforcement ([2626bb6](https://github.com/dargmuesli/vio/commit/2626bb609e7bc4599fab119a447d0ee8d8af7ea0))

## [5.0.2](https://github.com/dargmuesli/vio/compare/5.0.1...5.0.2) (2023-09-13)


### Performance Improvements

* **seo:** disable i18n redirect ([c3a1b06](https://github.com/dargmuesli/vio/commit/c3a1b0658cee7af9b5fbd543e0cf88eadd2f3311))

## [5.0.1](https://github.com/dargmuesli/vio/compare/5.0.0...5.0.1) (2023-09-13)


### Bug Fixes

* **package:** add repository link ([1eb2cd9](https://github.com/dargmuesli/vio/commit/1eb2cd91fa44d9cb6261c355ad2c04f0952af8a2))

## [5.0.0](https://github.com/dargmuesli/vio/compare/4.0.3...5.0.0) (2023-09-13)


### ⚠ BREAKING CHANGES

* **constants:** remove site url

### Features

* **constants:** remove site url ([9acf89a](https://github.com/dargmuesli/vio/commit/9acf89ac1cc10d85af4f37e7cf81c4bef3c5f061))


### Bug Fixes

* **constants:** correct site name ([57f5e58](https://github.com/dargmuesli/vio/commit/57f5e58f9208f24a7e62414f730b84f968a9e068))

## [4.0.3](https://github.com/dargmuesli/vio/compare/4.0.2...4.0.3) (2023-09-12)


### Bug Fixes

* **deps:** mark all non-development ([b540bef](https://github.com/dargmuesli/vio/commit/b540befc00e1e7de97325ce28ab67c849f10920c))

## [4.0.2](https://github.com/dargmuesli/vio/compare/4.0.1...4.0.2) (2023-09-12)


### Bug Fixes

* **deps:** update ([f325c59](https://github.com/dargmuesli/vio/commit/f325c591f82cc28f059bb06ee6123438ca66a689))

## [4.0.1](https://github.com/dargmuesli/vio/compare/4.0.0...4.0.1) (2023-09-12)


### Bug Fixes

* **test:** enable disable title checks ([da75916](https://github.com/dargmuesli/vio/commit/da75916856f014c8be2c5fd6d99693e579e40994))

## [4.0.0](https://github.com/dargmuesli/vio/compare/3.8.0...4.0.0) (2023-09-12)


### ⚠ BREAKING CHANGES

* **constants:** rename site url variable
* **app:** remove seo meta configuration
* **head:** move webmanifest

### Features

* **app:** remove seo meta configuration ([05580cc](https://github.com/dargmuesli/vio/commit/05580ccbc6185af870620a253951fcaa627cca64))
* **constants:** rename site url variable ([c046bb4](https://github.com/dargmuesli/vio/commit/c046bb443b7e6697ba6ef0194a53475d16ce1cce))
* **head:** move webmanifest ([23b0bcd](https://github.com/dargmuesli/vio/commit/23b0bcda17294c6efaa2f89228d079cfe680074e))
* rework environment variables ([8caf0bc](https://github.com/dargmuesli/vio/commit/8caf0bc98eb48e315bc3ac1441563418c78e6d15))


### Bug Fixes

* correct environment variables ([86bab9a](https://github.com/dargmuesli/vio/commit/86bab9a4f658639d6aff81497ddc562dab863f92))
* **error:** wrap children ([898b54d](https://github.com/dargmuesli/vio/commit/898b54d8e03c1360cd497b15d604517a100d50e3))
* **head:** migrate template parameter ([b06c75d](https://github.com/dargmuesli/vio/commit/b06c75d75a6fa3ed3a7a7c3acf1938332e168e07))
* **site-url:** prefer plain environment variable ([1ce0e65](https://github.com/dargmuesli/vio/commit/1ce0e65de0b9b41475ffc8ac69430afd1bbf1ad6))


### Performance Improvements

* **head:** use server composables ([9f984d5](https://github.com/dargmuesli/vio/commit/9f984d540fa7550c1979b2e395a4257a7ed6e1b8))

## [3.8.0](https://github.com/dargmuesli/vio/compare/3.7.1...3.8.0) (2023-09-11)


### Features

* **package:** expose playwright configuration ([48f92b5](https://github.com/dargmuesli/vio/commit/48f92b59224d267287cff4481fe8fd00f0a0b4bd))
* tweak environment variables ([77b0f8f](https://github.com/dargmuesli/vio/commit/77b0f8f7037040959412d3e7c9691801d0162fef))

## [3.7.1](https://github.com/dargmuesli/vio/compare/3.7.0...3.7.1) (2023-09-11)


### Bug Fixes

* **head:** remove unnecessary properties ([288c6db](https://github.com/dargmuesli/vio/commit/288c6dbbfba9914be4f1d1075d7bac75e598a35e))
* **head:** workaround description ([8d04993](https://github.com/dargmuesli/vio/commit/8d04993f646c02370c08aecd41ca637daa32b1c1))

## [3.7.0](https://github.com/dargmuesli/vio/compare/3.6.0...3.7.0) (2023-09-10)


### Features

* **environment:** rework variables ([2e7aafb](https://github.com/dargmuesli/vio/commit/2e7aafbf47071e92298963922df60201defd0ae6))
* **site:** set default locale ([33a1bc3](https://github.com/dargmuesli/vio/commit/33a1bc3cc885b910a3f390e1ad716fc220d8f816))

## [3.6.0](https://github.com/dargmuesli/vio/compare/3.5.1...3.6.0) (2023-09-07)


### Features

* **html:** add direction attribute ([1e60a10](https://github.com/dargmuesli/vio/commit/1e60a101668d0452bc36aa03537171e68bc4b59b))

## [3.5.1](https://github.com/dargmuesli/vio/compare/3.5.0...3.5.1) (2023-09-07)


### Bug Fixes

* **head:** drop server composables ([99b2c6e](https://github.com/dargmuesli/vio/commit/99b2c6e94102ff6d9e1c8593c370ff60abfa94dc))
* **nuxt:** correct sitemap excludes ([42da0a4](https://github.com/dargmuesli/vio/commit/42da0a41f5a016665d80e04e3ad68827f41c7548))

## [3.5.0](https://github.com/dargmuesli/vio/compare/3.4.0...3.5.0) (2023-09-07)


### Features

* **ssr:** use context instead of request event ([2ad2b39](https://github.com/dargmuesli/vio/commit/2ad2b398e58d9b3076b68adcf954c880932fa462))


### Bug Fixes

* **polyfill:** correct import ([779bfc0](https://github.com/dargmuesli/vio/commit/779bfc0729bdc18e644de6f656a375be2e2ab0ec))

## [3.4.0](https://github.com/dargmuesli/vio/compare/3.3.1...3.4.0) (2023-09-06)


### Features

* **app:** move cookie control to layout ([8d0cb0a](https://github.com/dargmuesli/vio/commit/8d0cb0a3104b37db2b251965d27292f8e9ea0c80))


### Bug Fixes

* **app-layout:** use server head composable ([47d5b17](https://github.com/dargmuesli/vio/commit/47d5b177ed41da1d3a91635578bf18e5b386194e))

## [3.3.1](https://github.com/dargmuesli/vio/compare/3.3.0...3.3.1) (2023-08-30)


### Bug Fixes

* schedule release ([6e327ef](https://github.com/dargmuesli/vio/commit/6e327ef7d2c568d27ccabaf040c256b2084b573b))

## [3.3.0](https://github.com/dargmuesli/vio/compare/3.2.5...3.3.0) (2023-08-30)


### Features

* **button-colored:** decrease brightness on hover ([57c32d3](https://github.com/dargmuesli/vio/commit/57c32d39a09457b560d262f874154395da1e0d24))


### Bug Fixes

* **networking:** return single host part instead of throwing an error ([fa54d3f](https://github.com/dargmuesli/vio/commit/fa54d3f8c78f17c602efcf02be2fd93b68dbd23f))

## [3.2.5](https://github.com/dargmuesli/vio/compare/3.2.4...3.2.5) (2023-08-30)


### Bug Fixes

* **head:** workaround bugs ([b5b16ff](https://github.com/dargmuesli/vio/commit/b5b16ff58986634b2d01c250c816adf01465760e))

## [3.2.4](https://github.com/dargmuesli/vio/compare/3.2.3...3.2.4) (2023-08-29)


### Bug Fixes

* **deps:** downgrade nuxt to v3.6.5 ([f3ba9c5](https://github.com/dargmuesli/vio/commit/f3ba9c53c0fa6fb64a67b6f49283ce5192feb5d6))
* schedule release ([68fe0df](https://github.com/dargmuesli/vio/commit/68fe0dfa991185438d19355173bed21c695a6030))

## [3.2.3](https://github.com/dargmuesli/vio/compare/3.2.2...3.2.3) (2023-08-26)


### Bug Fixes

* **head:** use server seo meta ([8db10bb](https://github.com/dargmuesli/vio/commit/8db10bbbe30a5a3800e3a9d06fda650afe8aa2c0))

## [3.2.2](https://github.com/dargmuesli/vio/compare/3.2.1...3.2.2) (2023-08-26)


### Bug Fixes

* **deps:** upgrade ([6271d51](https://github.com/dargmuesli/vio/commit/6271d5104db9513018a90bcc2af5a3395844171d))

## [3.2.1](https://github.com/dargmuesli/vio/compare/3.2.0...3.2.1) (2023-08-25)


### Bug Fixes

* **deps:** move lodash to dependencies ([1f6c0a6](https://github.com/dargmuesli/vio/commit/1f6c0a65ea7062a5024cb7eab386218fda0430cc))

# [3.2.0](https://github.com/dargmuesli/vio/compare/3.1.1...3.2.0) (2023-08-24)


### Features

* extend content ([758f534](https://github.com/dargmuesli/vio/commit/758f5349ae88e793351d75185a624da4b2e009ad))
* extend content ([b19588a](https://github.com/dargmuesli/vio/commit/b19588aaafa3f96be54e4d404ed1131ebb7d649c))
* **style:** extend color palette ([c81693e](https://github.com/dargmuesli/vio/commit/c81693ea3124654d5cad6f5652b81f91bb44d09d))

# [3.2.0-beta.2](https://github.com/dargmuesli/vio/compare/3.2.0-beta.1...3.2.0-beta.2) (2023-08-24)


### Features

* extend content ([758f534](https://github.com/dargmuesli/vio/commit/758f5349ae88e793351d75185a624da4b2e009ad))
* **style:** extend color palette ([c81693e](https://github.com/dargmuesli/vio/commit/c81693ea3124654d5cad6f5652b81f91bb44d09d))

# [3.2.0-beta.1](https://github.com/dargmuesli/vio/compare/3.1.1...3.2.0-beta.1) (2023-08-24)


### Features

* extend content ([b19588a](https://github.com/dargmuesli/vio/commit/b19588aaafa3f96be54e4d404ed1131ebb7d649c))

## [3.1.1](https://github.com/dargmuesli/vio/compare/3.1.0...3.1.1) (2023-08-23)


### Performance Improvements

* **app-layout:** only add theme color if set ([ad97b5c](https://github.com/dargmuesli/vio/commit/ad97b5c435a59c5b74560d2420ed7c32a5077794))

# [3.1.0](https://github.com/dargmuesli/vio/compare/3.0.0...3.1.0) (2023-08-23)


### Features

* **link:** add locale property ([97c5038](https://github.com/dargmuesli/vio/commit/97c50384e9f5a914b60a8d1d43c71cd9b68cc241))

# [3.0.0](https://github.com/dargmuesli/vio/compare/2.0.1...3.0.0) (2023-08-23)


### Bug Fixes

* **components:** add `Vio` prefix ([75846d4](https://github.com/dargmuesli/vio/commit/75846d45adaed75f5c21746e33b4226c3a007b67))
* **components:** add icon prefix ([f08ce72](https://github.com/dargmuesli/vio/commit/f08ce7298414e21810536ffd3c65162f6565a2c3))
* **components:** add vio directory ([27d61e3](https://github.com/dargmuesli/vio/commit/27d61e3c05877f8844dd5291dfdc2110f128e4a5))
* **constants:** make nuxt base configuration parameters optional ([fc767ba](https://github.com/dargmuesli/vio/commit/fc767ba2b34c5328d78c20e124db1a15d2e5e015))
* **dayjs:** use default export only ([4a309ba](https://github.com/dargmuesli/vio/commit/4a309ba6e259b8a95524d924578689e7e55c0d81))
* **deps:** upgrade ([8973e1a](https://github.com/dargmuesli/vio/commit/8973e1a598a9e35b9d254faf03fa9e2f62ea1095))
* **error:** use `pre` element for stack trace ([084f58e](https://github.com/dargmuesli/vio/commit/084f58e6719464c282c89c9bbca327755976eecc))
* **error:** use app layout ([9c243c5](https://github.com/dargmuesli/vio/commit/9c243c5e53106d96923d2490348c27ac4a5b1a82))
* **head:** correct title ([3ce7aa8](https://github.com/dargmuesli/vio/commit/3ce7aa8065c116e59a1f6674bdf4575977bcb29b))
* **header:** allow for undefined timezone ([e7b0ed1](https://github.com/dargmuesli/vio/commit/e7b0ed18870f899b08aae65c0891416b96abed87))
* **headers:** add timezone fallback ([e11382b](https://github.com/dargmuesli/vio/commit/e11382b829fd6d8d1de1d537a0b371023af3e255))
* **layout:** center content ([4a0fc5d](https://github.com/dargmuesli/vio/commit/4a0fc5da24d2c7e4fe49716b280407020c7c1915))
* **layout:** correct component modularity ([2f6b73c](https://github.com/dargmuesli/vio/commit/2f6b73ca67670678d7aec9f0205b897b70456db2))
* **networking:** make timezone function more resilient ([3991d32](https://github.com/dargmuesli/vio/commit/3991d32c8fa0207bb3d6c15a78f5ec47dbfab216))
* **nuxt:** alias `clipboard` ([73a4168](https://github.com/dargmuesli/vio/commit/73a4168fb136437f54af1d2ac700aae3233a6a20))
* **nuxt:** alias `dayjs` ([6acad0f](https://github.com/dargmuesli/vio/commit/6acad0fcce4df442a9974b9b5131cc0d83c8bf60))
* **nuxt:** make base url protocol variable ([d49606d](https://github.com/dargmuesli/vio/commit/d49606d3140fa3e31befe44cf8a3244575d3fd91))
* **nuxt:** revert `stagingHost` to runtime configuration ([97f78ea](https://github.com/dargmuesli/vio/commit/97f78ea1a0eb90f71582ad8fa8561fc04a146000))
* **package:** use `vue-tsc` as dependency ([2d65544](https://github.com/dargmuesli/vio/commit/2d65544aa74a5495c0a86ac719814183167761e7))
* **sitemap:** only exclude pages ([f0b0405](https://github.com/dargmuesli/vio/commit/f0b0405d9e70d71d686c9f00cf67578fe5513514))
* **tailwind:** remove line clamp plugin ([583872b](https://github.com/dargmuesli/vio/commit/583872badc908c85935bcc0e2208876a0e1d36fa))
* **tailwind:** reset margin on prose ([53f25a0](https://github.com/dargmuesli/vio/commit/53f25a0e5fa665bd5d2c63440df79f357a5bc6e2))
* **types:** import type reference ([b07dc91](https://github.com/dargmuesli/vio/commit/b07dc91ec4518323b70d97642159a3aace89b932))
* **use-app-layout:** apply `seoMeta` if set only ([c0c26c2](https://github.com/dargmuesli/vio/commit/c0c26c2753ccd024d25fda9fde2199d90dc7027d))
* **utils:** move csp functionality to server ([e726236](https://github.com/dargmuesli/vio/commit/e7262366a180e899ab4901ea3f4aeec642938305))
* **vio-form:** use relative import path ([8feefa2](https://github.com/dargmuesli/vio/commit/8feefa26b9ca02a19951390f96e2c74bf1e4a9d1))


* feat(app)!: rework configuration ([b10886e](https://github.com/dargmuesli/vio/commit/b10886e9159ff2ac446ac902e6cee6f5580b86f3))
* feat(app)!: move configuration to `vio` key ([f747b44](https://github.com/dargmuesli/vio/commit/f747b44033abf37b3a370ca6de6ff20af6736af6))


### Features

* add polyfill ([2234bf5](https://github.com/dargmuesli/vio/commit/2234bf5f19aa0278770a11bab2bd48ff79d7e4e6))
* add types ([74254c2](https://github.com/dargmuesli/vio/commit/74254c29ac49d9b5b7343e54821673a501d3b8f6))
* **app:** set `dayjs` locale on initialization ([bc5ad61](https://github.com/dargmuesli/vio/commit/bc5ad61d73e698e9e9ec3865fa0428a7e971c47c))
* **color-mode:** add class suffix ([8185cf8](https://github.com/dargmuesli/vio/commit/8185cf894dbaf0467ea78f07a9cf792e9b9b37a8))
* **components:** add content ([a71c5a1](https://github.com/dargmuesli/vio/commit/a71c5a1473bbdc11ee3f930ba7d174a03fafb081))
* **composables:** add new content ([989ce0b](https://github.com/dargmuesli/vio/commit/989ce0b47654bfd146fe2e286f8e2ac98b352680))
* **constants:** add nuxt base configuration function ([3a11f7b](https://github.com/dargmuesli/vio/commit/3a11f7ba3de486fca78909c5fc6f2e78b79c2b7b))
* **gtag:** set cookie flags ([dc095ef](https://github.com/dargmuesli/vio/commit/dc095ef200cdf1df184bcd1401153358d2a4df54))
* **headers:** use app configuration's csp ([83460e0](https://github.com/dargmuesli/vio/commit/83460e0980a2266627c808c6ada2faea4513eb34))
* **i18n:** add translations ([f74e122](https://github.com/dargmuesli/vio/commit/f74e122a4733bb41dae146bf90df80e39f6e4bac))
* **link:** accept nuxt link properties ([62167f5](https://github.com/dargmuesli/vio/commit/62167f590e0a20b99f1df8aed937d41cb4c0f699))
* **nuxt:** add image module ([be73809](https://github.com/dargmuesli/vio/commit/be73809c5016a0043493d2f7add07001600564af))
* **nuxt:** add staging host to runtime configuration ([c4f6d65](https://github.com/dargmuesli/vio/commit/c4f6d65713abf5603ee5d229b1bf37222ec4fa6b))
* **nuxt:** add timezone cookie ([7498784](https://github.com/dargmuesli/vio/commit/7498784f43dbb40d0633b754112aa4d10f6d0e45))
* **nuxt:** enable link checker ([2665c2e](https://github.com/dargmuesli/vio/commit/2665c2e1d105ec58c59976453b94ebcfff66fdd0))
* **nuxt:** use page transition ([8537239](https://github.com/dargmuesli/vio/commit/8537239ecc08257b989e5d62fb16bbfa13d332eb))
* **playground:** add favicons ([f49b859](https://github.com/dargmuesli/vio/commit/f49b859d5b4a8e7d87ed7c4f19c7da311616ac47))
* **playground:** make name more specific ([22e5bca](https://github.com/dargmuesli/vio/commit/22e5bcaf889c91316f3c04a974d6994cc3848d9a))
* **plugins:** add content ([e8360fa](https://github.com/dargmuesli/vio/commit/e8360fadf80d71a9dd97011dbe3bcdd67e3b6569))
* **runtime:** move custom configuration to `vio` property ([fd54e3e](https://github.com/dargmuesli/vio/commit/fd54e3ec71ceb0625a03f5846ecb8bdb02aa7202))
* **seo:** rework site metadata ([54f4e2e](https://github.com/dargmuesli/vio/commit/54f4e2e3d59aa4e328f545c2a61941b804bca6d2))
* **store:** add pinia ([5c182c2](https://github.com/dargmuesli/vio/commit/5c182c238e996f74dbbb3c6251e0aa98452f419e))
* **tailwindcss:** add plugins ([9750686](https://github.com/dargmuesli/vio/commit/97506864c31739335e9b19d82cf41b820b94f139))
* **utils:** add content ([587be69](https://github.com/dargmuesli/vio/commit/587be69b6e78cc1ce123b4aa817b35f219a50402))
* **vio-link:** use `NuxtLinkLocale` ([cbab19e](https://github.com/dargmuesli/vio/commit/cbab19e35480f2a7bd7da65659257edfe998c81f))


### Performance Improvements

* **layout-header:** use `dateTime` ([0c7b02d](https://github.com/dargmuesli/vio/commit/0c7b02d19000498c9541dffe48f1899c27fa6090))


### BREAKING CHANGES

* `appConfig` needs to be updated
* the app configuration needs to be updates

# [3.0.0-beta.21](https://github.com/dargmuesli/vio/compare/3.0.0-beta.20...3.0.0-beta.21) (2023-08-23)


### Bug Fixes

* **tailwind:** reset margin on prose ([53f25a0](https://github.com/dargmuesli/vio/commit/53f25a0e5fa665bd5d2c63440df79f357a5bc6e2))

# [3.0.0-beta.20](https://github.com/dargmuesli/vio/compare/3.0.0-beta.19...3.0.0-beta.20) (2023-08-23)


### Features

* **link:** accept nuxt link properties ([62167f5](https://github.com/dargmuesli/vio/commit/62167f590e0a20b99f1df8aed937d41cb4c0f699))

# [3.0.0-beta.19](https://github.com/dargmuesli/vio/compare/3.0.0-beta.18...3.0.0-beta.19) (2023-08-23)


### Features

* **runtime:** move custom configuration to `vio` property ([fd54e3e](https://github.com/dargmuesli/vio/commit/fd54e3ec71ceb0625a03f5846ecb8bdb02aa7202))

# [3.0.0-beta.18](https://github.com/dargmuesli/vio/compare/3.0.0-beta.17...3.0.0-beta.18) (2023-08-23)


### Bug Fixes

* **constants:** make nuxt base configuration parameters optional ([fc767ba](https://github.com/dargmuesli/vio/commit/fc767ba2b34c5328d78c20e124db1a15d2e5e015))

# [3.0.0-beta.17](https://github.com/dargmuesli/vio/compare/3.0.0-beta.16...3.0.0-beta.17) (2023-08-23)


### Bug Fixes

* **head:** correct title ([3ce7aa8](https://github.com/dargmuesli/vio/commit/3ce7aa8065c116e59a1f6674bdf4575977bcb29b))

# [3.0.0-beta.16](https://github.com/dargmuesli/vio/compare/3.0.0-beta.15...3.0.0-beta.16) (2023-08-23)


### Bug Fixes

* **layout:** correct component modularity ([2f6b73c](https://github.com/dargmuesli/vio/commit/2f6b73ca67670678d7aec9f0205b897b70456db2))


### Features

* **constants:** add nuxt base configuration function ([3a11f7b](https://github.com/dargmuesli/vio/commit/3a11f7ba3de486fca78909c5fc6f2e78b79c2b7b))

# [3.0.0-beta.15](https://github.com/dargmuesli/vio/compare/3.0.0-beta.14...3.0.0-beta.15) (2023-08-22)


### Bug Fixes

* **components:** add icon prefix ([f08ce72](https://github.com/dargmuesli/vio/commit/f08ce7298414e21810536ffd3c65162f6565a2c3))

# [3.0.0-beta.14](https://github.com/dargmuesli/vio/compare/3.0.0-beta.13...3.0.0-beta.14) (2023-08-22)


### Performance Improvements

* **layout-header:** use `dateTime` ([0c7b02d](https://github.com/dargmuesli/vio/commit/0c7b02d19000498c9541dffe48f1899c27fa6090))

# [3.0.0-beta.13](https://github.com/dargmuesli/vio/compare/3.0.0-beta.12...3.0.0-beta.13) (2023-08-22)


### Bug Fixes

* **nuxt:** alias `clipboard` ([73a4168](https://github.com/dargmuesli/vio/commit/73a4168fb136437f54af1d2ac700aae3233a6a20))

# [3.0.0-beta.12](https://github.com/dargmuesli/vio/compare/3.0.0-beta.11...3.0.0-beta.12) (2023-08-21)


### Bug Fixes

* **deps:** upgrade ([8973e1a](https://github.com/dargmuesli/vio/commit/8973e1a598a9e35b9d254faf03fa9e2f62ea1095))

# [3.0.0-beta.11](https://github.com/dargmuesli/vio/compare/3.0.0-beta.10...3.0.0-beta.11) (2023-08-21)


### Bug Fixes

* **package:** use `vue-tsc` as dependency ([2d65544](https://github.com/dargmuesli/vio/commit/2d65544aa74a5495c0a86ac719814183167761e7))


### Features

* **app:** set `dayjs` locale on initialization ([bc5ad61](https://github.com/dargmuesli/vio/commit/bc5ad61d73e698e9e9ec3865fa0428a7e971c47c))

# [3.0.0-beta.10](https://github.com/dargmuesli/vio/compare/3.0.0-beta.9...3.0.0-beta.10) (2023-08-20)


### Features

* add polyfill ([2234bf5](https://github.com/dargmuesli/vio/commit/2234bf5f19aa0278770a11bab2bd48ff79d7e4e6))

# [3.0.0-beta.9](https://github.com/dargmuesli/vio/compare/3.0.0-beta.8...3.0.0-beta.9) (2023-08-20)


### Features

* **gtag:** set cookie flags ([dc095ef](https://github.com/dargmuesli/vio/commit/dc095ef200cdf1df184bcd1401153358d2a4df54))

# [3.0.0-beta.8](https://github.com/dargmuesli/vio/compare/3.0.0-beta.7...3.0.0-beta.8) (2023-08-18)


### Bug Fixes

* **header:** allow for undefined timezone ([e7b0ed1](https://github.com/dargmuesli/vio/commit/e7b0ed18870f899b08aae65c0891416b96abed87))

# [3.0.0-beta.7](https://github.com/dargmuesli/vio/compare/3.0.0-beta.6...3.0.0-beta.7) (2023-08-18)


### Bug Fixes

* **headers:** add timezone fallback ([e11382b](https://github.com/dargmuesli/vio/commit/e11382b829fd6d8d1de1d537a0b371023af3e255))
* **nuxt:** revert `stagingHost` to runtime configuration ([97f78ea](https://github.com/dargmuesli/vio/commit/97f78ea1a0eb90f71582ad8fa8561fc04a146000))
* **utils:** move csp functionality to server ([e726236](https://github.com/dargmuesli/vio/commit/e7262366a180e899ab4901ea3f4aeec642938305))

# [3.0.0-beta.6](https://github.com/dargmuesli/vio/compare/3.0.0-beta.5...3.0.0-beta.6) (2023-08-09)


### Bug Fixes

* **networking:** make timezone function more resilient ([3991d32](https://github.com/dargmuesli/vio/commit/3991d32c8fa0207bb3d6c15a78f5ec47dbfab216))
* **sitemap:** only exclude pages ([f0b0405](https://github.com/dargmuesli/vio/commit/f0b0405d9e70d71d686c9f00cf67578fe5513514))
* **types:** import type reference ([b07dc91](https://github.com/dargmuesli/vio/commit/b07dc91ec4518323b70d97642159a3aace89b932))

# [3.0.0-beta.5](https://github.com/dargmuesli/vio/compare/3.0.0-beta.4...3.0.0-beta.5) (2023-08-08)


### Bug Fixes

* **dayjs:** use default export only ([4a309ba](https://github.com/dargmuesli/vio/commit/4a309ba6e259b8a95524d924578689e7e55c0d81))
* **use-app-layout:** apply `seoMeta` if set only ([c0c26c2](https://github.com/dargmuesli/vio/commit/c0c26c2753ccd024d25fda9fde2199d90dc7027d))
* **vio-form:** use relative import path ([8feefa2](https://github.com/dargmuesli/vio/commit/8feefa26b9ca02a19951390f96e2c74bf1e4a9d1))

# [3.0.0-beta.4](https://github.com/dargmuesli/vio/compare/3.0.0-beta.3...3.0.0-beta.4) (2023-08-08)


### Bug Fixes

* **nuxt:** alias `dayjs` ([6acad0f](https://github.com/dargmuesli/vio/commit/6acad0fcce4df442a9974b9b5131cc0d83c8bf60))


### Features

* **nuxt:** add image module ([be73809](https://github.com/dargmuesli/vio/commit/be73809c5016a0043493d2f7add07001600564af))

# [3.0.0-beta.3](https://github.com/dargmuesli/vio/compare/3.0.0-beta.2...3.0.0-beta.3) (2023-08-08)


### Bug Fixes

* **nuxt:** make base url protocol variable ([d49606d](https://github.com/dargmuesli/vio/commit/d49606d3140fa3e31befe44cf8a3244575d3fd91))


* feat(app)!: rework configuration ([b10886e](https://github.com/dargmuesli/vio/commit/b10886e9159ff2ac446ac902e6cee6f5580b86f3))


### Features

* **nuxt:** enable link checker ([2665c2e](https://github.com/dargmuesli/vio/commit/2665c2e1d105ec58c59976453b94ebcfff66fdd0))
* **playground:** add favicons ([f49b859](https://github.com/dargmuesli/vio/commit/f49b859d5b4a8e7d87ed7c4f19c7da311616ac47))
* **playground:** make name more specific ([22e5bca](https://github.com/dargmuesli/vio/commit/22e5bcaf889c91316f3c04a974d6994cc3848d9a))
* **seo:** rework site metadata ([54f4e2e](https://github.com/dargmuesli/vio/commit/54f4e2e3d59aa4e328f545c2a61941b804bca6d2))
* **vio-link:** use `NuxtLinkLocale` ([cbab19e](https://github.com/dargmuesli/vio/commit/cbab19e35480f2a7bd7da65659257edfe998c81f))


### BREAKING CHANGES

* `appConfig` needs to be updated

# [3.0.0-beta.2](https://github.com/dargmuesli/vio/compare/3.0.0-beta.1...3.0.0-beta.2) (2023-08-07)


### Bug Fixes

* **components:** add vio directory ([27d61e3](https://github.com/dargmuesli/vio/commit/27d61e3c05877f8844dd5291dfdc2110f128e4a5))
* **error:** use `pre` element for stack trace ([084f58e](https://github.com/dargmuesli/vio/commit/084f58e6719464c282c89c9bbca327755976eecc))
* **error:** use app layout ([9c243c5](https://github.com/dargmuesli/vio/commit/9c243c5e53106d96923d2490348c27ac4a5b1a82))
* **layout:** center content ([4a0fc5d](https://github.com/dargmuesli/vio/commit/4a0fc5da24d2c7e4fe49716b280407020c7c1915))
* **tailwind:** remove line clamp plugin ([583872b](https://github.com/dargmuesli/vio/commit/583872badc908c85935bcc0e2208876a0e1d36fa))

# [3.0.0-beta.1](https://github.com/dargmuesli/vio/compare/2.0.1...3.0.0-beta.1) (2023-08-07)


### Bug Fixes

* **components:** add `Vio` prefix ([75846d4](https://github.com/dargmuesli/vio/commit/75846d45adaed75f5c21746e33b4226c3a007b67))


* feat(app)!: move configuration to `vio` key ([f747b44](https://github.com/dargmuesli/vio/commit/f747b44033abf37b3a370ca6de6ff20af6736af6))


### Features

* add types ([74254c2](https://github.com/dargmuesli/vio/commit/74254c29ac49d9b5b7343e54821673a501d3b8f6))
* **color-mode:** add class suffix ([8185cf8](https://github.com/dargmuesli/vio/commit/8185cf894dbaf0467ea78f07a9cf792e9b9b37a8))
* **components:** add content ([a71c5a1](https://github.com/dargmuesli/vio/commit/a71c5a1473bbdc11ee3f930ba7d174a03fafb081))
* **composables:** add new content ([989ce0b](https://github.com/dargmuesli/vio/commit/989ce0b47654bfd146fe2e286f8e2ac98b352680))
* **headers:** use app configuration's csp ([83460e0](https://github.com/dargmuesli/vio/commit/83460e0980a2266627c808c6ada2faea4513eb34))
* **i18n:** add translations ([f74e122](https://github.com/dargmuesli/vio/commit/f74e122a4733bb41dae146bf90df80e39f6e4bac))
* **nuxt:** add staging host to runtime configuration ([c4f6d65](https://github.com/dargmuesli/vio/commit/c4f6d65713abf5603ee5d229b1bf37222ec4fa6b))
* **nuxt:** add timezone cookie ([7498784](https://github.com/dargmuesli/vio/commit/7498784f43dbb40d0633b754112aa4d10f6d0e45))
* **nuxt:** use page transition ([8537239](https://github.com/dargmuesli/vio/commit/8537239ecc08257b989e5d62fb16bbfa13d332eb))
* **plugins:** add content ([e8360fa](https://github.com/dargmuesli/vio/commit/e8360fadf80d71a9dd97011dbe3bcdd67e3b6569))
* **store:** add pinia ([5c182c2](https://github.com/dargmuesli/vio/commit/5c182c238e996f74dbbb3c6251e0aa98452f419e))
* **tailwindcss:** add plugins ([9750686](https://github.com/dargmuesli/vio/commit/97506864c31739335e9b19d82cf41b820b94f139))
* **utils:** add content ([587be69](https://github.com/dargmuesli/vio/commit/587be69b6e78cc1ce123b4aa817b35f219a50402))


### BREAKING CHANGES

* the app configuration needs to be updates

## [2.0.1](https://github.com/dargmuesli/vio/compare/2.0.0...2.0.1) (2023-08-01)


### Bug Fixes

* **app:** declare module ([99f0e0d](https://github.com/dargmuesli/vio/commit/99f0e0d4b93697d948ef100234f631796cd3b6e1))

# [2.0.0](https://github.com/dargmuesli/vio/compare/1.16.0...2.0.0) (2023-08-01)


### Bug Fixes

* **app:** remove `siteName` property ([dde0874](https://github.com/dargmuesli/vio/commit/dde087433d00d520c8bb7e996e29df169ffee9a6))
* **i18n:** enable browser language detection ([b04b862](https://github.com/dargmuesli/vio/commit/b04b8624eede0d9d9d0dcd45b308ba615f1138af))


* feat(legal)!: extract components ([853a00e](https://github.com/dargmuesli/vio/commit/853a00e4051d2da13cf2412dffb9cec403e733cd))


### Features

* **legal:** optimize components ([cc32b55](https://github.com/dargmuesli/vio/commit/cc32b5500c99495cca0f22fee28319cdcaa50470))
* **prose:** remove scheme variant ([457a259](https://github.com/dargmuesli/vio/commit/457a259b66928650f9a7d2ee2a8827667e755a30))


### BREAKING CHANGES

* changes to app configuration required

# [2.0.0-beta.3](https://github.com/dargmuesli/vio/compare/2.0.0-beta.2...2.0.0-beta.3) (2023-08-01)


### Bug Fixes

* **app:** remove `siteName` property ([dde0874](https://github.com/dargmuesli/vio/commit/dde087433d00d520c8bb7e996e29df169ffee9a6))

# [2.0.0-beta.2](https://github.com/dargmuesli/vio/compare/2.0.0-beta.1...2.0.0-beta.2) (2023-07-31)


### Bug Fixes

* **app:** cast locale type ([a9ecea6](https://github.com/dargmuesli/vio/commit/a9ecea6ec92800f5d4db1c3946e53e5581f25188))
* **error:** correct locale value ([06e9ee5](https://github.com/dargmuesli/vio/commit/06e9ee5be11116c6923490dcb1c9a73c96f81573))
* **i18n:** add quotation marks around string with escaped character ([919fdef](https://github.com/dargmuesli/vio/commit/919fdefc8c71f7f921a2346f09227c948dcc6369))
* **i18n:** enable browser language detection ([bf71fe9](https://github.com/dargmuesli/vio/commit/bf71fe95ae73b2a0c39a2ed25d8cfd55704b3857))
* **legal:** update email address ([790d266](https://github.com/dargmuesli/vio/commit/790d26639ebaf3b93f025a6bc6607e3f4c5ec49b))
* **package:** export locales ([5fc992b](https://github.com/dargmuesli/vio/commit/5fc992b42e6b8ff6d64001f54f9d553fa5a0a406))
* **playgroud:** add package link ([579a6ad](https://github.com/dargmuesli/vio/commit/579a6ad882524933c06ad603d1613b7ca0b0a5af))
* schedule release ([e05af95](https://github.com/dargmuesli/vio/commit/e05af955709950e448b5b3a7a2287f4b5f399344))
* schedule release ([599e1df](https://github.com/dargmuesli/vio/commit/599e1df15f5e5c162118557b9546010153504a9b))
* schedule release ([7b04fa6](https://github.com/dargmuesli/vio/commit/7b04fa63e6fb0f9152f481dedc61e387e1dd915d))
* schedule release ([cdb235c](https://github.com/dargmuesli/vio/commit/cdb235c52baf819b32b80ce59f910c8b6ea83bfb))
* schedule release ([453505e](https://github.com/dargmuesli/vio/commit/453505eb470927428847e890c210639a100e5b04))
* schedule release ([069e637](https://github.com/dargmuesli/vio/commit/069e637c4d30fe3e3ed443d680949c89698d05b3))
* schedule release ([8d26d80](https://github.com/dargmuesli/vio/commit/8d26d80eb438c1b2b691e0577ccb159c94675fd7))
* schedule release ([c788e8b](https://github.com/dargmuesli/vio/commit/c788e8bb0e6e8a962c4e9059e83c15f38793c9d4))
* schedule release ([114cd7c](https://github.com/dargmuesli/vio/commit/114cd7c3567ba827f98ac27f1ad615bbcbe76aab))
* **test:** configure testing by runtime ([f965316](https://github.com/dargmuesli/vio/commit/f96531656d071ea9da14aac576da79cc61026175))
* **vio-app:** use single child for `NuxtLayout` ([de90064](https://github.com/dargmuesli/vio/commit/de90064a92c765bf77716c83af201a996f82c005))


### Features

* **app:** add og image component property ([9283fad](https://github.com/dargmuesli/vio/commit/9283fad4ed1a7fcce8768412986cc4803abaee33))
* **app:** add test id ([f69cf4e](https://github.com/dargmuesli/vio/commit/f69cf4ef526779a1c8f343179693340525efe61e))
* **deps:** upgrade to nuxt-seo-kit v2 beta ([eaeee01](https://github.com/dargmuesli/vio/commit/eaeee0189c80e3049991241a690d907f9d3e43da))
* **error:** add stacktrace ([e84f8cb](https://github.com/dargmuesli/vio/commit/e84f8cbaae5688d4e31885f575d8ca5179ffd523))
* **i18n:** export constants ([d69177f](https://github.com/dargmuesli/vio/commit/d69177fbaea99077bda2e96078995064719a6903))
* **nuxt-seo-kit:** use nuxt-og-image v2 ([3b8e662](https://github.com/dargmuesli/vio/commit/3b8e66276e0172b336f38c4c5af8ad1964f6dc1a))
* **nuxt:** run production on port 3001 ([43485c5](https://github.com/dargmuesli/vio/commit/43485c5d3517d80c4fca319a30322661a16f8e89))
* **sitemap:** exclude api paths ([6185a3e](https://github.com/dargmuesli/vio/commit/6185a3e3d04d566d02773c18e10b3aec9223b4b0))


### Performance Improvements

* **i18n:** use lazy loading ([853dbe1](https://github.com/dargmuesli/vio/commit/853dbe11196ddef709cd6f30f4c247822b02de61))

# [2.0.0-beta.1](https://github.com/dargmuesli/vio/compare/1.10.4...2.0.0-beta.1) (2023-05-07)


### Bug Fixes

* **i18n:** enable browser language detection ([b04b862](https://github.com/dargmuesli/vio/commit/b04b8624eede0d9d9d0dcd45b308ba615f1138af))


* feat(legal)!: extract components ([853a00e](https://github.com/dargmuesli/vio/commit/853a00e4051d2da13cf2412dffb9cec403e733cd))


### Features

* **legal:** optimize components ([cc32b55](https://github.com/dargmuesli/vio/commit/cc32b5500c99495cca0f22fee28319cdcaa50470))
* **prose:** remove scheme variant ([457a259](https://github.com/dargmuesli/vio/commit/457a259b66928650f9a7d2ee2a8827667e755a30))


### BREAKING CHANGES

* changes to app configuration required

# [1.16.0](https://github.com/dargmuesli/vio/compare/1.15.0...1.16.0) (2023-07-31)


### Bug Fixes

* **i18n:** enable browser language detection ([bf71fe9](https://github.com/dargmuesli/vio/commit/bf71fe95ae73b2a0c39a2ed25d8cfd55704b3857))


### Features

* **sitemap:** exclude api paths ([6185a3e](https://github.com/dargmuesli/vio/commit/6185a3e3d04d566d02773c18e10b3aec9223b4b0))

# [1.15.0](https://github.com/dargmuesli/vio/compare/1.14.2...1.15.0) (2023-07-31)


### Features

* **i18n:** export constants ([d69177f](https://github.com/dargmuesli/vio/commit/d69177fbaea99077bda2e96078995064719a6903))

## [1.14.2](https://github.com/dargmuesli/vio/compare/1.14.1...1.14.2) (2023-07-28)


### Bug Fixes

* **package:** export locales ([5fc992b](https://github.com/dargmuesli/vio/commit/5fc992b42e6b8ff6d64001f54f9d553fa5a0a406))

## [1.14.1](https://github.com/dargmuesli/vio/compare/1.14.0...1.14.1) (2023-07-28)


### Bug Fixes

* **app:** cast locale type ([a9ecea6](https://github.com/dargmuesli/vio/commit/a9ecea6ec92800f5d4db1c3946e53e5581f25188))
* **i18n:** add quotation marks around string with escaped character ([919fdef](https://github.com/dargmuesli/vio/commit/919fdefc8c71f7f921a2346f09227c948dcc6369))
* **playgroud:** add package link ([579a6ad](https://github.com/dargmuesli/vio/commit/579a6ad882524933c06ad603d1613b7ca0b0a5af))
* schedule release ([e05af95](https://github.com/dargmuesli/vio/commit/e05af955709950e448b5b3a7a2287f4b5f399344))

# [1.14.0](https://github.com/dargmuesli/vio/compare/1.13.0...1.14.0) (2023-07-27)


### Features

* **app:** add og image component property ([9283fad](https://github.com/dargmuesli/vio/commit/9283fad4ed1a7fcce8768412986cc4803abaee33))

# [1.13.0](https://github.com/dargmuesli/vio/compare/1.12.0...1.13.0) (2023-07-27)


### Features

* **deps:** upgrade to nuxt-seo-kit v2 beta ([eaeee01](https://github.com/dargmuesli/vio/commit/eaeee0189c80e3049991241a690d907f9d3e43da))

# [1.12.0](https://github.com/dargmuesli/vio/compare/1.11.7...1.12.0) (2023-07-26)


### Features

* **error:** add stacktrace ([e84f8cb](https://github.com/dargmuesli/vio/commit/e84f8cbaae5688d4e31885f575d8ca5179ffd523))
* **nuxt-seo-kit:** use nuxt-og-image v2 ([3b8e662](https://github.com/dargmuesli/vio/commit/3b8e66276e0172b336f38c4c5af8ad1964f6dc1a))

## [1.11.7](https://github.com/dargmuesli/vio/compare/1.11.6...1.11.7) (2023-07-26)


### Bug Fixes

* **error:** correct locale value ([06e9ee5](https://github.com/dargmuesli/vio/commit/06e9ee5be11116c6923490dcb1c9a73c96f81573))

## [1.11.6](https://github.com/dargmuesli/vio/compare/1.11.5...1.11.6) (2023-07-26)


### Bug Fixes

* schedule release ([599e1df](https://github.com/dargmuesli/vio/commit/599e1df15f5e5c162118557b9546010153504a9b))

## [1.11.5](https://github.com/dargmuesli/vio/compare/1.11.4...1.11.5) (2023-07-15)


### Bug Fixes

* schedule release ([7b04fa6](https://github.com/dargmuesli/vio/commit/7b04fa63e6fb0f9152f481dedc61e387e1dd915d))

## [1.11.4](https://github.com/dargmuesli/vio/compare/1.11.3...1.11.4) (2023-07-01)


### Bug Fixes

* **vio-app:** use single child for `NuxtLayout` ([de90064](https://github.com/dargmuesli/vio/commit/de90064a92c765bf77716c83af201a996f82c005))

## [1.11.3](https://github.com/dargmuesli/vio/compare/1.11.2...1.11.3) (2023-07-01)


### Bug Fixes

* schedule release ([cdb235c](https://github.com/dargmuesli/vio/commit/cdb235c52baf819b32b80ce59f910c8b6ea83bfb))

## [1.11.2](https://github.com/dargmuesli/vio/compare/1.11.1...1.11.2) (2023-06-22)


### Bug Fixes

* **test:** configure testing by runtime ([f965316](https://github.com/dargmuesli/vio/commit/f96531656d071ea9da14aac576da79cc61026175))

## [1.11.1](https://github.com/dargmuesli/vio/compare/1.11.0...1.11.1) (2023-06-22)


### Reverts

* Revert "Merge pull request #12 from dargmuesli/renovate/master-nuxtjs-i18n-8.x" ([10d2a77](https://github.com/dargmuesli/vio/commit/10d2a77ebd11378e7538b72a76e6d7c0c16c9a23)), closes [#12](https://github.com/dargmuesli/vio/issues/12)

# [1.11.0](https://github.com/dargmuesli/vio/compare/1.10.11...1.11.0) (2023-06-21)


### Features

* **app:** add test id ([f69cf4e](https://github.com/dargmuesli/vio/commit/f69cf4ef526779a1c8f343179693340525efe61e))
* **nuxt:** run production on port 3001 ([43485c5](https://github.com/dargmuesli/vio/commit/43485c5d3517d80c4fca319a30322661a16f8e89))

## [1.10.11](https://github.com/dargmuesli/vio/compare/1.10.10...1.10.11) (2023-06-18)


### Performance Improvements

* **i18n:** use lazy loading ([853dbe1](https://github.com/dargmuesli/vio/commit/853dbe11196ddef709cd6f30f4c247822b02de61))

## [1.10.10](https://github.com/dargmuesli/vio/compare/1.10.9...1.10.10) (2023-06-18)


### Bug Fixes

* **legal:** update email address ([790d266](https://github.com/dargmuesli/vio/commit/790d26639ebaf3b93f025a6bc6607e3f4c5ec49b))

## [1.10.9](https://github.com/dargmuesli/vio/compare/1.10.8...1.10.9) (2023-06-17)


### Bug Fixes

* schedule release ([453505e](https://github.com/dargmuesli/vio/commit/453505eb470927428847e890c210639a100e5b04))

## [1.10.8](https://github.com/dargmuesli/vio/compare/1.10.7...1.10.8) (2023-06-03)


### Bug Fixes

* schedule release ([069e637](https://github.com/dargmuesli/vio/commit/069e637c4d30fe3e3ed443d680949c89698d05b3))

## [1.10.7](https://github.com/dargmuesli/vio/compare/1.10.6...1.10.7) (2023-05-21)


### Bug Fixes

* schedule release ([8d26d80](https://github.com/dargmuesli/vio/commit/8d26d80eb438c1b2b691e0577ccb159c94675fd7))

## [1.10.6](https://github.com/dargmuesli/vio/compare/1.10.5...1.10.6) (2023-05-21)


### Bug Fixes

* schedule release ([c788e8b](https://github.com/dargmuesli/vio/commit/c788e8bb0e6e8a962c4e9059e83c15f38793c9d4))

## [1.10.5](https://github.com/dargmuesli/vio/compare/1.10.4...1.10.5) (2023-05-15)


### Bug Fixes

* schedule release ([114cd7c](https://github.com/dargmuesli/vio/commit/114cd7c3567ba827f98ac27f1ad615bbcbe76aab))

## [1.10.4](https://github.com/dargmuesli/vio/compare/1.10.3...1.10.4) (2023-05-06)


### Bug Fixes

* schedule release ([58075e5](https://github.com/dargmuesli/vio/commit/58075e54774da6cbf8cfaee402f8261fe9c16051))

## [1.10.3](https://github.com/dargmuesli/vio/compare/1.10.2...1.10.3) (2023-04-25)


### Bug Fixes

* **modal:** show modal in bottom right ([2cef74d](https://github.com/dargmuesli/vio/commit/2cef74d91c2d42fa7485464cdfe0d0e288ef9e86))
* **nuxt:** add sweetalert alias ([16a349f](https://github.com/dargmuesli/vio/commit/16a349f0406216b70ad1d0d1343f4b2e6bf4f9fb))

## [1.10.2](https://github.com/dargmuesli/vio/compare/1.10.1...1.10.2) (2023-04-25)


### Bug Fixes

* revert "chore(nuxt): add compiler option explanation comment" ([df91db3](https://github.com/dargmuesli/vio/commit/df91db31b163b47e72aed2e72942c621513c0f1a))
* revert "fix(typescript): enable es module interoperability" ([02669bc](https://github.com/dargmuesli/vio/commit/02669bc04877bdf6350dfa5051698320752f4585))

## [1.10.1](https://github.com/dargmuesli/vio/compare/1.10.0...1.10.1) (2023-04-25)


### Bug Fixes

* **typescript:** enable es module interoperability ([577d361](https://github.com/dargmuesli/vio/commit/577d361958c883cbf9523dd9bc189b13937028fe))

# [1.10.0](https://github.com/dargmuesli/vio/compare/1.9.0...1.10.0) (2023-04-25)


### Features

* **util:** add toast ([7f506a5](https://github.com/dargmuesli/vio/commit/7f506a5274a912e80c68c3e6272853dbaf61e6ca))

# [1.9.0](https://github.com/dargmuesli/vio/compare/1.8.3...1.9.0) (2023-04-24)


### Bug Fixes

* **deps:** update dargmuesli/github-actions action to v0.37.2 ([db61101](https://github.com/dargmuesli/vio/commit/db61101ee99bcc1b2108d9c859ca7da591089763))


### Features

* **components:** add button ([68e9fd2](https://github.com/dargmuesli/vio/commit/68e9fd2af681cbd19a63ff61eeb8eb9faf437a26))

## [1.8.3](https://github.com/dargmuesli/vio/compare/1.8.2...1.8.3) (2023-04-22)


### Bug Fixes

* schedule release ([81c5213](https://github.com/dargmuesli/vio/commit/81c52135f779e3646a581158c67e91986bcbf82a))

## [1.8.2](https://github.com/dargmuesli/vio/compare/1.8.1...1.8.2) (2023-04-14)


### Bug Fixes

* move app and layout to components ([64729ff](https://github.com/dargmuesli/vio/commit/64729ff74d6e2c0019e9c8f2d36eef896ae68ca0))

## [1.8.1](https://github.com/dargmuesli/vio/compare/1.8.0...1.8.1) (2023-04-14)


### Bug Fixes

* **package:** export app ([0b69fd0](https://github.com/dargmuesli/vio/commit/0b69fd0a370d4b88ac44bb32147707e4aee69afc))

# [1.8.0](https://github.com/dargmuesli/vio/compare/1.7.1...1.8.0) (2023-04-14)


### Features

* add app.vue content ([a2e9684](https://github.com/dargmuesli/vio/commit/a2e9684d86758eed4b358aa6944b4e062627b3b9))
* add composables ([0dc4e1f](https://github.com/dargmuesli/vio/commit/0dc4e1f06e6b0fce57041b023754b534d111c912))
* add pages ([dc32d3c](https://github.com/dargmuesli/vio/commit/dc32d3c078ba44a9c525bb279d9f71c377e9bfc5))
* move custom properties to app configuration ([c39d210](https://github.com/dargmuesli/vio/commit/c39d210439f9a7199f9eb7e15a1507f32ebc91f0))

## [1.7.1](https://github.com/dargmuesli/vio/compare/1.7.0...1.7.1) (2023-04-12)


### Bug Fixes

* **package:** export error component ([d758991](https://github.com/dargmuesli/vio/commit/d758991ee5435a48f1a2e422bafde6887991ae50))

# [1.7.0](https://github.com/dargmuesli/vio/compare/1.6.1...1.7.0) (2023-04-12)


### Bug Fixes

* **package:** export tailwind configuration ([2eb54a4](https://github.com/dargmuesli/vio/commit/2eb54a4988d97c0c9cce5a2a32621e09dff5acb1))


### Features

* add error component ([ffc5205](https://github.com/dargmuesli/vio/commit/ffc5205ff5bed2eeac816760cdef27456d4fed09))

## [1.6.1](https://github.com/dargmuesli/vio/compare/1.6.0...1.6.1) (2023-04-12)


### Bug Fixes

* add stylelint ([a7ccb4a](https://github.com/dargmuesli/vio/commit/a7ccb4a73bfd15105a8f4a88519455fc9a06031f))
* **tailwind:** add assets ([bab95ee](https://github.com/dargmuesli/vio/commit/bab95ee53b5148aa595e5626d228e9344f31ffa6))

# [1.6.0](https://github.com/dargmuesli/vio/compare/1.5.0...1.6.0) (2023-04-12)


### Features

* **nuxt:** add modules ([c8bcf1d](https://github.com/dargmuesli/vio/commit/c8bcf1d8556d8e342e6452014d1974788937c224))

# [1.5.0](https://github.com/dargmuesli/vio/compare/1.4.0...1.5.0) (2023-04-12)


### Bug Fixes

* add docker configuration ([bd86427](https://github.com/dargmuesli/vio/commit/bd864271ba451c08b2fd3b03e7e39757bdf52258))
* **node:** use v18 ([5a2a2ae](https://github.com/dargmuesli/vio/commit/5a2a2aea91b0cc64a3fb016bc905820d834db58a))
* **package:** correct prepare ([7e4b910](https://github.com/dargmuesli/vio/commit/7e4b9102f181077a873a1fcef9561d75d639d39b))
* **playground:** correct app configuration ([9977410](https://github.com/dargmuesli/vio/commit/9977410a84c8901035522c6adde7de0366029e07))


### Features

* **css:** add tailwind ([3c2b599](https://github.com/dargmuesli/vio/commit/3c2b5995180edd730cd15b467de7981128fa530f))

# [1.4.0](https://github.com/dargmuesli/vio/compare/1.3.0...1.4.0) (2023-04-11)


### Features

* **app:** use site name ([f36de1b](https://github.com/dargmuesli/vio/commit/f36de1bf1c04a3aad851a54018f384eeb4a452f3))
* **nuxt:** add style and typescript configuration ([0af7b63](https://github.com/dargmuesli/vio/commit/0af7b63b25247928a8d00de04e05e61d9cef710b))
* **utils:** add constants ([e5465a8](https://github.com/dargmuesli/vio/commit/e5465a865116add971645b5742446af29f83397e))

# [1.3.0](https://github.com/dargmuesli/vio/compare/1.2.3...1.3.0) (2023-04-11)


### Features

* add components ([7094232](https://github.com/dargmuesli/vio/commit/7094232adcca7fa773693467b70bdb4d2684e0e7))
* add layout ([d14a70a](https://github.com/dargmuesli/vio/commit/d14a70a0283998a65e74e8b5222cfa2b8e42d2a0))

## [1.2.3](https://github.com/dargmuesli/vio/compare/1.2.2...1.2.3) (2023-04-11)


### Bug Fixes

* schedule release ([03c4b3f](https://github.com/dargmuesli/vio/commit/03c4b3f70df809924a4f71d0e4dad459f25395f0))

## [1.2.2](https://github.com/dargmuesli/vio/compare/1.2.1...1.2.2) (2023-04-04)


### Bug Fixes

* **package:** depend on vue-gtag ([d8c8e45](https://github.com/dargmuesli/vio/commit/d8c8e4555749da5e51e76e75994a0afdd2415ac5))

## [1.2.1](https://github.com/dargmuesli/vio/compare/1.2.0...1.2.1) (2023-04-04)


### Bug Fixes

* **package:** export plugins ([43f2a09](https://github.com/dargmuesli/vio/commit/43f2a0957cd090caeb8e71e7c22e6f49a5110327))

# [1.2.0](https://github.com/dargmuesli/vio/compare/1.1.0...1.2.0) (2023-04-04)


### Features

* **nuxt:** configure nitro to compress assets ([4b5ddea](https://github.com/dargmuesli/vio/commit/4b5ddead238a229d88d72e4e6109496ef2741de1))

# [1.1.0](https://github.com/dargmuesli/vio/compare/1.0.1...1.1.0) (2023-04-04)


### Features

* **i18n:** add locales ([8f34cea](https://github.com/dargmuesli/vio/commit/8f34ceae2b39c1de300df0e5e32bbc7547d3e766))
* **plugin:** add gtag ([111b6b8](https://github.com/dargmuesli/vio/commit/111b6b83c48fdd8496455f919228339029454adb))

## [1.0.1](https://github.com/dargmuesli/vio/compare/v1.0.0...1.0.1) (2023-04-04)


### Bug Fixes

* schedule release ([3d7b71b](https://github.com/dargmuesli/vio/commit/3d7b71b9d670dce95827b6646a15fc4ee4b4a378))

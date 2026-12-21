# syntax=docker/dockerfile:1@sha256:572cebbc2b15e6f84c077742952674889cb63cd5e9b80abdffcbe587b6f19183

#############
# Create base image.

FROM node:26.15.0-alpine@sha256:86e5f875d14818ce8131f24a3e8936c20694140045b8f03b645e60534852424e AS base-image

# The `CI` environment variable must be set for pnpm to run in headless mode
ENV CI=true

WORKDIR /srv/app/

# renovate: datasource=repology depName=alpine_edge/mkcert
ARG MKCERT_VERSION="1.4.4-r31"
RUN --mount=type=cache,id=apk-cache,target=/var/cache/apk \
    apk add --repository=https://dl-cdn.alpinelinux.org/alpine/edge/testing \
      mkcert="${MKCERT_VERSION}" \
    && npm i -g pnpm


#############
# Serve Nuxt in development mode.

FROM base-image AS development

ENV CI=false

RUN mkdir \
        /srv/.pnpm-store \
        /srv/app/node_modules \
    && chown node:node \
        /srv/.pnpm-store \
        /srv/app \
        /srv/app/node_modules

VOLUME /srv/.pnpm-store
VOLUME /srv/app
VOLUME /srv/app/node_modules

# hadolint ignore=DL3066
USER node

ENTRYPOINT ["/srv/app/docker-entrypoint.sh"]
CMD ["pnpm", "run", "--dir", "src", "dev", "--host", "0.0.0.0"]
EXPOSE 3000

# TODO: support healthcheck while starting (https://github.com/nuxt/framework/issues/6915)
# HEALTHCHECK --interval=10s --start-period=60s CMD wget -O /dev/null https://app.localhost:3000/api/healthcheck || exit 1


########################
# Prepare Nuxt.

FROM base-image AS prepare

COPY ./pnpm-lock.yaml ./package.json ./pnpm-workspace.yaml ./
# COPY ./patches ./patches

RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
    pnpm fetch

COPY ./ ./

RUN pnpm install --offline


########################
# Build for Node deployment.

FROM prepare AS build-node

ENV NODE_ENV=production
RUN pnpm run --dir src build:node


# ########################
# # Build for static deployment.

# FROM prepare AS build-static

# ARG NUXT_PUBLIC_I18N_BASE_URL=https://app.localhost:3002
# ENV NUXT_PUBLIC_I18N_BASE_URL=${NUXT_PUBLIC_I18N_BASE_URL}

# ENV NODE_ENV=production
# RUN pnpm run --dir src build:static


########################
# Build for static e2e test.

FROM prepare AS build-static-test

ARG NUXT_PUBLIC_I18N_BASE_URL=https://app.localhost:3002
ENV NUXT_PUBLIC_I18N_BASE_URL=${NUXT_PUBLIC_I18N_BASE_URL}

ENV NODE_ENV=test
RUN pnpm run --dir src build:static:test


########################
# Build testing library.

FROM prepare AS build-test

ENV NODE_ENV=production
RUN pnpm run --dir tests build


########################
# Nuxt: lint

FROM prepare AS lint

RUN pnpm -r run lint


# ########################
# # Nuxt: test (unit)

# FROM prepare AS test-unit

# RUN pnpm -r run test


########################
# Nuxt: test (e2e, base-image)

FROM mcr.microsoft.com/playwright:v1.66.1 AS test-e2e-base-image

# The `CI` environment variable must be set for pnpm to run in headless mode
ENV CI=true
ENV PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1

WORKDIR /srv/app/

# renovate: datasource=deb distro=ubuntu depName=mkcert suite=resolute
ENV MKCERT_VERSION="1.4.4-1ubuntu2"
RUN npm i -g pnpm \
  && apt-get update && apt-get install --no-install-recommends -y mkcert="${MKCERT_VERSION}" \
  && rm -rf /var/lib/apt/lists/*


########################
# Nuxt: test (e2e)

FROM test-e2e-base-image AS test-e2e_development

ARG USER_NAME=e2e
ARG USER_ID=1000
ARG GROUP_ID=1000

RUN groupadd -g $GROUP_ID -o $USER_NAME \
    && useradd -m -l -u $USER_ID -g $GROUP_ID -o -s /bin/bash $USER_NAME \
    && mkdir \
        /srv/.pnpm-store \
        /srv/app/node_modules \
    && chown $USER_ID:$GROUP_ID \
        /srv/.pnpm-store \
        /srv/app/node_modules

USER $USER_NAME

VOLUME /srv/.pnpm-store
VOLUME /srv/app
VOLUME /srv/app/node_modules

ENTRYPOINT ["/srv/app/docker-entrypoint.sh"]


########################
# Nuxt: test (e2e, preparation)

FROM test-e2e-base-image AS test-e2e-prepare

COPY --from=prepare /srv/app/ ./


# ########################
# # Nuxt: test (e2e, development)

# FROM test-e2e-prepare AS test-e2e-dev

# # a rebuild is necessary because the node image we're pulling dependencies from uses alpine linux while here we use debian
# RUN pnpm -r rebuild

# ENV NODE_ENV=development

# RUN pnpm run --dir tests test:e2e:server:dev


########################
# Nuxt: test (e2e, node)

FROM test-e2e-prepare AS test-e2e-node

COPY --from=build-node /srv/app/src/playground/.output ./src/playground/.output

RUN pnpm run --dir tests test:e2e:server:node


########################
# Nuxt: test (e2e, static)

FROM test-e2e-prepare AS test-e2e-static

COPY --from=build-static-test /srv/app/src/playground/.output/public ./src/playground/.output/public

RUN pnpm run --dir tests test:e2e:server:static


#######################
# Collect build, lint and test results.

FROM base-image AS collect

# COPY --from=build-node --chown=node /srv/app/src/.output ./.output
# COPY --from=build-node --chown=node /srv/app/src/node/server/node.mjs ./node/server/node.mjs
COPY --from=build-node --chown=node /srv/app/src/package.json ./package.json
# COPY --from=build-static /srv/app/src/.output/public ./.output/public
# COPY --from=build-static /srv/app/package.json /dev/null
COPY --from=build-test /srv/app/package.json /dev/null
COPY --from=lint /srv/app/package.json /dev/null
# COPY --from=test-unit /srv/app/package.json /dev/null
# COPY --from=test-e2e-dev /srv/app/package.json /dev/null
COPY --from=test-e2e-node /srv/app/package.json /dev/null
COPY --from=test-e2e-static /srv/app/package.json /dev/null


# #######################
# # Provide a web server.

# FROM nginx:1.25.2-alpine AS production

# WORKDIR /usr/share/nginx/html

# COPY ./docker/nginx.conf /etc/nginx/nginx.conf

# COPY --from=collect /srv/app/.output/public/ ./

# HEALTHCHECK --interval=10s CMD wget -O /dev/null https://app.localhost:3000/api/healthcheck || exit 1
# EXPOSE 3000
# LABEL org.opencontainers.image.source="https://github.com/dargmuesli/vio"
# LABEL org.opencontainers.image.description="A Nuxt layer."


# #######################
# # Provide a web server.
# # Requires node (cannot be static) as the server acts as backend too.

# FROM collect AS production

# ENV NODE_ENV=production

# # Update dependencies.
# RUN apk update \
#     && apk upgrade --no-cache

# ENTRYPOINT ["pnpm"]
# CMD ["run", "start:node"]
# HEALTHCHECK --interval=10s CMD wget -O /dev/null https://app.localhost:3000/api/healthcheck || exit 1
# EXPOSE 3000
# LABEL org.opencontainers.image.source="https://github.com/dargmuesli/vio"
# LABEL org.opencontainers.image.description="A Nuxt layer."

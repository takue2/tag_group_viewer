FROM node:18-alpine AS base

RUN apk add --no-cache libc6-compat && \
npm install -g pnpm

WORKDIR /app
COPY package.json pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile

WORKDIR /app
COPY . .
RUN pnpm build

RUN ls -la

FROM base AS runner
ENV NODE_ENV production

WORKDIR /app
RUN addgroup --system --gid 1001 nodejs && \
adduser --system --uid 1001 nodejs && \
mkdir .next && \
chown nodejs:nodejs .next
COPY --from=base --chown=nodejs:nodejs /app/.next/standalone ./
COPY --from=base --chown=nodejs:nodejs /app/.next/static ./.next/static

USER nodejs
EXPOSE 3000
ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
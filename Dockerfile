FROM node:24 as build
WORKDIR /app
COPY ./package.json .
COPY ./yarn.lock .
RUN yarn install --frozen-lockfile
COPY . .
RUN yarn build

FROM node:24 AS deps
WORKDIR /app
COPY --from=build /app/package.json .
COPY --from=build /app/yarn.lock .
RUN yarn install --frozen-lockfile --production

FROM node:24
WORKDIR /app
COPY --from=build /app/dist ./dist
COPY --from=deps /app/package.json .
COPY --from=deps /app/yarn.lock .
COPY --from=deps /app/node_modules ./node_modules
ENV DOTENV_CONFIG_QUIET=true
EXPOSE 3000
CMD ["yarn","start"]
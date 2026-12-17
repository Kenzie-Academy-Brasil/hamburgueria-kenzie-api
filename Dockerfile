FROM node:22-slim
WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile --production
COPY server.js db.json ./
RUN chown -R node:node /app
USER node
CMD ["node", "server.js"]

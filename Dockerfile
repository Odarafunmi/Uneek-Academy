# Uneek Academy — web app (Next.js)
#
#   docker build -t uneek-web .
#   docker run -p 3000:3000 -e CHAT_BACKEND_URL=http://your-chat-host:8000 uneek-web
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci || npm install
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app ./
EXPOSE 3000
CMD ["npm", "run", "start"]

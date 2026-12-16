FROM node:24-alpine as builder

LABEL maintainer="quentin T'JAMPENS <quentin@tjampens.dev>"

WORKDIR /app

COPY . .

RUN npm ci

RUN npm run build


FROM nginx:stable-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
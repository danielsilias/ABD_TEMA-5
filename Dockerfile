# Etapa 1: Construir la aplicación Angular
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build --configuration=production

# Etapa 2: Servir la app con NGINX
FROM nginx:alpine
COPY --from=build /app/dist/frontend-microservices /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
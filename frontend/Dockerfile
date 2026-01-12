FROM node:20-alpine AS builder
WORKDIR /app

COPY package*.json ./
# Using npm install because package-lock.json is not present
RUN npm install

COPY . .
RUN npm run build -- --configuration production

FROM nginx:1.25-alpine
COPY --from=builder /app/dist/gym-tracker /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

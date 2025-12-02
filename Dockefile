# 1. Build the frontend
FROM node:22-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build


# 2. Serve with Nginx on port 5173
FROM nginx:1.27-alpine

# Replace default config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy build output from Vite
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 5173

CMD ["nginx", "-g", "daemon off;"]

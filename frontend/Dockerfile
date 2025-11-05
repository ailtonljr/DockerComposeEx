# Stage 1: Build the React application
FROM node:18-alpine AS builder

WORKDIR /app

ARG REACT_APP_API_URL
ENV REACT_APP_API_URL=${REACT_APP_API_URL}

COPY package*.json ./

RUN npm install

COPY . .

RUN CI=false npm run build

# Stage 2: Serve the static files with Nginx
FROM nginx:stable-alpine

COPY --from=builder /app/build /usr/share/nginx/html

# Nginx will serve on port 80 by default
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

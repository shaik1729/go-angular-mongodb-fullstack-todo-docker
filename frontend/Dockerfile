# Stage 1: Install dependencies
FROM node:18-alpine as dependencies

WORKDIR /app

# Copy package files
COPY frontend/package*.json ./

# Install dependencies
RUN npm install

# Stage 2: Build the Angular app
FROM node:18-alpine as builder

WORKDIR /app

# Copy package files and install dependencies
COPY --from=dependencies /app/package*.json ./
RUN npm install

# Copy the rest of the application
COPY frontend/ .

# Build the app
RUN npm run build -- --output-path=dist

# Stage 3: Serve using Nginx
FROM nginx:alpine

# Copy the built app from the builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Remove default nginx config
RUN rm /etc/nginx/conf.d/default.conf

# Copy our custom nginx config
COPY nginx/nginx.conf /etc/nginx/conf.d/

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]

FROM node:18-alpine

# Install supervisord
RUN apk add --no-cache supervisor

WORKDIR /app

# Copy package files
COPY frontend/package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application
COPY frontend/ .

# Copy supervisord configuration
COPY frontend/supervisord.conf /etc/supervisord.conf

# Change ownership of the app directory (node user already exists in base image)
RUN chown -R node:node /app

# Expose port 4200
EXPOSE 4200

# Start supervisord
CMD ["/usr/bin/supervisord", "-c", "/etc/supervisord.conf"]

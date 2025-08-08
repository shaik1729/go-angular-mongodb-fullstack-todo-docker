# Build stage
FROM golang:1.21-alpine AS builder

# Set the working directory
WORKDIR /app

# Copy go mod and sum files
COPY backend/go.mod backend/go.sum ./

# Download all dependencies
RUN go mod download

# Copy the source code
COPY backend/ .

# Build the application
RUN CGO_ENABLED=0 GOOS=linux go build -o todo-app

# Final stage
FROM alpine:latest

# Install supervisor
RUN apk add --no-cache supervisor

# Create necessary directories
RUN mkdir -p /etc/supervisor/conf.d

# Set working directory
WORKDIR /app

# Copy the binary from builder
COPY --from=builder /app/todo-app .

# Copy supervisor config
COPY backend/supervisord.conf /etc/supervisor/conf.d/supervisord.conf

# Expose port
EXPOSE 8080

# Start the application using supervisor
CMD ["/usr/bin/supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]

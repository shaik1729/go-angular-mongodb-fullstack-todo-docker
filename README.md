# Todo Application

A full-stack todo application built with Angular frontend, Go backend, MongoDB database, and Redis caching, all containerized with Docker.

## Architecture

- **Frontend**: Angular 18 with Bootstrap for responsive UI
- **Backend**: Go with Gin framework for RESTful API
- **Database**: MongoDB for persistent data storage
- **Cache**: Redis for caching and session management
- **Reverse Proxy**: Nginx for routing and load balancing
- **Containerization**: Docker with multi-service orchestration

## Features

- ✅ Create new todos
- ✅ Mark todos as completed/incomplete
- ✅ Delete todos
- ✅ Real-time todo list updates
- ✅ Responsive design with Bootstrap
- ✅ RESTful API with full CRUD operations
- ✅ MongoDB integration with proper error handling
- ✅ CORS support for cross-origin requests

## Quick Start

### Prerequisites

- Docker and Docker Compose
- Git

### Running the Application

1. Clone the repository:
```bash
git clone <repository-url>
cd todo-app
```

2. Start all services:
```bash
docker-compose up -d
```

3. Access the application:
- **Frontend**: http://localhost:8000
- **API**: http://localhost:8000/api

4. Stop the application:
```bash
docker-compose down
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| POST | `/api/todos` | Create a new todo |
| PUT | `/api/todos/:id` | Update a todo |
| DELETE | `/api/todos/:id` | Delete a todo |

### Request/Response Examples

**Create Todo:**
```bash
curl -X POST http://localhost:8000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Docker", "completed": false}'
```

**Get All Todos:**
```bash
curl http://localhost:8000/api/todos
```

## Services

### Frontend (Angular)
- **Port**: 4200 (internal), 8000 (external via nginx)
- **Framework**: Angular 18 with TypeScript
- **UI**: Bootstrap for responsive design
- **Features**: Todo CRUD operations, real-time updates

### Backend (Go)
- **Port**: 8080 (internal)
- **Framework**: Gin web framework
- **Database**: MongoDB with Go driver
- **Cache**: Redis client integration
- **Features**: RESTful API, CORS support, error handling

### Database (MongoDB)
- **Port**: 27017 (internal)
- **Database**: `todo`
- **Collection**: `todos`
- **Persistence**: Docker volume mounted

### Cache (Redis)
- **Port**: 6379 (internal)
- **Use**: Session management and caching
- **Persistence**: Docker volume mounted

### Reverse Proxy (Nginx)
- **Port**: 80 (internal), 8000 (external)
- **Function**: Routes `/api/*` to backend, `/*` to frontend
- **Features**: Load balancing, static file serving

## Development

### Local Development Setup

1. **Backend Development:**
```bash
cd backend
go mod tidy
go run main.go
```

2. **Frontend Development:**
```bash
cd frontend
npm install
npm start
```

3. **Database:**
```bash
# Start MongoDB locally
docker run -d -p 27017:27017 --name mongo mongo:latest

# Start Redis locally
docker run -d -p 6379:6379 --name redis redis:alpine
```

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `8080` | Backend server port |
| `MONGODB_URI` | `mongodb://localhost:27017/todo` | MongoDB connection string |
| `REDIS_ADDR` | `localhost:6379` | Redis server address |

## Docker Configuration

### Services Overview

- **nginx**: Reverse proxy and load balancer
- **angular-frontend**: Angular development server
- **go-backend**: Go API server
- **mongo**: MongoDB database
- **redis**: Redis cache

### Volumes

- `mongo-data`: MongoDB data persistence
- `redis-data`: Redis data persistence

### Networks

- `todo-network`: Internal communication between services

## SSL Configuration

The application currently runs on HTTP. To enable HTTPS with SSL certificates:

### Prerequisites

You need the following SSL certificate files:
- `cert.pem` - SSL certificate
- `fullchain.pem` - Full certificate chain
- `privkey.pem` - Private key

### Setup Instructions

1. **Place SSL certificates** in the project root directory:
```
todo-app/
├── cert.pem
├── fullchain.pem
├── privkey.pem
└── ...
```

2. **Update nginx configuration** (`nginx/conf.d/http.conf`):

Add SSL configuration to the server block:
```nginx
server {
    listen 80;
    listen 443 ssl http2;
    server_name your-domain.com;

    # SSL Configuration
    ssl_certificate /etc/nginx/ssl/fullchain.pem;
    ssl_certificate_key /etc/nginx/ssl/privkey.pem;
    
    # SSL Security Settings
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512;
    ssl_prefer_server_ciphers off;
    ssl_session_cache shared:SSL:10m;
    ssl_session_timeout 10m;
    
    # Redirect HTTP to HTTPS
    if ($scheme != "https") {
        return 301 https://$host$request_uri;
    }

    # ... rest of your existing configuration
}
```

3. **Update docker-compose.yml** to mount SSL certificates:
```yaml
nginx:
  build:
    context: .
    dockerfile: nginx/Dockerfile
  ports:
    - "80:80"
    - "443:443"  # Add HTTPS port
  volumes:
    - ./cert.pem:/etc/nginx/ssl/cert.pem:ro
    - ./fullchain.pem:/etc/nginx/ssl/fullchain.pem:ro
    - ./privkey.pem:/etc/nginx/ssl/privkey.pem:ro
  depends_on:
    - go-backend
    - angular-frontend
```

4. **Restart the application**:
```bash
docker-compose down
docker-compose up -d
```

### SSL Certificate Sources

You can obtain SSL certificates from:
- **Let's Encrypt** (free): Use Certbot to generate certificates
- **Cloudflare** (free): For domains using Cloudflare DNS
- **Commercial CAs**: Purchase from providers like DigiCert, Comodo, etc.

### Security Notes

- Keep private keys secure and never commit them to version control
- Regularly renew certificates before expiration
- Use strong SSL/TLS configurations
- Consider implementing HSTS headers for additional security

## Troubleshooting

### Common Issues

1. **Port already in use:**
```bash
# Check what's using port 8000
lsof -i :8000
# Kill the process or change the port in docker-compose.yml
```

2. **MongoDB connection issues:**
```bash
# Check MongoDB logs
docker-compose logs mongo
# Restart MongoDB service
docker-compose restart mongo
```

3. **Frontend not loading:**
```bash
# Check Angular logs
docker-compose logs angular-frontend
# Rebuild frontend container
docker-compose build angular-frontend
```

4. **API not responding:**
```bash
# Check backend logs
docker-compose logs go-backend
# Verify backend health
curl http://localhost:8000/api/todos
```

### Logs

View logs for all services:
```bash
docker-compose logs -f
```

View logs for specific service:
```bash
docker-compose logs -f go-backend
docker-compose logs -f angular-frontend
docker-compose logs -f nginx
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

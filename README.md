# Containerized Todo Application

A full-stack, containerized Todo application built with Angular, Go, MongoDB, Redis, and Nginx.

## Architecture

- **Frontend**: Angular (SPA)
- **Backend**: Go (REST API)
- **Database**: MongoDB
- **Caching**: Redis
- **Reverse Proxy**: Nginx
- **Process Management**: Supervisor

## Prerequisites

- Docker
- Docker Compose

## Getting Started

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd todo-app
   ```

2. Start the application:
   ```bash
   docker-compose up --build
   ```

3. Access the application:
   - Frontend: http://localhost:8000
   - Backend API: http://localhost:8000/api
   - MongoDB: localhost:27017
   - Redis: localhost:6379

## Project Structure

```
todo-app/
├── backend/           # Go backend service
│   ├── config/       # Configuration files
│   ├── handlers/     # Request handlers
│   ├── models/       # Data models
│   ├── Dockerfile    # Backend Dockerfile
│   └── main.go       # Main application file
│
├── frontend/         # Angular frontend
│   ├── src/          # Source files
│   └── Dockerfile    # Frontend Dockerfile
│
├── nginx/            # Nginx configuration
│   └── nginx.conf    # Nginx config
│
└── docker-compose.yml # Docker Compose configuration
```

## API Endpoints

- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

## Development

### Backend Development

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   go mod download
   ```

3. Run the server:
   ```bash
   go run main.go
   ```

### Frontend Development

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   ng serve
   ```

## Deployment

The application is configured to be deployed using Docker Compose. The `docker-compose.yml` file defines all the necessary services and their configurations.

## Environment Variables

### Backend

- `MONGODB_URI`: MongoDB connection string (default: `mongodb://mongo-db:27017/todo`)
- `REDIS_ADDR`: Redis address (default: `redis-cache:6379`)
- `PORT`: Port to run the server on (default: `8080`)

## License

This project is licensed under the MIT License.

# AI Chat Application

A modern web-based chat interface for AI models built with Node.js and Express.

## Features

- Clean, responsive chat interface using Bootstrap
- Support for multiple AI models (GPT-3.5, GPT-4, Claude, Gemini)
- Full-screen chat layout
- Docker containerization support
- Easy development workflow with Make commands

## Project Structure

```
ai-chat/
├── public/
│   ├── index.html      # Main chat interface
│   └── style.css       # Custom styles
├── src/
│   └── server.js       # Express server
├── .env                # Environment variables
├── Dockerfile          # Docker configuration
├── Makefile           # Build and deployment commands
└── package.json       # Node.js dependencies
```

## Prerequisites

- Node.js 18+
- npm
- Docker (optional)
- Make (optional, for convenience commands)

## Installation

### Using npm

1. Install dependencies:
```bash
npm install
```

2. Start the application:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:3000`

### Using Make commands

```bash
make install    # Install dependencies
make start      # Start the application
make dev        # Start with auto-reload (development mode)
```

### Using Docker

1. Build the Docker image:
```bash
make build
# or
docker build -t ai-chat .
```

2. Run the container:
```bash
make run
# or
docker run -d --name ai-chat-container -p 3000:3000 ai-chat
```

3. Access the application at `http://localhost:3000`

## Available Make Commands

| Command | Description |
|---------|-------------|
| `make help` | Show all available commands |
| `make install` | Install npm dependencies |
| `make start` | Start the application |
| `make dev` | Start development server with auto-reload |
| `make build` | Build Docker image |
| `make run` | Run Docker container |
| `make stop` | Stop Docker container |
| `make clean` | Clean up Docker resources |
| `make logs` | Show container logs |
| `make docker-dev` | Build and run in one command |
| `make deps` | Check for outdated dependencies |
| `make security` | Check for security vulnerabilities |

## Configuration

The application uses environment variables for configuration:

- `PORT`: Server port (default: 3000)

Create a `.env` file in the root directory to customize settings:

```
PORT=3000
```

## Development

1. Clone the repository
2. Install dependencies: `make install`
3. Start development server: `make dev`
4. Make your changes
5. The server will automatically reload on file changes

## Architecture

- **Frontend**: Static HTML with Bootstrap for responsive design
- **Backend**: Express.js server serving static files
- **Containerization**: Docker for easy deployment
- **Build System**: Makefile for common tasks

## Next Steps

This is a static template ready for AI integration. Future enhancements could include:

- API integration with AI model providers
- Real-time messaging with WebSockets
- Message history persistence
- User authentication
- Model switching functionality

## License

MIT License - see the LICENSE file for details.
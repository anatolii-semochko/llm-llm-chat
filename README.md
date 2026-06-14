# AI Chat Application

A modern web-based chat interface for AI models built with React and Node.js.

## Features

- Modern React-based frontend with component architecture
- Clean, responsive chat interface using Bootstrap 5
- Support for multiple AI models (GPT-3.5, GPT-4, Claude, Gemini)
- Full-screen chat layout with real-time messaging UI
- Local asset bundling with Vite
- Docker containerization support
- Easy development workflow with Make commands

## Project Structure

```
ai-chat/
├── src/
│   ├── components/     # React components
│   │   ├── ChatWindow.jsx
│   │   ├── MessageInput.jsx
│   │   ├── Message.jsx
│   │   ├── MessageList.jsx
│   │   └── ModelList.jsx
│   ├── pages/          # Page components
│   │   └── ChatPage.jsx
│   ├── styles/         # CSS styles
│   │   └── main.css
│   ├── utils/          # Utility functions
│   ├── App.jsx         # Main app component
│   └── main.jsx        # React entry point
├── server/
│   └── server.js       # Express server
├── dist/               # Built React app (generated)
├── index.html          # Vite HTML template
├── vite.config.js      # Vite configuration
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

2. Development mode (runs both React dev server and Express server):
```bash
npm run dev
```
- React dev server: `http://localhost:3001`
- Express server: `http://localhost:3000`

3. Production build and start:
```bash
npm run build
npm start
```
- Production server: `http://localhost:3000`

### Using Make commands

```bash
make install    # Install dependencies
make dev        # Start development mode (client + server)
make client     # Start React dev server only
make server     # Start Express server only
make build      # Build React application
make start      # Start production server
```

### Using Docker

1. Build the Docker image:
```bash
make docker-build
# or
docker build -t ai-chat .
```

2. Run the container:
```bash
make docker-run
# or
docker run -d --name ai-chat-container -p 3000:3000 ai-chat
```

3. Access the application at `http://localhost:3000`

## Available Make Commands

| Command | Description |
|---------|-------------|
| `make help` | Show all available commands |
| `make install` | Install npm dependencies |
| `make dev` | Start development mode (client + server) |
| `make client` | Start React dev server only |
| `make server` | Start Express server only |
| `make build` | Build React application |
| `make start` | Start production server |
| `make docker-build` | Build Docker image |
| `make docker-run` | Run Docker container |
| `make docker-stop` | Stop Docker container |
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

- **Frontend**: React 18 with Vite for fast development and building
- **Backend**: Express.js server serving built React app
- **Styling**: Bootstrap 5 and FontAwesome for responsive design
- **Build System**: Vite for React bundling, Make for convenience commands
- **Containerization**: Docker for easy deployment

## Development Workflow

1. **Development**: Run `make dev` to start both React dev server (port 3001) and Express server (port 3000)
2. **Building**: Run `make build` to create production build in `dist/` folder
3. **Production**: Run `make start` to serve built app from Express server
4. **Docker**: Use `make docker-dev` for containerized development

## Next Steps

This is a React template ready for AI integration. Future enhancements could include:

- API integration with AI model providers (OpenAI, Anthropic, Google)
- Real-time messaging with WebSockets
- Message history persistence with database
- User authentication and sessions
- Model switching functionality
- Streaming responses from AI models

## License

MIT License - see the LICENSE file for details.
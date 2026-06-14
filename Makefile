# AI Chat Makefile
.PHONY: help install start dev build run stop clean logs ps client server

APP_NAME = ai-chat
DOCKER_IMAGE = $(APP_NAME)
DOCKER_CONTAINER = $(APP_NAME)-container
PORT = 3000

# Default target
help: ## Show this help message
	@echo "Available commands:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-15s\033[0m %s\n", $$1, $$2}'

install: ## Install dependencies
	npm install

build: ## Build React application
	npm run build

start: ## Start production server
	npm start

dev: ## Start development servers (client + server)
	npm run dev

client: ## Start development React client only
	npm run client

server: ## Start development server only
	npm run server

# Docker commands
docker-build: build ## Build Docker image
	docker build -t $(DOCKER_IMAGE) .

docker-run: ## Run Docker container
	docker run -d --name $(DOCKER_CONTAINER) -p $(PORT):$(PORT) $(DOCKER_IMAGE)

docker-stop: ## Stop Docker container
	docker stop $(DOCKER_CONTAINER) || true
	docker rm $(DOCKER_CONTAINER) || true

clean: ## Clean up Docker images and containers
	docker stop $(DOCKER_CONTAINER) || true
	docker rm $(DOCKER_CONTAINER) || true
	docker rmi $(DOCKER_IMAGE) || true
	docker system prune -f

logs: ## Show Docker container logs
	docker logs -f $(DOCKER_CONTAINER)

ps: ## Show running containers
	docker ps

# Combined commands
docker-dev: docker-build docker-run ## Build and run Docker container

restart: docker-stop docker-run ## Restart Docker container

# Development helpers
deps: ## Check for outdated dependencies
	npm outdated

security: ## Check for security vulnerabilities
	npm audit

fix: ## Fix security vulnerabilities
	npm audit fix
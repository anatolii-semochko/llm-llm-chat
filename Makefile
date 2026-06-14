.PHONY: help build dev start stop restart clean

help: ## Show this help message
	@echo "Available commands:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-15s\033[0m %s\n", $$1, $$2}'

start: ## Start production container
	docker-compose up -d

stop: ## Stop all containers
	docker-compose --profile dev down
	docker-compose down

dev: ## Start development container with hot reload
	@$(MAKE) stop
	docker-compose --profile dev up --build

build: ## Build and start production container
	@$(MAKE) stop
	docker-compose up --build -d

restart: ## Restart containers
	@$(MAKE) stop
	@$(MAKE) build
	@$(MAKE) start

clean: ## Clean containers and images
	docker-compose down -v --remove-orphans
	docker system prune -f

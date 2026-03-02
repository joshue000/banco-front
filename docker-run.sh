#!/bin/bash

# Docker Run Script for BancoFront
# Builds and runs the application container

set -e

IMAGE_NAME="banco-front"
CONTAINER_NAME="banco-front-container"
PORT="8080"

echo "=========================================="
echo "Starting BancoFront"
echo "=========================================="

# Build image
echo "Building image..."
docker build -t ${IMAGE_NAME} .

# Stop existing container
if [ "$(docker ps -aq -f name=${CONTAINER_NAME})" ]; then
    echo "Stopping existing container..."
    docker stop ${CONTAINER_NAME} 2>/dev/null || true
    docker rm ${CONTAINER_NAME} 2>/dev/null || true
fi

# Run container
echo "Starting container..."
docker run -d --name ${CONTAINER_NAME} -p ${PORT}:80 ${IMAGE_NAME}

echo ""
echo "Application running at: http://localhost:${PORT}"
echo "To stop: ./docker-stop.sh"
echo ""

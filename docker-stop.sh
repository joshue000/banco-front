#!/bin/bash

# Docker Stop Script for BancoFront
# This script stops and removes the Docker container

set -e

# Configuration
CONTAINER_NAME="banco-front-container"

echo "=========================================="
echo "Stopping Docker Container"
echo "=========================================="
echo "Container: ${CONTAINER_NAME}"
echo ""

# Check if container exists
if [ "$(docker ps -aq -f name=${CONTAINER_NAME})" ]; then
    # Stop the container
    docker stop ${CONTAINER_NAME}
    
    # Remove the container
    docker rm ${CONTAINER_NAME}
    
    echo ""
    echo "Container stopped and removed successfully"
else
    echo "Container not found or already stopped"
fi

echo ""

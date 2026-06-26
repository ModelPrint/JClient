// backend/Dockerfile - Docker container for JClient backend service
FROM node:18-alpine

WORKDIR /app

# Only copy package files first for better caching
COPY backend/package*.json ./

# Install dependencies (including nodemon for development)
RUN npm install

# Copy all application files
COPY backend/ ./

EXPOSE 3001

# Start backend with nodemon for auto-restart during development
CMD ["npm", "start"]
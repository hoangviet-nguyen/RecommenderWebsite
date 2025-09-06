FROM node:18-alpine

# docker Gruppe erstellen, falls nicht vorhanden
RUN addgroup -S docker || true

# Standarduser "node" der docker-Gruppe hinzufügen
RUN adduser node docker || true

WORKDIR /app

COPY . .
RUN npm install


EXPOSE 3000
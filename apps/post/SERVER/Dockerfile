
# Use the official Node.js image as the base image
FROM node:20.18-alpine

# Set the working directory inside the container
WORKDIR /home/app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./
# COPY .env ./.env

# Install the application dependencies
RUN npm install

# Copy the rest of the application files
COPY . .

# Build the NestJS application
# RUN npm run build

# Expose the application port
EXPOSE 8001

# Command to run the application
# CMD ["node", "dist/main"]
# CMD "npm run dev"

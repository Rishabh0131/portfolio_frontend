# Step 1: Build the Angular app
FROM node:20 AS builder

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./

#Run a clean install of the dependencies
RUN npm ci

# Copy all other project files
COPY . .

# Build Angular app for production
RUN npm run build --configuration=production

# Step 2: Serve the app using Nginx
FROM nginx:alpine

# Copy Angular dist output to Nginx folder
COPY --from=builder /app/dist/<your-app-name> /usr/share/nginx/html

# Copy custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

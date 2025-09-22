# 🌐 Portfolio Frontend Deployment Guide

 > This repository contains the **Angular frontend application** and a detailed guide to set up a **Linux VM** with **Docker**, **Git**, **Nginx**, and deploy the Angular app using **Docker** and **Nginx reverse proxy with SSL**.

---

## ⚡ Angular Development

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version **19.2.12**.

### 🚀 Development server
To start a local development server:
```bash
ng serve
````

Once running, open your browser at [http://localhost:4200](http://localhost:4200).
The app will automatically reload whenever you modify any source file.

---

### 🛠️ Code scaffolding

Generate a new component:

```bash
ng generate component component-name
```

For a list of schematics:

```bash
ng generate --help
```

---

### 📦 Building

Build the project:

```bash
ng build
```

Compiled artifacts will be stored in the `dist/` directory.
By default, builds are optimized for performance and speed.

---

### ✅ Running unit tests

Run unit tests with [Karma](https://karma-runner.github.io):

```bash
ng test
```

---

### 🔍 Running end-to-end tests

Run e2e tests:

```bash
ng e2e
```

---

# 🚀 Server Setup & Deployment

This section provides a **step-by-step guide** to set up a Linux VM and deploy the Angular app using **Docker + Nginx reverse proxy with SSL**.

---

## 📌 Section 1: Update & Secure the Server

```bash
# Allow SSH
sudo ufw allow 22

# Enable Firewall
sudo ufw enable

# Update system packages
sudo apt update && sudo apt upgrade -y
```

---

## 📌 Section 2: Install Docker

```bash
# Install Docker
sudo apt install docker.io -y

# Enable & Start Docker
sudo systemctl enable docker
sudo systemctl start docker

# Check Docker status
sudo systemctl status docker
```

---

## 📌 Section 3: Install Git

```bash
# Install Git
sudo apt install git -y

# Verify Git version
git --version
```

---

## 📌 Section 4: Install Nginx & Configure Firewall

```bash
# Install Nginx
sudo apt install nginx -y

# Start & Enable Nginx
sudo systemctl start nginx
sudo systemctl enable nginx

# Allow HTTP & HTTPS traffic
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 'Nginx Full'

# Verify Nginx status
systemctl status nginx
```

---

## 📌 Section 5: Clone Application Repository

```bash
cd /var/www
git clone <your-repo-link>
cd portfolio_frontend/
```

---

## 📌 Section 6: Build & Run Angular App with Docker

> ⚠️ **Important:** Ensure your `Dockerfile` is correctly configured before running the commands.

```bash
# Build Docker image
sudo docker build -t angular-app .

# Run container (map port 8080 -> 80 inside container)
sudo docker run -d -p 127.0.0.1:8080:80 --name angular-container angular-app

# Check running containers
sudo docker ps

# Stop container
sudo docker stop angular-container

# Remove a container
sudo docker rm angular-container

# Check Docker images
sudo docker images

# Remove a specific image
sudo docker rmi <image_id> -f
```

---

## 📌 Section 7: Configure Nginx Reverse Proxy

Create a new site configuration file:

```bash
cd /etc/nginx/sites-available/
sudo nano < your-site-name > [exammple.com]
```

### Use the following configuration as reference:

> **Important:** Varies user-to-user, I have provided a very basic `Config File` example

```nginx
server {
    listen 80;
    server_name example.com www.example.com;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}

server {
    listen 443 ssl;
    server_name example.com www.example.com;

    ssl_certificate /etc/ssl/example.com.pem;
    ssl_certificate_key /etc/ssl/example.com.key;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

---

## 📌 Section 8: Enable Site & Reload Nginx

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/example.com /etc/nginx/sites-enabled/

# Remove default config
sudo rm /etc/nginx/sites-enabled/default

# Test & reload Nginx
sudo nginx -t && sudo systemctl reload nginx

# Verify with curl
curl -I https://example.com
```

---

## ✅ Final Notes

* Angular app runs in **Docker** at `127.0.0.1:8080`.
* **Nginx** reverse proxy serves it on ports **80 (HTTP)** and **443 (HTTPS)**.
* **SSL** certificates (`.pem` & `.key`) must be placed correctly in `/etc/ssl/`.

---


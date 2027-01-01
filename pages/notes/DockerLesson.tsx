
import MarkdownRenderer from "../../src/components/MarkdownRenderer"

const testMarkdown = String.raw`
# Docker — Containerization and Application Deployment

## Table of Contents

1. [Introduction to Docker](#1-introduction-to-docker)
2. [Why Do We Need Docker?](#2-why-do-we-need-docker)
3. [Understanding Containers](#3-understanding-containers)
4. [Docker Architecture](#4-docker-architecture)
5. [Docker Images](#5-docker-images)
6. [Docker Containers](#6-docker-containers)
7. [Dockerfile](#7-dockerfile)
8. [Docker Commands](#8-docker-commands)
9. [Docker Volumes](#9-docker-volumes)
10. [Docker Networking](#10-docker-networking)
11. [Docker Compose](#11-docker-compose)
12. [Docker Registry and Docker Hub](#12-docker-registry-and-docker-hub)
13. [Docker vs Virtual Machines](#13-docker-vs-virtual-machines)
14. [Real-World Docker Workflow](#14-real-world-docker-workflow)
15. [Key Takeaways](#15-key-takeaways)
16. [Knowledge Check](#16-knowledge-check)

---

# Phase 1 — Understanding Docker

## 1. Introduction to Docker

Imagine you have developed a web application on your computer.

Everything works perfectly.

Your application uses:

- Node.js
- React
- Express
- PostgreSQL
- Several npm packages

You send your project to your friend so they can run it on their computer.

But something goes wrong.

Your friend gets errors such as:

- Node.js version is different.
- A required package is missing.
- Environment variables are not configured.
- Database configuration is different.
- The application behaves differently on their operating system.

You might have heard the famous developer excuse:

**"But it works on my machine!"**

This is a common problem in software development.

Different computers and environments may have different configurations, dependencies, and software versions.

This is where Docker comes into the picture.

### 1.1 What Is Docker?

**Docker is a platform that allows developers to package applications along with their dependencies into lightweight, portable units called containers.**

These containers provide a consistent environment in which applications can run.

Instead of manually installing every dependency on another computer, you can package the application and its required environment into a Docker image.

That image can then be used to create containers on other systems that support Docker.

### 1.2 Understanding the Basic Idea

Imagine your application needs:

- Node.js 20
- Express
- Specific npm packages
- Application source code
- Environment configuration

Without Docker, you need to configure these things on every machine.

With Docker, you package the application and its required dependencies into an image.

${"```"}text
             WITHOUT DOCKER

       Developer Computer
              |
       Install Node.js
              |
       Install Dependencies
              |
       Configure Environment
              |
          Run App

       Another Computer
              |
       Repeat Everything
              |
        Possible Errors


              WITH DOCKER

       Developer Computer
              |
       Build Docker Image
              |
       Share Docker Image
              |
       +------+------+
       |             |
       v             v
    Computer A    Computer B
       |             |
       v             v
    Container     Container
       |             |
       v             v
    Run App       Run App
${"```"}

The goal is to make application deployment more consistent and predictable.

---

# Phase 2 — Why Do We Need Docker?

## 2. The Problem Docker Solves

Before understanding Docker technically, let's understand the problems it helps solve.

### 2.1 Dependency Conflicts

Imagine you are working on two projects.

Project A requires Node.js 18.

Project B requires Node.js 22.

Installing and switching between different runtime versions manually can become inconvenient.

Docker allows each application to use its own environment.

${"```"}text
              YOUR COMPUTER
                   |
          +--------+--------+
          |                 |
          v                 v
      Container A       Container B
          |                 |
       Node 18           Node 22
          |                 |
       Project A         Project B
${"```"}

Both applications can run independently without requiring the same Node.js version inside their respective containers.

### 2.2 Environment Differences

Applications may run differently in:

- Development environments.
- Testing environments.
- Staging environments.
- Production environments.

For example, your local machine might use one version of Python while the production server uses another.

Docker helps maintain a consistent application environment across these stages.

### 2.3 Difficult Deployment

Traditionally, deploying an application may require:

1. Installing the runtime.
2. Installing dependencies.
3. Configuring the environment.
4. Setting up services.
5. Configuring the application.
6. Starting the application.

Docker simplifies this by allowing developers to build an image once and run containers from that image in different environments.

### 2.4 Resource Efficiency

Virtual machines often require a complete guest operating system.

Docker containers share the host operating system's kernel.

Because of this, containers generally require fewer resources and start faster than traditional virtual machines.

### 2.5 Where Is Docker Useful?

- Application development.
- Testing environments.
- Backend deployment.
- Microservices architecture.
- CI/CD pipelines.
- Cloud infrastructure.
- Development team collaboration.

---

# Phase 3 — Understanding Containers

## 3. What Is a Container?

A container is an isolated environment in which an application runs.

It contains the application and the dependencies required to execute it.

However, a container is not a complete virtual machine.

Containers share the host operating system's kernel while using operating-system-level isolation.

### 3.1 How Does a Container Work?

Imagine you have a computer running Linux.

You want to run three applications:

- A Node.js application.
- A Python application.
- A PostgreSQL database.

Instead of installing and managing everything directly on the host, you can run each application inside a separate container.

${"```"}text
              HOST COMPUTER
          +----------------------+
          |                      |
          |    Host OS Kernel    |
          |                      |
          +----------------------+
          |          |           |
          v          v           v
      Container  Container   Container
          A          B           C
          |          |           |
        Node.js    Python    PostgreSQL
          |          |           |
        App A      App B       Database
${"```"}

Each container has its own isolated processes, filesystem view, networking configuration, and other resources.

### 3.2 Container Isolation

Docker uses Linux kernel features to isolate containers.

Two important concepts are:

**Namespaces**

Namespaces isolate resources such as:

- Processes.
- Network interfaces.
- Hostnames.
- Mount points.
- Users.

For example, a process inside one container does not normally see processes running inside another container.

**Control Groups (cgroups)**

Control groups help manage and limit resource usage.

For example, you can configure a container to use:

- A limited amount of memory.
- A limited amount of CPU.
- Specific resource limits.

These mechanisms help containers operate independently.

### 3.3 Are Containers Completely Independent?

No.

Containers share the host kernel, unlike virtual machines that typically run their own guest operating system kernel.

This makes containers lightweight, but it also means they depend on a compatible host kernel environment.

On Windows and macOS, Docker Desktop commonly uses a Linux virtual machine to run Linux containers.

---

# Phase 4 — Docker Architecture

## 4. Understanding Docker Architecture

Docker follows a client-server architecture.

Its main components are:

1. Docker Client.
2. Docker Daemon.
3. Docker Images.
4. Docker Containers.
5. Docker Registry.

Let's understand each one.

### 4.1 Docker Client

The Docker Client is the interface through which you interact with Docker.

For example, when you execute:

${"```"}bash
docker run nginx
${"```"}

You are using the Docker CLI.

The client sends instructions to the Docker daemon through the Docker API.

### 4.2 Docker Daemon

The Docker Daemon is a background service responsible for managing Docker objects.

It handles operations such as:

- Building images.
- Creating containers.
- Starting containers.
- Stopping containers.
- Managing networks.
- Managing volumes.

The daemon is commonly called dockerd.

### 4.3 Docker Images

An image is a read-only template containing the filesystem and configuration required to create a container.

For example, an image might contain:

- Ubuntu.
- Node.js.
- Application dependencies.
- Application source code.
- Startup instructions.

### 4.4 Docker Containers

A container is a runnable instance of an image.

You can create multiple containers from the same image.

### 4.5 Docker Registry

A registry stores and distributes Docker images.

Docker Hub is a popular public image registry.

You can download existing images or upload your own images.

### 4.6 Complete Docker Architecture

${"```"}text
                  USER
                    |
                    v
             Docker Client
               (CLI)
                    |
                    | Docker API
                    v
           +------------------+
           |  Docker Daemon   |
           |     dockerd      |
           +------------------+
                    |
          +---------+---------+
          |         |         |
          v         v         v
       Images   Containers  Networks
          |
          |
          v
      Docker Registry
       (Docker Hub)
          |
          v
      Download Images
${"```"}

### 4.7 What Happens When You Run a Docker Command?

Suppose you execute:

${"```"}bash
docker run nginx
${"```"}

A simplified workflow is:

1. Docker Client receives your command.
2. Docker Daemon checks whether the nginx image is available locally.
3. If the image is missing, Docker attempts to pull it from a configured registry.
4. Docker creates a container using the image.
5. Docker starts the container.
6. The nginx application starts running inside it.

---

# Phase 5 — Docker Images

## 5. Understanding Docker Images

A Docker image is a packaged template used to create containers.

Think of an image as a blueprint and a container as the running instance created from that blueprint.

For example:

- Docker image: Recipe.
- Docker container: Prepared dish.

The same recipe can be used to prepare multiple dishes.

Similarly, one Docker image can be used to create multiple containers.

### 5.1 Image vs Container

${"```"}text
             DOCKER IMAGE
            (Read-only Template)
                    |
           +--------+--------+
           |        |        |
           v        v        v
       Container Container Container
           1        2        3
           |        |        |
        Running  Running  Running
          App      App      App
${"```"}

An image does not normally change when you modify files inside a running container.

Those modifications belong to the container's writable layer.

### 5.2 Understanding Image Layers

Docker images are built using layers.

Each instruction in a Dockerfile may create a filesystem layer.

For example:

${"```"}dockerfile
FROM node:20

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

CMD ["npm", "start"]
${"```"}

A simplified representation:

${"```"}text
        Application Source Code
        -----------------------
        npm install Dependencies
        -----------------------
        Node.js Base Image
        -----------------------
        Base Filesystem
${"```"}

Docker uses a layered filesystem.

Layers can be reused between images, helping reduce storage requirements and speed up builds.

### 5.3 Image Tags

An image tag identifies a particular image version or variant.

For example:

${"```"}bash
docker pull node:20
docker pull node:22
docker pull nginx:latest
${"```"}

Here:

- node is the image name.
- 20 and 22 are tags.
- latest is a conventional tag, not a guarantee that the image is the newest or most secure version.

For production deployments, using a deliberately selected version or digest is generally more predictable than relying on latest.

---

# Phase 6 — Docker Containers

## 6. Working with Docker Containers

A Docker container is a running or stopped instance of an image.

You can create, start, stop, restart, inspect, and remove containers.

### 6.1 Creating a Container

Let's run an Nginx web server.

${"```"}bash
docker run nginx
${"```"}

Docker will:

1. Download the nginx image if needed.
2. Create a container.
3. Start the Nginx process.

By default, the container runs in the foreground.

### 6.2 Running in Background

Use the -d option:

${"```"}bash
docker run -d nginx
${"```"}

This starts the container in detached mode.

The terminal returns control while the container continues running in the background.

### 6.3 Assigning a Container Name

${"```"}bash
docker run -d --name my-web-server nginx
${"```"}

Now the container has a readable name:

my-web-server

### 6.4 Mapping Ports

Suppose Nginx listens on port 80 inside the container.

You want to access it using port 8080 on your computer.

Use:

${"```"}bash
docker run -d -p 8080:80 --name my-nginx nginx
${"```"}

The syntax is:

${"```"}text
-p HOST_PORT:CONTAINER_PORT
${"```"}

${"```"}text
        YOUR COMPUTER
       localhost:8080
              |
              |
              v
       Docker Port Mapping
              |
              v
       Container Port 80
              |
              v
          NGINX
${"```"}

Now open:

http://localhost:8080

You should see the Nginx welcome page.

### 6.5 Container Lifecycle

${"```"}text
              Docker Image
                   |
                   v
               Created
                   |
                   v
               Running
                   |
              +----+----+
              |         |
              v         v
             Stop     Restart
              |
              v
             Exit
              |
              v
            Remove
${"```"}

Common lifecycle commands:

${"```"}bash
# List running containers
docker ps

# List all containers
docker ps -a

# Stop a container
docker stop my-nginx

# Start an existing container
docker start my-nginx

# Restart a container
docker restart my-nginx

# Remove a stopped container
docker rm my-nginx

# View container logs
docker logs my-nginx

# Follow logs continuously
docker logs -f my-nginx

# Execute a command inside a running container
docker exec -it my-nginx sh
${"```"}

### 6.6 Important Concept: Container Persistence

A container's writable layer is temporary in the sense that removing the container removes that layer.

If you store important application data only inside a container, that data can be lost when the container is removed.

This is why Docker provides volumes and bind mounts.

We will understand them later.

---

# Phase 7 — Dockerfile

## 7. Understanding Dockerfile

So far, we have used existing Docker images such as nginx.

But what if you want to package your own application?

For that, Docker provides something called a Dockerfile.

A Dockerfile is a text file containing instructions used to build a Docker image.

It tells Docker:

- Which base image to use.
- Where to place application files.
- Which dependencies to install.
- Which port the application uses.
- What command should run when the container starts.

### 7.1 Example Project

Imagine you have a simple Node.js application.

Project structure:

${"```"}text
my-app/
|
|-- server.js
|-- package.json
|-- package-lock.json
|-- Dockerfile
${"```"}

**server.js**

${"```"}javascript
const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Hello from Docker!");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
${"```"}

**package.json**

${"```"}json
{
  "name": "docker-demo",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "express": "^4.21.0"
  }
}
${"```"}

### 7.2 Creating a Dockerfile

Create a file named Dockerfile:

${"```"}dockerfile
# Use Node.js as the base image
FROM node:20

# Set the working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application source code
COPY . .

# Document the application port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
${"```"}

Let's understand every instruction.

**FROM**

Defines the base image.

${"```"}dockerfile
FROM node:20
${"```"}

Docker starts building your image using Node.js 20 as its base.

**WORKDIR**

Sets the working directory inside the image.

${"```"}dockerfile
WORKDIR /app
${"```"}

Subsequent instructions will generally execute relative to this directory.

**COPY**

Copies files from your build context into the image.

${"```"}dockerfile
COPY package*.json ./
${"```"}

This copies package.json and package-lock.json when present.

**RUN**

Executes a command during image building.

${"```"}dockerfile
RUN npm install
${"```"}

This installs the application dependencies while building the image.

**EXPOSE**

Documents the port that the application is intended to listen on.

${"```"}dockerfile
EXPOSE 3000
${"```"}

Important: EXPOSE does not automatically publish the port to your host machine.

**CMD**

Defines the default command executed when a container starts.

${"```"}dockerfile
CMD ["npm", "start"]
${"```"}

### 7.3 Building a Docker Image

Open your terminal inside the project directory.

Run:

${"```"}bash
docker build -t my-node-app .
${"```"}

Explanation:

- docker build builds an image.
- -t assigns a name and optional tag.
- my-node-app is the image name.
- . represents the current directory as the build context.

### 7.4 Running Your Application

After building the image:

${"```"}bash
docker run -d -p 3000:3000 --name node-container my-node-app
${"```"}

Open your browser:

http://localhost:3000

Expected output:

${"```"}text
Hello from Docker!
${"```"}

Congratulations! You have packaged and run your own Node.js application inside a Docker container.

### 7.5 RUN vs CMD vs ENTRYPOINT

These instructions are commonly confused.

| Instruction | Purpose | When It Runs |
|---|---|---|
| RUN | Executes build commands | During image build |
| CMD | Defines default startup command | When container starts |
| ENTRYPOINT | Defines the main executable | When container starts |

Example:

${"```"}dockerfile
FROM ubuntu:24.04

RUN apt-get update

ENTRYPOINT ["echo"]

CMD ["Hello Docker"]
${"```"}

When the container starts, the result is:

${"```"}text
Hello Docker
${"```"}

The ENTRYPOINT defines the executable, while CMD supplies default arguments.

---

# Phase 8 — Essential Docker Commands

## 8. Docker Command Reference

Let's organize the commands you will use frequently.

### 8.1 Image Commands

${"```"}bash
# Download an image
docker pull nginx

# List local images
docker images

# Build an image
docker build -t my-app .

# Remove an image
docker rmi nginx

# View image details
docker image inspect nginx

# Tag an image
docker tag my-app username/my-app:v1

# Push an image
docker push username/my-app:v1
${"```"}

### 8.2 Container Commands

${"```"}bash
# Run a container
docker run nginx

# Run in background
docker run -d nginx

# List running containers
docker ps

# List all containers
docker ps -a

# Stop a container
docker stop container-name

# Start a container
docker start container-name

# Remove a container
docker rm container-name

# View logs
docker logs container-name

# Enter a container
docker exec -it container-name sh
${"```"}

### 8.3 System Commands

${"```"}bash
# Display Docker information
docker info

# Display Docker version
docker version

# Show disk usage
docker system df

# Remove unused containers, networks,
# dangling images and build cache
docker system prune
${"```"}

Be careful with cleanup commands. They can remove resources you may still need.

---

# Phase 9 — Docker Volumes

## 9. Understanding Docker Volumes

Remember that containers have their own writable filesystem layer.

What happens when you delete a container that contains important data?

The data stored only in its writable layer is deleted with it.

For example, imagine a PostgreSQL container storing customer information.

If the container is removed, you do not want to lose your database records.

Docker Volumes solve this problem.

### 9.1 What Is a Docker Volume?

A Docker volume is a persistent storage mechanism managed by Docker.

It allows data to exist independently of a container's lifecycle.

Even if a container is removed, the volume can remain available for another container.

### 9.2 How Do Volumes Work?

${"```"}text
           Docker Host
                |
        +---------------+
        |               |
        v               v
     Container       Volume
        |               |
        |               |
        +---- Mounted --+
                |
           Persistent Data
${"```"}

The container accesses the volume through a mount point.

### 9.3 Creating a Volume

${"```"}bash
docker volume create my-data
${"```"}

List volumes:

${"```"}bash
docker volume ls
${"```"}

Inspect a volume:

${"```"}bash
docker volume inspect my-data
${"```"}

### 9.4 Using a Volume

Let's create an Nginx container with a volume.

${"```"}bash
docker run -d \
  --name my-nginx \
  -p 8080:80 \
  -v my-data:/usr/share/nginx/html \
  nginx
${"```"}

Here:

- my-data is the Docker volume.
- /usr/share/nginx/html is the directory inside the container.
- The volume is mounted at that directory.

Data written to this mounted volume persists independently of the container.

### 9.5 Bind Mounts vs Volumes

Docker also supports bind mounts.

A bind mount connects a specific directory or file on your computer to a location inside a container.

| Feature | Volume | Bind Mount |
|---|---|---|
| Storage location | Managed by Docker | Specified by user |
| Host path | Managed internally | Explicit path |
| Common use | Persistent application data | Development and file sharing |
| Portability | Generally easier to manage | Depends on host path |

Example of a bind mount:

${"```"}bash
docker run -d \
  -v ./website:/usr/share/nginx/html \
  -p 8080:80 \
  nginx
${"```"}

Changes made to the website files on your computer can be reflected inside the container.

---

# Phase 10 — Docker Networking

## 10. Understanding Docker Networking

Suppose you have two containers:

- Backend API.
- PostgreSQL Database.

The backend needs to communicate with the database.

How do these containers communicate?

Docker provides networking features that allow containers to communicate with each other.

### 10.1 Docker Network

A Docker network allows containers to communicate using network connectivity.

Docker supports different network drivers.

Some commonly used drivers are:

- Bridge.
- Host.
- None.
- Overlay.

### 10.2 Bridge Network

Bridge networking is commonly used for containers running on the same Docker host.

Containers connected to the same user-defined bridge network can communicate with one another.

For example:

${"```"}text
             DOCKER HOST
                  |
           Custom Bridge
                  |
          +-------+-------+
          |               |
          v               v
      Backend           Database
      Container         Container
          |               |
          +------ TCP ----+
                  |
             Port 5432
${"```"}

### 10.3 Creating a Network

${"```"}bash
docker network create my-network
${"```"}

### 10.4 Running Containers on the Network

Run a database container:

${"```"}bash
docker run -d \
  --name my-db \
  --network my-network \
  -e POSTGRES_PASSWORD=secret \
  postgres
${"```"}

Run a backend container:

${"```"}bash
docker run -d \
  --name my-backend \
  --network my-network \
  my-node-app
${"```"}

The backend can connect to the database using its container name as the hostname:

${"```"}text
Host: my-db
Port: 5432
${"```"}

Docker's embedded DNS allows containers on a user-defined network to resolve one another by container name.

### 10.5 Other Network Drivers

| Driver | Purpose |
|---|---|
| Bridge | Communication between containers on one host |
| Host | Uses the host network namespace |
| None | Disables normal container networking |
| Overlay | Connects containers across multiple Docker hosts |

Overlay networking is useful in multi-host container environments.

---

# Phase 11 — Docker Compose

## 11. Understanding Docker Compose

Imagine your application has three components:

1. React frontend.
2. Node.js backend.
3. PostgreSQL database.

You could start each container separately using multiple docker run commands.

But managing all those commands becomes difficult.

What if you want to start the entire application with one command?

This is where Docker Compose is useful.

### 11.1 What Is Docker Compose?

Docker Compose is a tool for defining and running multi-container applications using a YAML configuration file.

Instead of manually creating every container, you describe the services, networks, volumes, and other settings in a file.

The conventional filename is:

${"```"}text
compose.yaml
${"```"}

### 11.2 Example Application

Imagine the following architecture:

${"```"}text
             WEB APPLICATION
                    |
          +---------+---------+
          |                   |
          v                   v
       Frontend             Backend
       React                Node.js
                              |
                              |
                              v
                          PostgreSQL
                           Database
${"```"}

### 11.3 Creating compose.yaml

${"```"}yaml
services:

  backend:
    build: ./backend
    ports:
      - "3000:3000"
    depends_on:
      - database

  database:
    image: postgres:16
    environment:
      POSTGRES_USER: admin
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: myapp
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
${"```"}

Let's understand this file.

**services**

Defines the containers that make up the application.

**backend**

Builds the backend image using the Dockerfile inside the backend directory.

**ports**

Maps host port 3000 to container port 3000.

**depends_on**

Defines a startup dependency between services.

Important: Basic depends_on ordering does not necessarily mean the database is ready to accept connections. Health checks and readiness handling may also be needed.

**database**

Uses an existing PostgreSQL image.

**environment**

Provides environment variables to the database container.

**volumes**

Creates persistent storage for PostgreSQL data.

### 11.4 Running Docker Compose

Start the application:

${"```"}bash
docker compose up
${"```"}

Run in the background:

${"```"}bash
docker compose up -d
${"```"}

Stop and remove the Compose application's containers and networks:

${"```"}bash
docker compose down
${"```"}

View running services:

${"```"}bash
docker compose ps
${"```"}

View logs:

${"```"}bash
docker compose logs
${"```"}

Follow logs:

${"```"}bash
docker compose logs -f
${"```"}

Rebuild images:

${"```"}bash
docker compose up --build
${"```"}

### 11.5 Why Is Docker Compose Useful?

- Manages multiple containers together.
- Reduces repetitive commands.
- Defines application infrastructure in one file.
- Makes development environments easier to reproduce.
- Automatically creates networks for services.
- Supports volumes and service dependencies.

---

# Phase 12 — Docker Registry and Docker Hub

## 12. Understanding Docker Registry

So far, we have built and run images locally.

But what if you want another developer or production server to use your image?

You need a way to store and distribute it.

A Docker registry provides this functionality.

A registry is a system that stores and distributes container images.

### 12.1 What Is Docker Hub?

Docker Hub is a hosted registry service where developers can find, download, and publish container images.

For example, popular images include:

- nginx
- ubuntu
- node
- python
- postgres
- redis

### 12.2 Pulling an Image

To download an image:

${"```"}bash
docker pull nginx
${"```"}

Docker downloads the image from the configured registry.

### 12.3 Pushing Your Own Image

First, log in:

${"```"}bash
docker login
${"```"}

Tag your image:

${"```"}bash
docker tag my-node-app username/my-node-app:v1
${"```"}

Push it:

${"```"}bash
docker push username/my-node-app:v1
${"```"}

Another developer can download it using:

${"```"}bash
docker pull username/my-node-app:v1
${"```"}

They can then create a container from that image.

---

# Phase 13 — Docker vs Virtual Machines

## 13. Docker Containers vs Virtual Machines

Docker containers and virtual machines both provide isolation, but they work differently.

### 13.1 Understanding Virtual Machines

A virtual machine is a software-based computer that runs on a physical machine.

It generally contains:

- Virtual hardware.
- A guest operating system.
- Libraries and dependencies.
- Applications.

A hypervisor manages the virtual machines.

### 13.2 Virtual Machine Architecture

${"```"}text
             PHYSICAL COMPUTER
                    |
                    v
                Hypervisor
                    |
          +---------+---------+
          |                   |
          v                   v
        VM 1                 VM 2
          |                   |
      Guest OS             Guest OS
          |                   |
       Libraries            Libraries
          |                   |
       Application          Application
${"```"}

### 13.3 Docker Architecture

${"```"}text
             HOST COMPUTER
                   |
                   v
               Host OS
                   |
                   v
              Docker Engine
                   |
          +--------+--------+
          |                 |
          v                 v
       Container 1       Container 2
          |                 |
       Application       Application
       Dependencies      Dependencies
${"```"}

Containers share the host kernel, while traditional VMs generally have separate guest operating systems.

### 13.4 Comparison

| Feature | Docker Containers | Virtual Machines |
|---|---|---|
| Architecture | Share host kernel | Separate guest OS |
| Startup | Usually faster | Usually slower |
| Resource usage | Generally lower | Generally higher |
| Isolation | OS-level isolation | Hardware virtualization |
| Portability | High across compatible environments | High across compatible hypervisors |
| OS flexibility | Kernel compatibility required | Can run different guest OS kernels |
| Typical use | Application deployment | Full OS environments |

### 13.5 Can Docker Replace Virtual Machines?

Not completely.

Containers and virtual machines solve related but different problems.

Containers are useful for packaging and running applications efficiently.

Virtual machines are useful when you need stronger isolation boundaries or different operating system environments.

In fact, Docker Desktop itself commonly uses a virtual machine on macOS and Windows to run Linux containers.

Both technologies can work together.

---

# Phase 14 — Real-World Docker Workflow

## 14. How Docker Is Used in Real Projects

Let's connect everything we have learned.

Imagine you are building a full-stack application.

Your project contains:

- React frontend.
- Node.js backend.
- PostgreSQL database.

You want another developer to run the entire project without manually installing all the dependencies.

### 14.1 Development Workflow

${"```"}text
          Developer Writes Code
                   |
                   v
            Create Dockerfile
                   |
                   v
             Build Image
                   |
                   v
            Run Container
                   |
                   v
             Test Application
${"```"}

### 14.2 Deployment Workflow

${"```"}text
              SOURCE CODE
                   |
                   v
              Dockerfile
                   |
                   v
              Docker Build
                   |
                   v
              Docker Image
                   |
                   v
              Docker Registry
                   |
                   v
             Production Server
                   |
                   v
             Docker Container
                   |
                   v
             Running Application
${"```"}

### 14.3 Docker in CI/CD

Docker also integrates with CI/CD pipelines.

For example, when a developer pushes code to GitHub:

1. GitHub Actions detects the new commit.
2. The pipeline runs tests.
3. Docker builds an image.
4. The image is pushed to a registry.
5. A deployment system pulls the image.
6. The new application version is deployed.

This helps automate application delivery.

### 14.4 Docker and Microservices

In a microservices architecture, each service can be packaged into its own container.

For example:

${"```"}text
                APPLICATION
                     |
          +----------+----------+
          |          |          |
          v          v          v
       User       Product      Order
       Service    Service      Service
          |          |          |
       Docker     Docker      Docker
       Container  Container   Container
          |          |          |
          +----------+----------+
                     |
              Communication
                     |
               Database / APIs
${"```"}

Each service can be built, deployed, scaled, and updated independently.

However, Docker itself does not automatically provide complete microservice orchestration.

For managing containers across multiple machines, tools such as Kubernetes are commonly used.

---

# Phase 15 — Important Concepts to Remember

## 15. Key Takeaways

Let's summarize the most important Docker concepts.

1. **Docker:** A platform for packaging and running applications in containers.
2. **Container:** An isolated, runnable environment created from an image.
3. **Image:** A read-only template used to create containers.
4. **Dockerfile:** A file containing instructions to build an image.
5. **Docker Daemon:** The background service that manages Docker resources.
6. **Docker Client:** The interface used to communicate with Docker.
7. **Docker Volume:** Persistent storage that exists independently of a container.
8. **Docker Network:** Allows containers to communicate.
9. **Docker Compose:** Defines and manages multi-container applications.
10. **Docker Registry:** Stores and distributes Docker images.
11. **Docker Hub:** A popular hosted image registry.
12. **Docker and VMs:** Containers share the host kernel, while traditional VMs run guest operating systems.

### 15.1 The Most Important Difference

Remember these three concepts:

${"```"}text
       Dockerfile
           |
           | Build
           v
       Docker Image
           |
           | Run
           v
       Docker Container
${"```"}

- Dockerfile tells Docker how to build an image.
- Image is the packaged application template.
- Container is the runnable instance of that image.

This is the foundation of Docker.

---

# Phase 16 — Knowledge Check

## 16. Test Your Understanding

Try answering these questions without looking at the explanations above.

### Question 1

What is the main purpose of Docker?

- A. To write frontend applications.
- B. To package and run applications in containers.
- C. To replace programming languages.
- D. To create databases only.

**Answer:** B. To package and run applications in containers.

### Question 2

What is a Docker image?

- A. A running application.
- B. A physical server.
- C. A read-only template used to create containers.
- D. A network connection.

**Answer:** C. A read-only template used to create containers.

### Question 3

Which file contains instructions for building a Docker image?

- A. package.json
- B. Dockerfile
- C. index.html
- D. compose.lock

**Answer:** B. Dockerfile.

### Question 4

What does the following command do?

${"```"}bash
docker run -d -p 8080:80 nginx
${"```"}

- A. Deletes the Nginx image.
- B. Runs Nginx in the background and maps host port 8080 to container port 80.
- C. Builds an image.
- D. Stops an existing container.

**Answer:** B.

### Question 5

What is the purpose of Docker Volumes?

- A. To increase CPU speed.
- B. To provide persistent storage.
- C. To create network connections.
- D. To build images.

**Answer:** B. To provide persistent storage.

### Question 6

Which tool helps manage multiple containers using a YAML configuration file?

- A. Docker Compose
- B. Git
- C. npm
- D. Express

**Answer:** A. Docker Compose.

### Question 7

What is the main difference between a Docker image and a container?

**Answer:** An image is a template used to create containers, whereas a container is a runnable instance of that image.

### Question 8

Why are Docker containers generally lighter than traditional virtual machines?

**Answer:** Containers share the host operating system kernel instead of each running a separate guest OS kernel.

### Question 9

What is the purpose of Docker Hub?

**Answer:** It is a hosted registry that allows developers to discover, download, store, and distribute container images.

### Question 10

Can multiple containers be created from the same Docker image?

**Answer:** Yes. A single image can be used to create multiple independent containers.

---

## Final Thought

Docker changes how developers package, test, and deploy software.

Instead of worrying about whether another computer has the correct runtime, libraries, and dependencies, you can package the application environment into an image and run it inside a container.

The important idea is simple:

**Build once, package consistently, and run across compatible environments.**

Once you understand images, containers, Dockerfiles, volumes, networking, and Docker Compose, you have the foundation needed to work with containerized applications and modern deployment workflows.
`;

function DockerLesson() {
  return <MarkdownRenderer content={testMarkdown} />;
}

export default DockerLesson;

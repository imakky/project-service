# Project & Resource Management Platform


This repo contains two microservices:


- `auth-service` — handles users, workspaces, authentication (JWT + refresh tokens)
- `project-service` — handles projects, tasks, workload, activity logs, RabbitMQ & Socket.io


## Prerequisites


- Node.js 18+ (or latest LTS)
- MongoDB (local or Atlas)
- Redis (optional, for caching)
- RabbitMQ (for messaging) — management plugin (optional for UI)


## Quick setup


1. Clone the repo


```bash
git clone <your-repo-url>
cd project-management

Install and configure services

Start MongoDB

Start RabbitMQ 

(Optional) Start Redis

Configure env files

Copy .env.example to .env inside each service and update values.

Install dependencies and run services

# auth-service
cd auth-service
npm install
npm run dev


# project-service
cd ../project-service
npm install
npm run dev

Import Postman collection located in postman/ProjectManagement.postman_collection.json and follow the sequence: register -> login -> use token -> create workspace/project/task -> view reports

Run the migration scripts in migrations/ with Node (samples are provided). They create initial workspace(s) and admin user(s).

---


## 3) `.env.example` (auth-service)


```env
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/auth-service
JWT_SECRET=replace_this_with_strong_secret
JWT_REFRESH_SECRET=replace_with_refresh_secret
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
RABBITMQ_URL=amqp://localhost


## 3) `.env.example` (project-service)


```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/project-service
JWT_SECRET=replace_this_with_strong_secret 
RABBITMQ_URL=amqp://localhost
REDIS_URL=redis://127.0.0.1:6379


The full Postman collection JSON is saved to postman/ProjectManagement.postman_collection.json in the repo. It contains requests for:

Auth: register, login, refresh token

Users: get users by workspace, get user role, update user, delete user

Projects: create project, get projects by workspace

Tasks: create task, update task status

Reports: project completion, overdue tasks

(You can open the JSON and edit sample IDs/tokens.)
# Task Management System

## Project Overview

A full stack Task Management System that allows users to login and manage daily tasks.

This application provides JWT authentication and task management features including creating, viewing, updating, deleting, searching, filtering and sorting tasks.


## Technology Stack

Frontend:
React.js

Backend:
Node.js
Express.js

Database:
MySQL

Authentication:
JWT
bcryptjs


## Features

User Authentication:
- User Login
- JWT Token Authentication


Task Management:
- Create Tasks
- View Tasks
- Update Tasks
- Delete Tasks


Task Features:
- Search Tasks by Title
- Filter Tasks by Status
- Filter Tasks by Priority
- Sort Tasks by Newest Created
- Sort Tasks by Oldest Created
- Sort Tasks by Due Date


Dashboard:
- Total Tasks
- Pending Tasks
- In Progress Tasks
- Completed Tasks



## Project Structure

task-management-system

frontend

backend
    controllers
    routes
    middleware
    config
    models
    server.js

README.md



## Backend Setup

Open backend folder:

cd backend


Install dependencies:

npm install


Create .env file:

PORT=5001

DB_HOST=localhost

DB_USER=root

DB_PASSWORD=your_password

DB_NAME=task_management

JWT_SECRET=your_secret_key



## Database Setup

Create database:

CREATE DATABASE task_management;


Database Tables:

users

tasks



## Run Backend

Start backend server:

npm run dev


Backend URL:

http://localhost:5001



## API Documentation


Authentication API


POST

/api/auth/login


Login Example:

Email:
admin@test.com

Password:
123456



Task APIs


Get All Tasks:

GET

/api/tasks



Create Task:

POST

/api/tasks



Update Task:

PUT

/api/tasks/:id



Delete Task:

DELETE

/api/tasks/:id




## Assumptions

- Registration feature is not required.
- Default admin user is used for authentication.
- MySQL is used as the database.
- JWT is used for user authentication.



## Known Limitations

- Frontend implementation is not completed yet.
- Application is running locally.
- Deployment is not configured.
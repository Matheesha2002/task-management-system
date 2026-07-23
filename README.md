# Task Management System

## Project Description

Task Management System is a full-stack web application developed to manage daily tasks efficiently.

Users can login, create tasks, view tasks, update task details, delete tasks and monitor task progress using a dashboard.

This project is developed using React.js for the frontend, Node.js and Express.js for the backend, and MySQL as the database.


# Technologies Used

## Frontend

- React.js
- React Router DOM
- Axios
- CSS
- Vite


## Backend

- Node.js
- Express.js
- JWT Authentication
- bcrypt.js
- MySQL2


## Database

- MySQL



# Features

## Authentication

- User Login
- Password Encryption
- JWT Token Authentication


## Task Management

- Create New Tasks
- View All Tasks
- Update Tasks
- Delete Tasks


## Dashboard

- Display Total Tasks
- Display Pending Tasks
- Display In Progress Tasks
- Display Completed Tasks


## Additional Features

- Search Tasks
- Filter Tasks by Status
- Sort Tasks



# Project Structure



task-management-system

│
├── backend
│
│ ├── config
│ ├── controllers
│ ├── middleware
│ ├── routes
│ ├── models
│ ├── server.js
│ └── .env.example
│
├── frontend
│
├── database.sql
│
└── README.md




# Installation Guide


## Backend Setup


Open terminal:



cd backend

npm install

npm run dev




Backend will run on:


http://localhost:5000




## Frontend Setup


Open another terminal:



cd frontend

npm install

npm run dev




Frontend will run on:


http://localhost:5173




# Database Setup


1. Open MySQL


2. Create database:



CREATE DATABASE task_management;



3. Import the database file:



database.sql




# Environment Configuration


Create a `.env` file inside the backend folder.


Example:



PORT=5001

DB_HOST=localhost

DB_USER=root

DB_PASSWORD=your_password

DB_NAME=task_management

JWT_SECRET=your_secret_key




# API Endpoints


## Authentication


Login:


POST /api/auth/login




## Tasks


Get All Tasks:


GET /api/tasks



Create Task:


POST /api/tasks



Update Task:


PUT /api/tasks/:id



Delete Task:


DELETE /api/tasks/:id



Dashboard:


GET /api/tasks/dashboard




# Database Tables


## Users Table

Stores user login information.


## Tasks Table

Stores task details including:

- Title
- Description
- Priority
- Status
- Due Date

## Screenshots


### Login Page

![Login](screenshots/login.png)


### Dashboard

![Dashboard](screenshots/dashboard.png)


### Task List

![Tasks](screenshots/tasks.png)


### Create Task

![Create Task](screenshots/create-task.png)

# Author

Kavindu Moragammana
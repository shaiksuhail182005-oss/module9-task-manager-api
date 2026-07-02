# Task Manager REST API

A clean, professional, and beginner-friendly RESTful API for a Task Manager application built using **Node.js, Express.js, MongoDB Atlas, and Mongoose**.

---

## Features

- **Get All Tasks**: `GET /tasks`
- **Create a Task**: `POST /tasks`
- **Update a Task**: `PUT /tasks/:id`
- **Delete a Task**: `DELETE /tasks/:id`
- Connected to MongoDB Atlas database.
- Clean project structure and thorough error handling.
- Input data validations using Mongoose.
- Fully production-ready and ready for instant deployment on services like Render.

---

## Project Structure

```text
module9-task-manager-api/
├── config/
│   └── db.js            # MongoDB connection configuration
├── models/
│   └── Task.js          # Mongoose schema and model for tasks
├── routes/
│   └── tasks.js         # API routes and controllers
├── .env.example         # Template for environment configuration
├── .gitignore           # Ignored files for version control
├── app.js               # Main entry point of the application
├── package.json         # Node dependencies and scripts
└── README.md            # Project documentation
```

---

## Installation & Setup

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/en) (v14 or higher) and [npm](https://www.npmjs.com/) installed on your machine.

### 2. Clone the Repository & Install Dependencies
Navigate to the root directory and install dependencies:
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory by copying the `.env.example` file:
```bash
cp .env.example .env
```
Inside `.env`, configure your server's Port and MongoDB connection URI.

---

## How to Configure MongoDB Atlas

To connect this API to your MongoDB Atlas database, follow these steps:

1. **Sign Up / Log In**: Visit [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and register for a free account.
2. **Create a Database Cluster**: Create a new free cluster (Shared tier, e.g., M0) in a region of your choice.
3. **Database User Configuration**:
   - Go to **Security > Database Access**.
   - Click **Add New Database User**.
   - Create a username and password. Keep these credentials safe! Select the role **Read and write to any database**.
4. **Network Access / IP Whitelisting**:
   - Go to **Security > Network Access**.
   - Click **Add IP Address**.
   - Choose **Allow Access from Anywhere** (`0.0.0.0/0`) since Render and local developers will need of dynamic IPs to connect.
5. **Get Connection String**:
   - Go to **Deployment > Database**.
   - Click **Connect** on your cluster.
   - Choose **Drivers** under "Connect to your application".
   - Copy the provided connection string (should resemble `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority`).
6. **Set `.env`**:
   - Replace `<username>` and `<password>` in the connection string with your database user credentials.
   - Assign this URL to the `MONGODB_URI` environment variable inside your `.env` file.

---

## How to Run Locally

### Development Mode (with hot-reload)
This utilizes `nodemon` to automatically restart the server whenever files are modified:
```bash
npm run dev
```

### Production Mode
To launch the server without hot-reload:
```bash
npm start
```
The server will boot up and should output:
```text
MongoDB Connected: cluster0-shard-00-00.xxxxxx.mongodb.net
Server running in development mode on port 3000
```
Open `http://localhost:3000/` in a browser or API client to verify it runs.

---

## How to Deploy on Render

[Render](https://render.com/) is a hosting platform suited for Node.js backends.

1. **Push Code to GitHub**: Create a repository on GitHub and push the task manager files. Make sure Node modules (`node_modules`) and `.env` are excluded via `.gitignore`.
2. **Sign Up on Render**: Go to [Render](https://render.com/) and link your GitHub account.
3. **Create a Web Service**:
   - Click on the **New +** button and select **Web Service**.
   - Connect the repository containing this workspace.
4. **Configure Settings**:
   - **Name**: Choose a unique project name (e.g., `task-manager-api-m9`).
   - **Language**: `Node`
   - **Region**: Select a region closest to your users.
   - **Branch**: `main` (or the branch name containing your code).
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. **Set Environment Variables**:
   - Find the **Environment** tab on your newly-created Render service.
   - Click **Add Environment Variable**.
   - Add `MONGODB_URI` and paste your complete MongoDB Atlas connection string.
   - (Optional) Add `PORT` (usually set to `10000` or Render automatically configures one).
6. **Deploy**: Click **Deploy Web Service**. Render will build your application and launch it. Take note of the public web URL provided on the dashboard (e.g. `https://task-manager-api-m9.onrender.com`).

---

## Sample API Requests

### 1. Get All Tasks
- **Route**: `GET /tasks`
- **Description**: Returns a array of all tasks stored in the system.
- **cURL Request**:
  ```bash
  curl -X GET http://localhost:3000/tasks
  ```
- **Example Response (200 OK)**:
  ```json
  {
    "success": true,
    "count": 1,
    "data": [
      {
        "_id": "64bfb2de5ffb5f00e998a12c",
        "title": "Complete Module 9 Assignment",
        "description": "Build a REST API using Express and MongoDB Atlas",
        "completed": false,
        "createdAt": "2026-07-01T20:10:00.000Z",
        "__v": 0
      }
    ]
  }
  ```

### 2. Create a Tasks
- **Route**: `POST /tasks`
- **Description**: Submits a new task to the database. `title` is mandatory.
- **cURL Request**:
  ```bash
  curl -X POST http://localhost:3000/tasks \
    -H "Content-Type: application/json" \
    -d '{"title": "Buy groceries", "description": "Milk, eggs, and bread"}'
  ```
- **Example Response (210 Created)**:
  ```json
  {
    "success": true,
    "data": {
      "_id": "64bfb2de5ffb5f00e998a12c",
      "title": "Buy groceries",
      "description": "Milk, eggs, and bread",
      "completed": false,
      "createdAt": "2026-07-01T20:10:00.000Z",
      "__v": 0
    }
  }
  ```

### 3. Update an Existing Task
- **Route**: `PUT /tasks/:id`
- **Description**: Modify task fields like description or change completion status.
- **cURL Request**:
  ```bash
  curl -X PUT http://localhost:3000/tasks/64bfb2de5ffb5f00e998a12c \
    -H "Content-Type: application/json" \
    -d '{"completed": true}'
  ```
- **Example Response (200 OK)**:
  ```json
  {
    "success": true,
    "data": {
      "_id": "64bfb2de5ffb5f00e998a12c",
      "title": "Buy groceries",
      "description": "Milk, eggs, and bread",
      "completed": true,
      "createdAt": "2026-07-01T20:10:00.000Z",
      "__v": 0
    }
  }
  ```

### 4. Delete a Task
- **Route**: `DELETE /tasks/:id`
- **Description**: Deletes a task by ID.
- **cURL Request**:
  ```bash
  curl -X DELETE http://localhost:3000/tasks/64bfb2de5ffb5f00e998a12c
  ```
- **Example Response (200 OK)**:
  ```json
  {
    "success": true,
    "message": "Task deleted successfully",
    "data": {}
  }
  ```

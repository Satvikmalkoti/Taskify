# Taskify

A responsive MERN task manager with JWT authentication, user profiles, and task tracking.

## Features

- Register, log in, and update your profile
- Create, edit, delete, and complete tasks
- Filter pending and completed tasks
- Set task priorities and due dates
- View productivity progress
- Use protected, user-specific routes

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Authentication:** JWT and bcrypt

## Run Locally

### 1. Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Start the API:

```bash
npm start
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Create `frontend/.env`:

```env
VITE_API_URL=https://taskify-dp4a.onrender.com
```

Open `http://localhost:5173`.

## Available Scripts

| Directory | Command | Purpose |
| --- | --- | --- |
| `backend` | `npm start` | Start the API with Nodemon |
| `frontend` | `npm run dev` | Start the Vite development server |
 

## Project Structure

```text
backend/
  config/ controllers/ middleware/ models/ routes/
frontend/
  public/ src/components/ src/pages/
```

## Author

Satvik Malkoti - B.Tech Information Technology, MERN Stack Developer

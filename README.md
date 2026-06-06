# TaskFlow — MERN Task Management App

A full-stack task management application built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

---

## Features

### Core
- **User Auth** — Register, login, logout with JWT (7-day tokens)
- **Task CRUD** — Create, read, update, delete tasks
- **Toggle Status** — Mark tasks as pending / completed with one click
- **Protected Routes** — Middleware-guarded API + frontend route guards

### Bonus (all implemented)
- **Search** — Real-time debounced title/description search
- **Filter** — By status (pending/completed) and priority (low/medium/high)
- **Pagination** — 8 tasks/page, server-side
- **Priority & Due Date** — Per-task priority badge + overdue highlighting
- **Stats Dashboard** — Total / Completed / Pending counters

---

## Project Structure

```
taskflow/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   └── auth.js          # JWT protect middleware
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── tasks.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── public/
    │   └── index.html
    └── src/
        ├── components/
        │   ├── Navbar.jsx
        │   ├── ProtectedRoute.jsx
        │   ├── TaskCard.jsx
        │   └── TaskModal.jsx
        ├── context/
        │   └── AuthContext.jsx
        ├── hooks/
        │   └── useTasks.js
        ├── pages/
        │   ├── Dashboard.jsx
        │   ├── Login.jsx
        │   └── Register.jsx
        ├── utils/
        │   └── api.js         # Axios instance + interceptors
        ├── App.jsx
        ├── index.css
        └── index.js
```

---

## Setup Instructions

### Prerequisites
- Node.js ≥ 18
- MongoDB Atlas account (or local MongoDB)

### 1. Clone the repository

```bash
git clone https://github.com/HarshAttri47/taskflow.git
cd taskflow
```

### 2. Backend Setup

```bash
cd backend
npm install

# Copy env template and fill in values
cp .env.example .env
```

Edit `.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/taskflow
JWT_SECRET=replace_with_a_long_random_string
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

Start the backend:

```bash
npm run dev   # development (nodemon)
npm start     # production
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
npm start
```

The app opens at **http://localhost:3000**

> The React dev server proxies `/api` requests to `http://localhost:5000` automatically.

---

## API Reference

### Auth (`/api/auth`)

| Method | Route         | Access  | Description          |
|--------|---------------|---------|----------------------|
| POST   | `/register`   | Public  | Create account       |
| POST   | `/login`      | Public  | Login, receive token |
| GET    | `/me`         | Private | Get current user     |

### Tasks (`/api/tasks`) — all protected

| Method | Route           | Description                         |
|--------|-----------------|-------------------------------------|
| GET    | `/`             | Get tasks (search, filter, paginate)|
| POST   | `/`             | Create task                         |
| PUT    | `/:id`          | Update task fields                  |
| PATCH  | `/:id/toggle`   | Toggle pending ↔ completed          |
| DELETE | `/:id`          | Delete task                         |
| GET    | `/stats`        | Get task counts                     |

#### Query params for `GET /api/tasks`

| Param     | Values                        | Default   |
|-----------|-------------------------------|-----------|
| `search`  | any string                    | —         |
| `status`  | `pending` / `completed`       | all       |
| `priority`| `low` / `medium` / `high`    | all       |
| `page`    | number                        | 1         |
| `limit`   | number (max 50)               | 10        |
| `sortBy`  | `createdAt` / `title` / etc  | createdAt |
| `order`   | `asc` / `desc`               | desc      |

---

## Schemas

### User
```js
{ name: String, email: String (unique), password: String (hashed), timestamps }
```

### Task
```js
{
  title: String, description: String,
  status: 'pending' | 'completed',
  priority: 'low' | 'medium' | 'high',
  dueDate: Date,
  userId: ObjectId → User,
  timestamps
}
```

---

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18, React Router v6, Axios    |
| Styling   | Custom CSS (no framework), Syne + DM Sans fonts |
| Backend   | Node.js, Express.js                 |
| Database  | MongoDB + Mongoose ODM              |
| Auth      | JWT (jsonwebtoken), bcryptjs        |
| Validation| express-validator                   |
| DX        | nodemon, react-hot-toast, dotenv    |

---

## Deployment

### Backend → Railway / Render
1. Set all `.env` variables in the platform dashboard
2. Set `CLIENT_URL` to your frontend URL
3. Deploy root as `backend/`, start command: `node server.js`

### Frontend → Vercel / Netlify
1. Set `REACT_APP_API_URL=https://your-backend.railway.app/api`
2. Build command: `npm run build`, publish dir: `build/`

---

## Author

**Harsh Attri**  
[GitHub](https://github.com/HarshAttri47) · [LinkedIn](https://linkedin.com/in/harsh-attri-360931292)

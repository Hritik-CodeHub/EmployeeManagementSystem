# Employee Management System

A full-stack employee management application for maintaining employee records from a simple dashboard.

The frontend provides an interactive team directory, while the backend exposes a REST API backed by MongoDB.

## Features

- View dashboard totals for all, male, and female employees
- Add, view, edit, and delete employee records
- Search employees by name, email, or phone number
- Filter employees by gender
- Load employee records incrementally with infinite scrolling
- View individual employee profiles

## Tech stack

- **Frontend:** React 19, Vite, React Router, Tailwind CSS, Axios
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB

## Project structure

```text
EmployManagementSys/
|-- frontend/          # React user interface
`-- backend/           # Express API and MongoDB models
```

## Getting started

### Prerequisites

- Node.js 18 or later
- npm
- A MongoDB database (local or Atlas)

### 1. Configure the backend

Create `backend/.env`:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/employee-management
PORT=3000
```

Install dependencies and start the API:

```bash
cd backend
npm install
npm run dev
```

The API runs at `http://localhost:3000` by default.

### 2. Configure the frontend

Create `frontend/.env`:

```env
VITE_BACKEND_URL=http://localhost:3000/api
```

Install dependencies and start the frontend in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## API endpoints

### Employees

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/team` | Create an employee |
| `GET` | `/api/team/stats` | Get dashboard totals |
| `GET` | `/api/team/paginated` | List employees with search, filter, and pagination |
| `GET` | `/api/team/:id` | Get one employee |
| `PUT` | `/api/team/:id` | Update an employee |
| `DELETE` | `/api/team/:id` | Delete an employee |

The list endpoint accepts `search`, `gender`, `page`, and `limit` query parameters. For example:

```text
GET /api/team/paginated?search=alex&gender=female&page=1&limit=10
```

### Admin

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/admin/register` | Register an admin |
| `POST` | `/api/admin/login` | Log in an admin |

## Employee data

Employees include the following fields:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+1 555 0100",
  "gender": "female"
}
```

## License

This project is licensed under the ISC License.

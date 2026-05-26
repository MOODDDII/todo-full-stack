# Todo Full Stack

A simple full-stack Todo application with a vanilla JavaScript frontend and a REST API backend.

## Project Structure

```
todo-full-stack/
├── frontend/
│   ├── index.html
│   ├── app.js
│   └── main.css
└── backend/
```

## Features

- View all todos
- Add a new todo
- Toggle todo status (done / not done)
- Delete a todo

## Getting Started

### Prerequisites

- Node.js

### Backend

```bash
cd backend
npm install
npm start
```

The API will run on `http://localhost:3011`.

### Frontend

Open `frontend/index.html` in your browser, or serve it with a static file server:

```bash
cd frontend
npx serve .
```

## API Endpoints

| Method | Endpoint       | Description         |
|--------|----------------|---------------------|
| GET    | `/todos`        | Get all todos       |
| POST   | `/todos`        | Create a new todo   |
| PATCH  | `/todos/:id`    | Toggle todo status  |
| DELETE | `/todos/:id`    | Delete a todo       |

### Todo Object

```json
{
  "id": 1,
  "text": "Buy groceries",
  "done": false
}
```

## Tech Stack

- **Frontend:** HTML, CSS, Vanilla JavaScript (Fetch API)
- **Backend:** Node.js

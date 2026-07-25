# Week 3 - SQLite CRUD API

## Description

This project is a CRUD API built using Node.js, Express.js, and SQLite. It allows users to create, read, update, and delete tasks while storing the data permanently in a SQLite database.

---

## Technologies Used

- Node.js
- Express.js
- SQLite
- better-sqlite3

---

## Database

The application automatically creates a SQLite database named:

tasks.db

The `tasks` table is also created automatically if it does not already exist.

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
node app.js
```

---

## API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /tasks | Get all tasks |
| GET | /tasks/:id | Get one task |
| POST | /tasks | Create a task |
| PUT | /tasks/:id | Update a task |
| DELETE | /tasks/:id | Delete a task |

---

## Example SQL Query

```sql
SELECT * FROM tasks;
```

---

## Database Screenshot

<img width="1280" height="800" alt="Screenshot 2026-07-26 at 02 19 54" src="https://github.com/user-attachments/assets/b602eb6e-ff11-4fa9-82d7-457aad319abb" />
<img width="1280" height="800" alt="Screenshot 2026-07-26 at 02 23 09" src="https://github.com/user-attachments/assets/b131f83e-4776-4d40-a2ab-89c3d6b82151" />
<img width="1280" height="800" alt="Screenshot 2026-07-26 at 02 28 09" src="https://github.com/user-attachments/assets/e0b8b03c-12b7-4ae8-bb66-d1424c214256" />



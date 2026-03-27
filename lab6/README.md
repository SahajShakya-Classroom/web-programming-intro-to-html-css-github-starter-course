# Lab 6 - FastAPI Todo App with ORM and Migrations

Backend API built with FastAPI, SQLAlchemy ORM, and Alembic migrations.

## Setup

```bash
pip install -r requirements.txt
```

## Run Migrations

```bash
alembic upgrade head
```

## Start the Server

```bash
uvicorn main:app --reload
```

Open docs at: http://127.0.0.1:8000/docs

## API Routes

| Method | URL | Description |
|--------|-----|-------------|
| POST | /auth/register | Register a new user |
| POST | /auth/login | Login, returns user_id |
| GET | /todos/{user_id} | Get all todos for a user |
| POST | /todos/{user_id} | Create a todo for a user |
| PUT | /todos/{todo_id} | Update a todo (title/description/completed) |
| DELETE | /todos/{todo_id} | Delete a todo |

## Example Usage

**Register**
```json
POST /auth/register
{ "username": "alice", "email": "alice@example.com", "password": "secret" }
```

**Login**
```json
POST /auth/login
{ "email": "alice@example.com", "password": "secret" }
```
Returns `user_id` — use it in the todo routes.

**Create Todo**
```json
POST /todos/1
{ "title": "Buy groceries", "description": "Milk and eggs" }
```

**Toggle Complete**
```json
PUT /todos/1
{ "completed": true }
```

# Lab 5 - FastAPI Authentication Backend

A simple register/login API using FastAPI, SQLAlchemy ORM, Alembic, and SQLite.

## Setup

```bash
# 1. Create and activate virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # Mac/Linux

# 2. Install dependencies
pip install -r requirements.txt

# 3. Run database migration
alembic upgrade head

# 4. Start the server
uvicorn main:app --reload
```

The API will be available at http://127.0.0.1:8000

## Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login with email and password |

### Register

**POST** `/auth/register`

```json
{
  "username": "john",
  "email": "john@example.com",
  "password": "secret123"
}
```

Response `201`:
```json
{ "message": "User registered successfully" }
```

### Login

**POST** `/auth/login`

```json
{
  "email": "john@example.com",
  "password": "secret123"
}
```

Response `200`:
```json
{ "message": "Login successful", "user_id": 1 }
```

## Interactive Docs

Open http://127.0.0.1:8000/docs in your browser to test the API with Swagger UI.

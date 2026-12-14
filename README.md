# Task Manager

Task Manager is a web application for managing tasks and categories.

## Technologies

- Python
- FastAPI
- SQLite
- SQLAlchemy
- HTML
- CSS
- JavaScript

## Features

- Create, read, update and delete tasks.
- Create, read, update and delete categories.
- Assign categories to tasks.
- Mark tasks as completed.
- REST API.
- Interactive web interface.

## API Endpoints

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| GET | /tasks/ | Get all tasks |
| POST | /tasks/ | Create a task |
| GET | /tasks/{task_id} | Get a task |
| PUT | /tasks/{task_id} | Update a task |
| DELETE | /tasks/{task_id} | Delete a task |

### Weather

| Method | Endpoint | Description |
|---|---|---|
| GET | /weather/ | Get current weather in Lviv |

### Service Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /version | Get application version and Git commit hash |

## Authentication

All functional API endpoints require an API key.

Pass the key in the `X-API-Key` HTTP header.
Requests with a missing or invalid key return `401 Unauthorized`.

The `/version` endpoint is public.


## Running locally

Install dependencies:

```bash
pip install -r requirements.txt
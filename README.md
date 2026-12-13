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

### Categories

| Method | Endpoint | Description |
|---|---|---|
| GET | /categories/ | Get all categories |
| POST | /categories/ | Create a category |
| GET | /categories/{category_id} | Get a category |
| PUT | /categories/{category_id} | Update a category |
| DELETE | /categories/{category_id} | Delete a category |

## Running locally

Install dependencies:

```bash
pip install -r requirements.txt
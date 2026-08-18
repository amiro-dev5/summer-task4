# Smart Student Academic & Skill Performance System

A full-stack web application built with **React (Vite)** on the frontend and **Django REST Framework** on the backend. Designed to manage student records and perform real-time academic and skill matrix performance analytics.

---

##  Module Mapping & Architecture

This project fulfills all 4 modules of the Full-Stack Backend curriculum:

### Module 1: Foundational Architecture
- **Client-Server Separation:** Decoupled React SPA frontend communicating asynchronously with Django REST API.
- **Request/Response Cycle:** End-to-end JSON data flow over HTTP/HTTPS protocols.
- **CORS Configured:** Secure cross-origin requests managed via `django-cors-headers`.

### Module 2: Environment & Core Runtime
- **Virtual Environment:** Backend isolation via Python `venv`.
- **Environment Variables:** Confidential configurations (`SECRET_KEY`, `DEBUG`, database flags) stored in `.env` using `python-dotenv`.
- **Package Management:** Tracked dependencies via `requirements.txt` (Python) and `package.json` (Node/npm).

### Module 3: Framework, Routing & Middleware
- **Routing:** Django URL Dispatcher for API routing + React Router / View management.
- **Custom Middleware:** `RequestLoggingMiddleware` tracks request execution time (in ms) and HTTP status codes.
- **HTTP Methods:** Fully implemented `GET`, `POST`, `PUT`, `PATCH`, and `DELETE` requests.

### Module 4: REST API Standards & Centralized Error Handling
- **RESTful Resource Naming:** Standardized plural endpoints (`/api/v1/students/`).
- **HTTP Status Codes:** Precise status responses (`200 OK`, `201 Created`, `400 Bad Request`, `404 Not Found`, `204 No Content`).
- **Centralized Error Handling:** Custom DRF exception handler returning uniform JSON error responses.
- **Analytics Endpoint:** Dedicated business logic endpoint (`/api/v1/students/<id>/analytics/`) for automated GPA status and skill matrix evaluation.

---

##  Setup & Execution Guide

### 1. Backend Setup (Django)
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
## 2. Frontend Setup (React)

```bash
cd frontend
npm install
npm run dev
```
### API Endpoints Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/api/v1/students/` | Fetch all student records (supports filtering) |
| **POST** | `/api/v1/students/` | Register a new student |
| **GET** | `/api/v1/students/<id>/` | Retrieve specific student details |
| **PUT** / **PATCH** | `/api/v1/students/<id>/` | Update student profile |
| **DELETE** | `/api/v1/students/<id>/` | Remove student record |
| **GET** | `/api/v1/students/<id>/analytics/` | Calculate student academic & skill metrics |
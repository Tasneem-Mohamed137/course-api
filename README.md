# Course Management API

A Udemy-style backend for managing courses, built with **Express.js**, **MongoDB (Mongoose)** and **Express Router**.

CSE343 - Web Development, Lab 9
**Author:** Tasneem Mohamed Shaban (24P0443), Group 4, Section 7

## Features

- Full CRUD operations for courses
- MongoDB Atlas database accessed through Mongoose
- Routes separated using an Express Router
- Schema validation (required fields, `price >= 0`, default `enrolledStudents = 0`)
- Optional filtering by category: `GET /courses?category=Design`
- Id validation middleware (`router.param`) that returns `400` for malformed ids
- Proper status codes: `201`, `200`, `400`, `404`, `500`

## Tech Stack

- Node.js
- Express
- Mongoose / MongoDB Atlas
- dotenv

## Project Structure

```
course-api/
├── server.js
├── routes/
│   └── courseRouter.js
├── models/
│   └── Course.js
├── .env.example
├── .gitignore
└── package.json
```

## Course Schema

| Field            | Type   | Notes                       |
| ---------------- | ------ | --------------------------- |
| title            | String | required                    |
| description      | String | required                    |
| instructor       | String | required                    |
| price            | Number | required, minimum 0         |
| category         | String | required (e.g. Web Development, Design, Marketing) |
| enrolledStudents | Number | default `0`                 |

Timestamps (`createdAt`, `updatedAt`) are added automatically.

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/Tasneem-Mohamed137/course-api.git
cd course-api
npm install
```

### 2. Set up environment variables

Create a `.env` file in the project root (see `.env.example`):

```
PORT=5000
MONGO_URI=your-mongodb-atlas-connection-string
```

If `MONGO_URI` is not set, the server falls back to a local MongoDB at `mongodb://127.0.0.1:27017/course-api`.

### 3. Run the server

```bash
node server.js
```

You should see:

```
Successful Connection to MongoDB
Server is running on http://localhost:5000
```

## API Endpoints

Base URL: `http://localhost:5000`

| Operation          | Method | Endpoint                  | Success response |
| ------------------ | ------ | ------------------------- | ---------------- |
| Create a course    | POST   | `/courses`                | `201 Created`    |
| Get all courses    | GET    | `/courses`                | `200 OK`         |
| Filter by category | GET    | `/courses?category=Design`| `200 OK`         |
| Get one course     | GET    | `/courses/:id`            | `200 OK`         |
| Update a course    | PUT    | `/courses/:id`            | `200 OK`         |
| Delete a course    | DELETE | `/courses/:id`            | `200 OK`         |

### Example: create a course

`POST /courses`

```json
{
  "title": "React for Beginners",
  "description": "Learn React from scratch",
  "instructor": "Ahmed Ali",
  "price": 49.99,
  "category": "Web Development"
}
```

Response (`201 Created`):

```json
{
  "title": "React for Beginners",
  "description": "Learn React from scratch",
  "instructor": "Ahmed Ali",
  "price": 49.99,
  "category": "Web Development",
  "enrolledStudents": 0,
  "_id": "6b1ed1b991f9ef04d4006ea5",
  "createdAt": "2026-12-13T17:11:21.928Z",
  "updatedAt": "2026-12-13T17:11:21.928Z",
  "__v": 0
}
```

### Example: update a course

`PUT /courses/:id`

```json
{ "price": 29.99 }
```

### Error responses

| Status | When                                              |
| ------ | ------------------------------------------------- |
| 400    | Invalid id format, or validation failed on create/update |
| 404    | Course not found, or unknown route                |
| 500    | Server error                                      |

Error body format:

```json
{ "message": "Course not found" }
```

## Testing

All endpoints were tested with Postman using sample data (create, read all, filter, read one, update, delete, deleted course returns `404`, invalid id returns `400`).

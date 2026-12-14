# EdTech LMS - SKILIO

A modular Learning Management System built with Node.js (ESM), Express, MongoDB, and a React + Redux frontend. The backend follows a layered, feature-module architecture with manual dependency injection and OOP design patterns.

## Requirements

- Node.js 18+ (uses native ESM; tested against 20)
- A running MongoDB instance (local `mongod` or a connection string in `.env`)

## Setup

```bash
npm install
cp .env.example .env   # adjust MONGO_URI, JWT_SECRET, etc. if needed
npm run dev            # starts the API on http://localhost:4000
```

To run the frontend (`client/`):

```bash
npm run client:install
npm run client         # starts the Vite dev server
```

## Example API flow (curl)

```bash
# Register an instructor and log in
curl -s localhost:4000/api/auth/register -H "Content-Type: application/json" \
  -d '{"name":"Sam","email":"sam@example.com","password":"secret123","role":"instructor"}'

TOKEN=$(curl -s localhost:4000/api/auth/login -H "Content-Type: application/json" \
  -d '{"email":"sam@example.com","password":"secret123"}' | jq -r .token)

# Create a course (uses CourseBuilder)
curl -s localhost:4000/api/courses -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"title":"OOP 101","description":"Core OOP concepts","modules":[{"title":"Intro","content":"Welcome"}]}'
```

## Running tests

```bash
npm test
```

- `tests/unit/` tests patterns and services in isolation using in-memory fake repositories under `tests/fakes/`.
- `tests/integration/` runs HTTP tests against `mongodb-memory-server` with `supertest`.

## Module to endpoint map

| Module        | Endpoints                                                                                                                                         |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Auth/User     | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/users/me`                                                                            |
| Course        | `POST /api/courses`, `GET /api/courses` (cached), `GET /api/courses/:id`, `PATCH /api/courses/:id` (Decorator RBAC), `POST /api/courses/:id/enroll` |
| Assignment    | `POST /api/courses/:courseId/assignments`, `GET /api/courses/:courseId/assignments`, `GET /api/assignments/:id`                                   |
| Grading       | `POST /api/assignments/:assignmentId/submissions`, `GET /api/assignments/:assignmentId/submissions`, `GET /api/submissions/:id`, `PATCH /api/submissions/:id/grade` |
| Notifications | `GET /api/notifications`                                                                                                                          |

## Architecture overview

The backend is organized by feature module under [`src/modules/`](src/modules). Each module contains its domain entities, repository interface, MongoDB repository, service, controller, and routes. Cross-cutting utilities and middleware live in [`src/shared/`](src/shared), and Mongoose schemas are grouped in [`src/models/`](src/models).

| LMS module            | Folder                                                    | Contents                                                                                       |
| --------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| User Management       | [`src/modules/users/`](src/modules/users)                 | `User`, `Student`, `Instructor`, `UserFactory`, `AuthService`, `UserService`, routes           |
| Course Management     | [`src/modules/courses/`](src/modules/courses)             | `Course`, `CourseModule`, `CourseBuilder`, `CourseService`, controller, routes                 |
| Assignment Submission | [`src/modules/assignments/`](src/modules/assignments)     | `Assignment`, `Question`, `AssignmentService`, controller, routes                              |
| Assessment Grading    | [`src/modules/grades/`](src/modules/grades)               | `Submission`, `SubmissionService`, `GradingService`, `strategies/`, controller, routes         |
| Notifications         | [`src/modules/notifications/`](src/modules/notifications) | `NotificationService`, `NotificationFactory`, `observers/`, `adapters/`, controller, routes    |

Request flow within a module:

`routes -> middleware (auth/RBAC/cache) -> controllers -> [decorator] -> services -> repository interfaces -> Mongo repositories -> Mongoose models -> MongoDB`

Modules do not import each other's services directly. When a service needs data from another module (for example, grading reads assignments, courses, and users), its repository is injected through the constructor in [`src/app.js`](src/app.js).

## Design patterns

| Category   | Pattern        | File(s)                                                                |
| ---------- | -------------- | ---------------------------------------------------------------------- |
| Creational | Factory Method | `src/modules/users/factory.js`, `src/modules/notifications/factory.js` |
| Creational | Builder        | `src/modules/courses/builder.js`                                       |
| Structural | Adapter        | `src/modules/notifications/adapters/email.js`                          |
| Structural | Decorator      | `src/shared/middleware/withRoleCheck.js`                               |
| Behavioral | Observer       | `src/modules/notifications/observers/*`                                |
| Behavioral | Strategy       | `src/modules/grades/strategies/*`                                      |

## Project layout

```
src/
  server.js      entry point: connects to MongoDB and starts Express
  app.js         composition root: wires repositories, services, controllers, and routes

  models/        Mongoose schemas
                 user.model.js, course.model.js, assignment.model.js,
                 submission.model.js, notification.model.js

  modules/       feature modules (domain entity, repository interface, Mongo repository,
                 service, controller, routes)
    users/         user.js, student.js, instructor.js, factory.js, auth.service.js,
                   service.js, controller.js, auth.controller.js, routes.js,
                   auth.routes.js, repository.js, repository.mongo.js
    courses/       course.js, module.js, builder.js, service.js, controller.js,
                   routes.js, repository.js, repository.mongo.js
    assignments/   assignment.js, question.js, service.js, controller.js,
                   routes.js, repository.js, repository.mongo.js
    grades/        submission.js, service.js, grading.service.js, controller.js,
                   routes.js, repository.js, repository.mongo.js, strategies/
    notifications/ service.js, factory.js, controller.js, routes.js,
                   repository.js, repository.mongo.js, observers/, adapters/

  shared/        cross-cutting code used across modules
    config/        env, DB connection, logger
    middleware/    auth, withRoleCheck, errorHandler, cache
    utils/         ApiError, asyncHandler, InMemoryCache

client/          React + Redux Toolkit + Tailwind frontend (Vite)
tests/
  fakes/         in-memory repository fakes for unit tests
  unit/          pattern and service unit tests
  integration/   HTTP API tests using mongodb-memory-server
```

Inside each module, filenames reflect the file's role (`service.js`, `controller.js`, `routes.js`, `repository.js`, `repository.mongo.js`), while exported symbols keep the full module name (for example, `src/modules/courses/service.js` exports `CourseService`).

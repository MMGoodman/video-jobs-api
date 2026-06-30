# Video Processing Jobs API

A backend API that manages simulated video processing jobs. A client can submit a video URL with a chosen operation, receive a job ID, poll the job status, and get a normalized result once processing completes.

> Processing is **simulated** — no real video work is done. The focus is on architecture, validation, error handling, and async flow.

## Tech stack

- Node.js
- Express
- In-memory storage (a `Map`)

> Note: the assignment suggested TypeScript. This was implemented in JavaScript per a phone agreement with the recruiter, with an emphasis on clear validation and consistent data shapes.

## Setup

```bash
npm install
npm run dev
```

The server runs on `http://localhost:3000` by default (configurable via the `PORT` environment variable).

## Architecture

The project is organized into clear layers, each with a single responsibility:

```
src/
├── server.js                    # Entry point - starts the server
├── app.js                       # Wires up middleware, routes, error handling
├── routes/        videoJobs.js  # Maps URLs to controller functions
├── controllers/                 # Receives requests, returns responses
├── services/                    # Business logic (create, fetch, list jobs)
├── store/         jobStore.js   # In-memory storage (Map)
├── processor/     processor.js  # Simulates the processing lifecycle
├── validation/    validators.js # Validates input
└── errors/        errors.js     # Consistent error objects
```

**Request flow:** route → controller → (validation) → service → store, with the processor running the simulated work in the background.

## API endpoints

### Health check

```
GET /health
→ { "status": "ok" }
```

### Create a job

```
POST /api/video-jobs
```

Body:

```json
{
  "videoUrl": "https://example.com/videos/sample.mp4",
  "operation": "thumbnail",
  "options": { "thumbnailSecond": 5, "quality": "hd" }
}
```

Response:

```json
{
  "jobId": "job_abc123",
  "status": "pending",
  "operation": "thumbnail",
  "createdAt": "2026-06-28T10:00:00.000Z"
}
```

### Get job status

```
GET /api/video-jobs/:jobId
```

While processing:

```json
{
  "jobId": "job_abc123",
  "status": "processing",
  "operation": "thumbnail",
  "progress": 60,
  "updatedAt": "2026-06-28T10:00:04.000Z"
}
```

Completed:

```json
{
  "jobId": "job_abc123",
  "status": "completed",
  "progress": 100,
  "result": {
    "thumbnailUrl": "https://cdn.example.com/thumbnails/job_abc123.jpg",
    "sourceVideoUrl": "https://example.com/videos/sample.mp4",
    "thumbnailSecond": 5
  }
}
```

### List jobs

```
GET /api/video-jobs?status=completed&operation=thumbnail&page=1&perPage=10
```

Response:

```json
{
  "items": [
    {
      "jobId": "job_abc123",
      "status": "completed",
      "operation": "thumbnail",
      "progress": 100,
      "createdAt": "2026-06-28T10:00:00.000Z"
    }
  ],
  "pagination": { "page": 1, "perPage": 10, "totalResults": 1 }
}
```

## Operations

Each operation produces a different normalized result:

- `metadata` — duration, format, dimensions, estimated size
- `thumbnail` — thumbnail URL, source URL, second captured
- `validation` — validity flag and a list of checks
- `preview` — preview URL and duration

## Validation rules

- `videoUrl`: required, valid http/https URL
- `operation`: one of `metadata`, `thumbnail`, `validation`, `preview`
- `thumbnailSecond`: positive number (if provided)
- `quality`: one of `sd`, `hd`, `full_hd` (if provided)
- `page`: positive integer
- `perPage`: between 1 and 50

## Error format

All errors return a consistent shape:

```json
{ "error": { "code": "VALIDATION_ERROR", "message": "videoUrl must be a valid http or https URL" } }
```

Error codes used: `VALIDATION_ERROR`, `JOB_NOT_FOUND`, `NOT_FOUND`, `INTERNAL_ERROR`. Stack traces are never exposed to the client.

## Design decisions and tradeoffs

- **Layered architecture**: separating routes, controllers, services, store, and processor keeps each part focused and easy to reason about, test, and replace.
- **In-memory storage**: a `Map` is enough for this exercise. Its limitation is that all data is lost on restart, and it does not scale across multiple server instances.
- **Background processing**: jobs are created immediately as `pending` and processed in the background, so the client never waits. The lifecycle is simulated with timers.
- **Central error handler**: all errors flow to one place, which guarantees a consistent response shape and prevents leaking internal details.
- **Response normalization**: responses are built as clean DTOs, exposing only the fields a client needs (e.g. `result` only appears once a job is completed).

## What I would change for production

- **Database** instead of an in-memory Map (e.g. PostgreSQL or MongoDB) for persistence.
- **A queue and workers** (e.g. BullMQ with Redis) so processing runs in separate worker processes rather than inside the API process.
- **Object storage** (e.g. S3) for generated thumbnails and previews.
- **Observability**: structured logging, metrics, and a correlation ID per request.
- **Retries** for failed jobs, with backoff.
- **Cleanup policy**: expire and remove old jobs and their artifacts on a schedule.

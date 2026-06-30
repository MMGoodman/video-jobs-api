// ============================================================
// app.js — מחבר את הכל: middleware, routes, וטיפול בשגיאות
// תפקיד הקובץ: לבנות את אפליקציית Express ולייצא אותה.
// server.js הוא זה שמריץ אותה בפועל.
// ============================================================
// app.js — builds the Express application and wires everything together:
// middleware, routes, and error handling. server.js runs it.
// ============================================================

const express = require('express');
const videoJobsRouter = require('./routes/videoJobs');
const { AppError } = require('./errors/errors');

const app = express();

app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Main API routes
app.use('/api/video-jobs', videoJobsRouter);

// 404 for anything that didn't match a route above.
app.use((req, res) => {
  res.status(404).json({
    error: { code: 'NOT_FOUND', message: 'Route not found' },
  });
});

// Central error handler - turns thrown errors into consistent responses.
// Having four parameters tells Express this is an error handler.
app.use((err, req, res, next) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: { code: err.code, message: err.message },
    });
  }

  // Unexpected error - don't leak details to the client.
  console.error(err);
  res.status(500).json({
    error: { code: 'INTERNAL_ERROR', message: 'Something went wrong' },
  });
});

module.exports = app;
// ============================================================
// videoJobsController.js — המתווך בין HTTP ללוגיקה
// תפקיד הקובץ: לקבל את הבקשה (req), לחלץ נתונים,
// לקרוא ל-validation ול-service, ולהחזיר תשובה (res).
// שגיאות מועברות ל-next כדי שהמטפל המרכזי יטפל בהן.

// videoJobsController.js — The mediator between HTTP and logic
// Role of this file: Receive the request (req), extract data,
// call validation and service, and return a response (res).
// Errors are passed to next() so the centralized handler can handle them.
// ============================================================
const service = require('../services/videoJobsService');
const { validateCreateJob, validateListQuery } = require('../validation/validators');

// POST /api/video-jobs
function createJob(req, res, next) {
  try {
    const { videoUrl, operation, options } = validateCreateJob(req.body);  // בודק את הקלט ומחזיר אובייקט נקי
    const job = service.createJob(videoUrl, operation, options);

    res.status(201).json({
      jobId: job.jobId,
      status: job.status,
      operation: job.operation,
      createdAt: job.createdAt,
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/video-jobs/:jobId
function getJob(req, res, next) {
  try {
    const job = service.getJob(req.params.jobId);
    res.json(toJobView(job));
  } catch (err) {
    next(err);
  }
}

// GET /api/video-jobs
function listJobs(req, res, next) {
  try {
    const query = validateListQuery(req.query);
    const result = service.listJobs(query);

    res.json({
      items: result.items.map(toListItemView),
      pagination: result.pagination,
    });
  } catch (err) {
    next(err);
  }
}

// Shapes a single job into a clean response (only what the client needs).
function toJobView(job) {
  const view = {
    jobId: job.jobId,
    status: job.status,
    operation: job.operation,
    progress: job.progress,
    updatedAt: job.updatedAt,
  };
  if (job.status === 'completed') {
    view.result = job.result;
  }
  if (job.status === 'failed') {
    view.error = job.error;
  }
  return view;
}

// Shapes a job for the list view (a lighter version).
function toListItemView(job) {
  return {
    jobId: job.jobId,
    status: job.status,
    operation: job.operation,
    progress: job.progress,
    createdAt: job.createdAt,
  };
}

module.exports = {
  createJob,
  getJob,
  listJobs,
};
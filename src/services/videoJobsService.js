// ============================================================
// videoJobsService.js — הלוגיקה העסקית של הג'ובים
// תפקיד הקובץ: ליצור ג'וב חדש, לשלוף ג'וב לפי מזהה,
// ולהחזיר רשימה מסוננת עם עמודים (pagination).
// משתמש ב-store לאחסון וב-processor כדי להתחיל את העיבוד.

// videoJobsService.js — The business logic of the jobs
// Role of this file: Create a new job, retrieve a job by ID,
// and return a filtered list with pagination.
// Uses store for storage and processor to start the processing.
// ============================================================
const crypto = require('crypto'); // For generating unique job IDs
const store = require('../store/jobStore');
const processor = require('../processor/processor');
const { jobNotFound } = require('../errors/errors');

// Creates a new job, saves it as "pending", and kicks off processing.
function createJob(videoUrl, operation, options) {
  const job = {
    jobId: 'job_' + crypto.randomBytes(6).toString('hex'), 
    videoUrl,
    operation,
    options: options || {},
    status: 'pending',
    progress: 0,
    result: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  store.save(job);

  // Start the simulated processing in the background.
  processor.process(job.jobId);

  return job;
}

// Finds a single job, or throws a consistent not-found error.
function getJob(jobId) {
  const job = store.findById(jobId);
  if (!job) {
    throw jobNotFound();
  }
  return job;
}

// Returns a filtered, paginated list of jobs.
function listJobs({ status, operation, page, perPage }) {
  let jobs = store.findAll();

  if (status) {
    jobs = jobs.filter((job) => job.status === status);
  }
  if (operation) {
    jobs = jobs.filter((job) => job.operation === operation);
  }

  const totalResults = jobs.length;
  const start = (page - 1) * perPage;
  const items = jobs.slice(start, start + perPage);

  return {
    items,
    pagination: { page, perPage, totalResults },
  };
}

module.exports = {
  createJob,
  getJob,
  listJobs,
};

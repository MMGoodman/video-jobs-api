// In-memory storage for jobs.
// The key is the jobId, the value is the job object.
// In production this would be replaced by a real database (see README).

const jobs = new Map();

function save(job) {
  jobs.set(job.jobId, job);
  return job;
}

function findById(jobId) {
  return jobs.get(jobId);
}

function findAll() {
  return Array.from(jobs.values());
}

module.exports = {
  save,
  findById,
  findAll,
};
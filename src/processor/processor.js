const store = require('../store/jobStore');

// Builds the normalized result object based on the operation type.
// Each operation returns a different shape, as described in the assignment.
function buildResult(job) {
  switch (job.operation) {
    case 'metadata':
      return {
        durationSeconds: 124,
        format: 'mp4',
        width: 1920,
        height: 1080,
        estimatedSizeMb: 48,
      };
    case 'thumbnail':
      return {
        thumbnailUrl: `https://cdn.example.com/thumbnails/${job.jobId}.jpg`,
        sourceVideoUrl: job.videoUrl,
        thumbnailSecond: job.options.thumbnailSecond ?? 1,
      };
    case 'validation':
      return {
        isValid: true,
        checks: [{ name: 'url_format', status: 'passed' }],
      };
    case 'preview':
      return {
        previewUrl: `https://cdn.example.com/previews/${job.jobId}.mp4`,
        durationSeconds: 10,
      };
    default:
      return {};
  }
}

// Simulates the processing flow for a single job.
// pending -> processing (progress climbs) -> completed (or failed).
function process(jobId) {
  const job = store.findById(jobId);
  if (!job) return;

  // Move into processing after a short delay.
  setTimeout(() => {
    job.status = 'processing';
    job.progress = 0;
    job.updatedAt = new Date().toISOString();

    // Climb progress in steps.
    let step = 0;
    const interval = setInterval(() => {
      step += 20;
      job.progress = step;
      job.updatedAt = new Date().toISOString();

      if (step >= 100) {
        clearInterval(interval);

        // Simulate occasional failures (about 1 in 10).
        if (Math.random() < 0.1) {
          job.status = 'failed';
          job.error = 'Processing failed unexpectedly';
        } else {
          job.status = 'completed';
          job.progress = 100;
          job.result = buildResult(job);
        }
        job.updatedAt = new Date().toISOString();
      }
    }, 500);
  }, 500);
}

module.exports = {
  process,
};
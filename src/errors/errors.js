// A custom error type that carries an HTTP status code and a stable error code.
// Using one class everywhere keeps every error response in the same shape:
//   { "error": { "code": "...", "message": "..." } }

class AppError extends Error {
  constructor(statusCode, code, message) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

// Helper functions so the rest of the code reads clearly
// and we never repeat status codes or error codes by hand.
const validationError = (message) => new AppError(400, 'VALIDATION_ERROR', message);
const jobNotFound = () => new AppError(404, 'JOB_NOT_FOUND', 'Video job was not found');

module.exports = {
  AppError,
  validationError,
  jobNotFound,
};
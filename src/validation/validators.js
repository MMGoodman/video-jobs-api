// ============================================================
// validators.js — בדיקת תקינות הקלט
// תפקיד הקובץ: לבדוק את גוף הבקשה ואת פרמטרי השאילתה.
// אם משהו לא תקין — זורק validationError עם הודעה ברורה.
// ככה הלוגיקה מקבלת רק נתונים נקיים.
// ============================================================

const { validationError } = require('../errors/errors');

const OPERATIONS = ['metadata', 'thumbnail', 'validation', 'preview'];
const QUALITIES = ['sd', 'hd', 'full_hd'];

// Checks that a string is a valid http or https URL.
function isValidHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

// Validates the body of a create-job request.
// Returns a clean object with the validated fields.
function validateCreateJob(body) {
  const { videoUrl, operation, options } = body;

  if (!videoUrl || typeof videoUrl !== 'string') {
    throw validationError('videoUrl is required');
  }
  if (!isValidHttpUrl(videoUrl)) {
    throw validationError('videoUrl must be a valid http or https URL');
  }

  if (!operation || !OPERATIONS.includes(operation)) {
    throw validationError(`operation must be one of: ${OPERATIONS.join(', ')}`);
  }

  const safeOptions = options || {};

  if (safeOptions.thumbnailSecond !== undefined) {
    if (typeof safeOptions.thumbnailSecond !== 'number' || safeOptions.thumbnailSecond <= 0) {
      throw validationError('thumbnailSecond must be a positive number');
    }
  }

  if (safeOptions.quality !== undefined) {
    if (!QUALITIES.includes(safeOptions.quality)) {
      throw validationError(`quality must be one of: ${QUALITIES.join(', ')}`);
    }
  }

  return { videoUrl, operation, options: safeOptions };
}

// Validates and normalizes the query params for listing jobs.
function validateListQuery(query) {
  const { status, operation } = query;

  // Page defaults to 1 if not provided.
  let page = 1;
  if (query.page !== undefined) {
    page = Number(query.page);
    if (!Number.isInteger(page) || page < 1) {
      throw validationError('page must be a positive integer');
    }
  }

  // perPage defaults to 10, must be between 1 and 50.
  let perPage = 10;
  if (query.perPage !== undefined) {
    perPage = Number(query.perPage);
    if (!Number.isInteger(perPage) || perPage < 1 || perPage > 50) {
      throw validationError('perPage must be between 1 and 50');
    }
  }

  if (status && !['pending', 'processing', 'completed', 'failed'].includes(status)) {
    throw validationError('status filter is invalid');
  }
  if (operation && !OPERATIONS.includes(operation)) {
    throw validationError('operation filter is invalid');
  }

  return { status, operation, page, perPage };
}

module.exports = {
  validateCreateJob,
  validateListQuery,
   isValidHttpUrl,
};
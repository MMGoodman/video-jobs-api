// ============================================================
// videoJobs.js — הגדרת הנתיבים (routes)
// תפקיד הקובץ: לחבר כל URL + method לפונקציה המתאימה ב-controller.
// זו "טבלת הניתוב" של ה-API.


// videoJobs.js — Route definitions (routes)
// Role of this file: Connect each URL + method to the appropriate function in the controller.
// This is the "routing table" of the API.
// ============================================================
const express = require('express');
const controller = require('../controllers/videoJobsController');

const router = express.Router();

router.post('/', controller.createJob);
router.get('/', controller.listJobs);
router.get('/:jobId', controller.getJob);

module.exports = router;
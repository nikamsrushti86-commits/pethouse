
const express = require('express');
const router = express.Router();

const {
  createReport,
  getAllReports,
  getLostReports,
  getFoundReports,
  updateReportStatus,
  deleteReport
} = require('../controllers/lostFoundController');

router.post('/', createReport);

router.get('/', getAllReports);

router.get('/lost', getLostReports);

router.get('/found', getFoundReports);

router.put('/:id/status', updateReportStatus);

router.delete('/:id', deleteReport);

module.exports = router;


const express = require('express');
const router = express.Router();

const {
  createEnquiry,
  getAllEnquiries,
  updateEnquiryStatus
} = require('../controllers/enquiryController');

// CREATE ENQUIRY
router.post('/', createEnquiry);

// GET ALL ENQUIRIES
router.get('/', getAllEnquiries);

// UPDATE ENQUIRY STATUS
router.put('/:id/status', updateEnquiryStatus);

module.exports = router;

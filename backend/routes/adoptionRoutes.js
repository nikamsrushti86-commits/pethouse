const express = require('express');
const router = express.Router();

const {
    createAdoption,
    getUserAdoptions,
    getAllAdoptions,
    updateAdoptionStatus
} = require('../controllers/adoptionController');

// Submit Adoption Request
router.post('/', createAdoption);

// Get User Requests
router.get('/user/:userId', getUserAdoptions);

// Get All Requests
router.get('/', getAllAdoptions);

// Approve or Reject Request
router.put('/:id/status', updateAdoptionStatus);

module.exports = router;
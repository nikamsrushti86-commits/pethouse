
const express = require('express');
const router = express.Router();

const {
  createVolunteer,
  getAllVolunteers,
  deleteVolunteer,
  createDonation
} = require('../controllers/volunteerController');

// ================= VOLUNTEERS =================

// Register Volunteer
router.post('/register', createVolunteer);

// Get All Volunteers
router.get('/all', getAllVolunteers);

// Delete Volunteer
router.delete('/:id', deleteVolunteer);

// ================= DONATIONS =================

// Submit Donation
router.post('/donate', createDonation);

module.exports = router;

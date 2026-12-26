
const express = require('express');
const router = express.Router();

const {
  bookGrooming,
  getAllGroomings,
  getUserGroomings,
  updateGroomingStatus,
  deleteGrooming
} = require('../controllers/groomingController');

// Book Grooming
router.post('/', bookGrooming);

// Get All Grooming Bookings
router.get('/', getAllGroomings);

// Get User Grooming Bookings
router.get('/user/:userId', getUserGroomings);

// Update Grooming Status
router.put('/:id/status', updateGroomingStatus);

// Delete Grooming Booking
router.delete('/:id', deleteGrooming);

module.exports = router;

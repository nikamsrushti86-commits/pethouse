const express = require('express');
const router = express.Router();

const {
    getAllDonations,
    getDonationById,
    deleteDonation
} = require('../controllers/donationController');

// GET ALL DONATIONS
router.get('/', getAllDonations);

// GET DONATION BY ID
router.get('/:id', getDonationById);

// DELETE DONATION
router.delete('/:id', deleteDonation);

module.exports = router;
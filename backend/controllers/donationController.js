const Donation = require('../models/Donation');

// ================= GET ALL DONATIONS =================

exports.getAllDonations = async (req, res) => {
    try {
        const donations = await Donation.find()
            .populate('userId', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            donations
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch donations',
            error: error.message
        });
    }
};

// ================= GET DONATION BY ID =================

exports.getDonationById = async (req, res) => {
    try {
        const donation = await Donation.findById(req.params.id)
            .populate('userId', 'name email');

        if (!donation) {
            return res.status(404).json({
                success: false,
                message: 'Donation not found'
            });
        }

        res.status(200).json({
            success: true,
            donation
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch donation',
            error: error.message
        });
    }
};

// ================= DELETE DONATION =================

exports.deleteDonation = async (req, res) => {
    try {
        const donation = await Donation.findByIdAndDelete(req.params.id);

        if (!donation) {
            return res.status(404).json({
                success: false,
                message: 'Donation not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Donation deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Donation deletion failed',
            error: error.message
        });
    }
};
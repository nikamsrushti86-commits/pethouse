const Volunteer = require('../models/Volunteer');
const Donation = require('../models/Donation');

// Submit Volunteer Form
exports.createVolunteer = async (req, res) => {
  try {
    const volunteer = await Volunteer.create(req.body);

    res.status(201).json({
      message: 'Volunteer Registration Successful!',
      volunteer
    });

  } catch (error) {
    res.status(400).json({
      message: 'Volunteer Registration Failed',
      error: error.message
    });
  }
};

// Get All Volunteers
exports.getAllVolunteers = async (req, res) => {
  try {
    const volunteers = await Volunteer.find()
      .populate('userId', 'name email');

    res.status(200).json(volunteers);

  } catch (error) {
    res.status(500).json({
      message: 'Failed to Get Volunteers',
      error: error.message
    });
  }
};

// Submit Donation Details
exports.createDonation = async (req, res) => {
  try {
    const donation = await Donation.create(req.body);

    res.status(201).json({
      message: 'Donation Details Submitted Successfully!',
      donation
    });

  } catch (error) {
    res.status(400).json({
      message: 'Donation Submission Failed',
      error: error.message
    });
  }
};

// Get All Donations
exports.getAllDonations = async (req, res) => {
  try {
    const donations = await Donation.find()
      .populate('userId', 'name email');

    res.status(200).json(donations);

  } catch (error) {
    res.status(500).json({
      message: 'Failed to Get Donations',
      error: error.message
    });
  }
};
// Delete Volunteer
exports.deleteVolunteer = async (req, res) => {
  try {
    const volunteer = await Volunteer.findByIdAndDelete(req.params.id);

    if (!volunteer) {
      return res.status(404).json({
        message: 'Volunteer Not Found'
      });
    }

    res.status(200).json({
      message: 'Volunteer Deleted Successfully!'
    });

  } catch (error) {
    res.status(500).json({
      message: 'Failed to Delete Volunteer',
      error: error.message
    });
  }
};

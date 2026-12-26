
const Grooming = require('../models/Grooming');

// BOOK GROOMING
exports.bookGrooming = async (req, res) => {
  try {
    const booking = await Grooming.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Grooming Appointment Booked Successfully!',
      booking
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Grooming Booking Failed',
      error: error.message
    });
  }
};

// GET ALL GROOMING BOOKINGS (ADMIN)
exports.getAllGroomings = async (req, res) => {
  try {
    const bookings = await Grooming.find()
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to Get Grooming Bookings',
      error: error.message
    });
  }
};

// GET USER GROOMING BOOKINGS
exports.getUserGroomings = async (req, res) => {
  try {
    const bookings = await Grooming.find({
      userId: req.params.userId
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to Get User Grooming Bookings',
      error: error.message
    });
  }
};

// UPDATE GROOMING STATUS (ADMIN)
exports.updateGroomingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['Pending', 'Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Grooming Status'
      });
    }

    const booking = await Grooming.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Grooming Booking Not Found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Grooming Status Updated Successfully',
      booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to Update Grooming Status',
      error: error.message
    });
  }
};

// DELETE GROOMING BOOKING (ADMIN)
exports.deleteGrooming = async (req, res) => {
  try {
    const booking = await Grooming.findByIdAndDelete(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Grooming Booking Not Found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Grooming Booking Deleted Successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to Delete Grooming Booking',
      error: error.message
    });
  }
};

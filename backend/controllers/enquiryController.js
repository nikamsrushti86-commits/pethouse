
const Enquiry = require('../models/Enquiry');

// CREATE ENQUIRY
exports.createEnquiry = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !phone || !subject || !message) {
      return res.status(400).json({
        message: 'Please fill all required fields!'
      });
    }

    const enquiry = await Enquiry.create({
      userId: req.user?._id || null,
      name,
      email,
      phone,
      subject,
      message
    });

    res.status(201).json({
      message: 'Enquiry Submitted Successfully!',
      enquiry
    });

  } catch (error) {
    res.status(400).json({
      message: 'Enquiry Submission Failed',
      error: error.message
    });
  }
};


// GET ALL ENQUIRIES
exports.getAllEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find()
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json(enquiries);

  } catch (error) {
    res.status(500).json({
      message: 'Failed to Get Enquiries',
      error: error.message
    });
  }
};


// UPDATE ENQUIRY STATUS
exports.updateEnquiryStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatus = ['Pending', 'Replied', 'Closed'];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        message: 'Invalid Enquiry Status!'
      });
    }

    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!enquiry) {
      return res.status(404).json({
        message: 'Enquiry Not Found!'
      });
    }

    res.status(200).json({
      message: 'Enquiry Status Updated Successfully!',
      enquiry
    });

  } catch (error) {
    res.status(500).json({
      message: 'Status Update Failed',
      error: error.message
    });
  }
};


// DELETE ENQUIRY
exports.deleteEnquiry = async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);

    if (!enquiry) {
      return res.status(404).json({
        message: 'Enquiry Not Found!'
      });
    }

    res.status(200).json({
      message: 'Enquiry Deleted Successfully!'
    });

  } catch (error) {
    res.status(500).json({
      message: 'Enquiry Delete Failed',
      error: error.message
    });
  }
};

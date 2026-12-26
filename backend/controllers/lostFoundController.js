
const LostFound = require('../models/LostFound');

// CREATE REPORT
exports.createReport = async (req, res) => {
  try {
    const report = await LostFound.create(req.body);

    res.status(201).json({
      message: 'Report Submitted Successfully!',
      report
    });
  } catch (error) {
    res.status(400).json({
      message: 'Report Submission Failed',
      error: error.message
    });
  }
};

// GET ALL REPORTS
exports.getAllReports = async (req, res) => {
  try {
    const reports = await LostFound.find()
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json(reports);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to Get Reports',
      error: error.message
    });
  }
};

// GET LOST REPORTS
exports.getLostReports = async (req, res) => {
  try {
    const reports = await LostFound.find({ status: 'Lost' });
    res.status(200).json(reports);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to Get Lost Reports',
      error: error.message
    });
  }
};

// GET FOUND REPORTS
exports.getFoundReports = async (req, res) => {
  try {
    const reports = await LostFound.find({ status: 'Found' });
    res.status(200).json(reports);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to Get Found Reports',
      error: error.message
    });
  }
};

// UPDATE STATUS
exports.updateReportStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['Lost', 'Found'].includes(status)) {
      return res.status(400).json({
        message: 'Invalid Status'
      });
    }

    const report = await LostFound.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!report) {
      return res.status(404).json({
        message: 'Report Not Found'
      });
    }

    res.status(200).json({
      message: 'Status Updated Successfully!',
      report
    });
  } catch (error) {
    res.status(500).json({
      message: 'Status Update Failed',
      error: error.message
    });
  }
};

// DELETE REPORT
exports.deleteReport = async (req, res) => {
  try {
    const report = await LostFound.findByIdAndDelete(req.params.id);

    if (!report) {
      return res.status(404).json({
        message: 'Report Not Found'
      });
    }

    res.status(200).json({
      message: 'Report Deleted Successfully!'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Delete Failed',
      error: error.message
    });
  }
};

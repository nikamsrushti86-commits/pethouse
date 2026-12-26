const Service = require('../models/Service');

// ADD SERVICE
exports.addService = async (req, res) => {
  try {
    const { serviceName, description, price, duration, status } = req.body;

    const service = await Service.create({
      serviceName,
      description,
      price,
      duration,
      status
    });

    res.status(201).json({
      success: true,
      message: 'Service Added Successfully!',
      service
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Service Add Failed',
      error: error.message
    });
  }
};

// GET ALL SERVICES
exports.getAllServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      services
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Unable to Fetch Services',
      error: error.message
    });
  }
};

// UPDATE SERVICE
exports.updateService = async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service Not Found!'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Service Updated Successfully!',
      service
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Service Update Failed',
      error: error.message
    });
  }
};

// DELETE SERVICE
exports.deleteService = async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service Not Found!'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Service Deleted Successfully!'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Service Delete Failed',
      error: error.message
    });
  }
};

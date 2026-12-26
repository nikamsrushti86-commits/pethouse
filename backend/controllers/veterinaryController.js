
const Veterinary = require('../models/Veterinary');
const VeterinaryDoctor = require('../models/VeterinaryDoctor');

// ================= BOOK VETERINARY APPOINTMENT =================

exports.bookAppointment = async (req, res) => {
  try {
    const appointment = await Veterinary.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Veterinary Appointment Booked Successfully!',
      appointment
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Appointment Booking Failed',
      error: error.message
    });
  }
};

// ================= GET ALL APPOINTMENTS (ADMIN) =================

exports.getAllAppointments = async (req, res) => {
  try {
    const appointments = await Veterinary.find()
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      appointments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to Get Appointments',
      error: error.message
    });
  }
};

// ================= GET USER APPOINTMENTS =================

exports.getUserAppointments = async (req, res) => {
  try {
    const appointments = await Veterinary.find({
      userId: req.params.userId
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      appointments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to Get User Appointments',
      error: error.message
    });
  }
};

// ================= UPDATE APPOINTMENT STATUS (ADMIN) =================

exports.updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['Pending', 'Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Appointment Status'
      });
    }

    const appointment = await Veterinary.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment Not Found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Appointment Status Updated Successfully',
      appointment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to Update Appointment',
      error: error.message
    });
  }
};

// ================= DELETE APPOINTMENT (ADMIN) =================

exports.deleteAppointment = async (req, res) => {
  try {
    const appointment = await Veterinary.findByIdAndDelete(
      req.params.id
    );

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment Not Found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Appointment Deleted Successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to Delete Appointment',
      error: error.message
    });
  }
};

// ============================================================
//                 DOCTOR MANAGEMENT
// ============================================================

// ================= ADD DOCTOR (ADMIN) =================

exports.addDoctor = async (req, res) => {
  try {
    const doctor = await VeterinaryDoctor.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Veterinary Doctor Added Successfully!',
      doctor
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to Add Doctor',
      error: error.message
    });
  }
};

// ================= GET ALL DOCTORS =================

exports.getAllDoctors = async (req, res) => {
  try {
    const doctors = await VeterinaryDoctor.find()
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      doctors
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to Get Doctors',
      error: error.message
    });
  }
};

// ================= UPDATE DOCTOR (ADMIN) =================

exports.updateDoctor = async (req, res) => {
  try {
    const doctor = await VeterinaryDoctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor Not Found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Doctor Updated Successfully!',
      doctor
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to Update Doctor',
      error: error.message
    });
  }
};

// ================= DELETE DOCTOR (ADMIN) =================

exports.deleteDoctor = async (req, res) => {
  try {
    const doctor = await VeterinaryDoctor.findByIdAndDelete(
      req.params.id
    );

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor Not Found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Doctor Deleted Successfully!'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to Delete Doctor',
      error: error.message
    });
  }
};

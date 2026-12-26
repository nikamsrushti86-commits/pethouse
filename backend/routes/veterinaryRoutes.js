
const express = require('express');
const router = express.Router();

// ================= CONTROLLER FUNCTIONS =================

const {
  // Appointment Functions
  bookAppointment,
  getAllAppointments,
  getUserAppointments,
  updateAppointmentStatus,
  deleteAppointment,

  // Doctor Functions
  addDoctor,
  getAllDoctors,
  updateDoctor,
  deleteDoctor

} = require('../controllers/veterinaryController');

// ======================================================
//                 DOCTOR MANAGEMENT
// ======================================================

// ADD DOCTOR (ADMIN)
router.post('/doctors', addDoctor);

// GET ALL DOCTORS (GUEST + USER)
router.get('/doctors', getAllDoctors);

// UPDATE DOCTOR (ADMIN)
router.put('/doctors/:id', updateDoctor);

// DELETE DOCTOR (ADMIN)
router.delete('/doctors/:id', deleteDoctor);


// ======================================================
//              VETERINARY APPOINTMENTS
// ======================================================

// BOOK APPOINTMENT (USER)
router.post('/', bookAppointment);

// GET ALL APPOINTMENTS (ADMIN)
router.get('/', getAllAppointments);

// GET USER APPOINTMENTS
router.get('/user/:userId', getUserAppointments);

// UPDATE APPOINTMENT STATUS (ADMIN)
router.put('/:id/status', updateAppointmentStatus);

// DELETE APPOINTMENT (ADMIN)
router.delete('/:id', deleteAppointment);


// ================= EXPORT ROUTER =================

module.exports = router;

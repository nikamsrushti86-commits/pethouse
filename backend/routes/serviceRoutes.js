const express = require('express');
const router = express.Router();

const {
  addService,
  getAllServices,
  updateService,
  deleteService
} = require('../controllers/serviceController');

router.post('/', addService);
router.get('/', getAllServices);
router.put('/:id', updateService);
router.delete('/:id', deleteService);

module.exports = router;

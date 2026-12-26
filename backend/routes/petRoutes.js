const express = require('express');
const router = express.Router();

const {
    addPet,
    getAllPets,
    getPetById,
    updatePet,
    deletePet
} = require('../controllers/petController');

// GET all pets
router.get('/', getAllPets);

// GET single pet
router.get('/:id', getPetById);

// POST new pet
router.post('/', addPet);

// UPDATE pet
router.put('/:id', updatePet);

// DELETE pet
router.delete('/:id', deletePet);

module.exports = router;
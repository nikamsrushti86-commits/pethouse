const Pet = require('../models/Pet');

// ================= ADD PET =================

exports.addPet = async (req, res) => {
    try {
        const pet = new Pet(req.body);

        await pet.save();

        res.status(201).json({
            message: 'Pet Added Successfully!',
            pet
        });

    } catch (error) {
        res.status(400).json({
            message: 'Unable to Add Pet',
            error: error.message
        });
    }
};


// ================= GET ALL PETS =================

exports.getAllPets = async (req, res) => {
    try {
        const pets = await Pet.find().sort({ createdAt: -1 });

        res.status(200).json({
            message: 'Pets Fetched Successfully!',
            count: pets.length,
            pets
        });

    } catch (error) {
        res.status(500).json({
            message: 'Unable to Fetch Pets',
            error: error.message
        });
    }
};


// ================= GET SINGLE PET =================

exports.getPetById = async (req, res) => {
    try {
        const pet = await Pet.findById(req.params.id);

        if (!pet) {
            return res.status(404).json({
                message: 'Pet Not Found'
            });
        }

        res.status(200).json(pet);

    } catch (error) {
        res.status(400).json({
            message: 'Invalid Pet ID'
        });
    }
};


// ================= UPDATE PET =================

exports.updatePet = async (req, res) => {
    try {
        const pet = await Pet.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!pet) {
            return res.status(404).json({
                message: 'Pet Not Found'
            });
        }

        res.status(200).json({
            message: 'Pet Updated Successfully!',
            pet
        });

    } catch (error) {
        res.status(400).json({
            message: 'Unable to Update Pet',
            error: error.message
        });
    }
};


// ================= DELETE PET =================

exports.deletePet = async (req, res) => {
    try {
        const pet = await Pet.findByIdAndDelete(req.params.id);

        if (!pet) {
            return res.status(404).json({
                message: 'Pet Not Found'
            });
        }

        res.status(200).json({
            message: 'Pet Deleted Successfully!'
        });

    } catch (error) {
        res.status(400).json({
            message: 'Unable to Delete Pet',
            error: error.message
        });
    }
};

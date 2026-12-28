
const Pet = require('../models/pet');

// ================= ADD PET =================

exports.addPet = async (req, res) => {
    try {
        const pet = new Pet(req.body);

        await pet.save();

        return res.status(201).json({
            message: 'Pet Added Successfully!',
            pet
        });

    } catch (error) {
        console.error('Add Pet Error:', error);

        return res.status(400).json({
            message: 'Unable to Add Pet',
            error: error.message
        });
    }
};


// ================= GET ALL PETS =================

exports.getAllPets = async (req, res) => {
    try {
        const pets = await Pet.find().sort({ createdAt: -1 });

        return res.status(200).json({
            message: 'Pets Fetched Successfully!',
            count: pets.length,
            pets
        });

    } catch (error) {
        console.error('Get Pets Error:', error);

        return res.status(500).json({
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

        return res.status(200).json(pet);

    } catch (error) {
        console.error('Get Pet By ID Error:', error);

        return res.status(400).json({
            message: 'Invalid Pet ID',
            error: error.message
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

        return res.status(200).json({
            message: 'Pet Updated Successfully!',
            pet
        });

    } catch (error) {
        console.error('Update Pet Error:', error);

        return res.status(400).json({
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

        return res.status(200).json({
            message: 'Pet Deleted Successfully!'
        });

    } catch (error) {
        console.error('Delete Pet Error:', error);

        return res.status(400).json({
            message: 'Unable to Delete Pet',
            error: error.message
        });
    }
};

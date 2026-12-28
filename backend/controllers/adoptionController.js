const Adoption = require('../models/Adoption');
const Pet = require('../models/pet');

// ========== CREATE ADOPTION REQUEST ==========

exports.createAdoption = async (req, res) => {
    try {
        const {
            userId,
            petId,
            fullName,
            phone,
            address,
            reason
        } = req.body;

        if (!userId || !petId || !fullName ||
            !phone || !address || !reason) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        const pet = await Pet.findById(petId);

        if (!pet) {
            return res.status(404).json({
                message: 'Pet not found'
            });
        }

        if (pet.adoptionStatus !== 'Available') {
            return res.status(400).json({
                message: 'This pet is not available for adoption'
            });
        }

        const existingRequest = await Adoption.findOne({
            userId,
            petId,
            status: { $in: ['Pending', 'Approved'] }
        });

        if (existingRequest) {
            return res.status(409).json({
                message: 'You already have an active request for this pet'
            });
        }

        const adoption = new Adoption({
            userId,
            petId,
            fullName,
            phone,
            address,
            reason
        });

        await adoption.save();

        res.status(201).json({
            message: 'Adoption Request Submitted Successfully!',
            adoption
        });

    } catch (error) {
        res.status(400).json({
            message: 'Adoption Request Failed',
            error: error.message
        });
    }
};


// ========== GET USER REQUESTS ==========

exports.getUserAdoptions = async (req, res) => {
    try {
        const requests = await Adoption.find({
            userId: req.params.userId
        })
        .populate('petId')
        .sort({ createdAt: -1 });

        res.status(200).json({
            message: 'User Adoption Requests',
            requests
        });

    } catch (error) {
        res.status(500).json({
            message: 'Unable to Fetch Requests',
            error: error.message
        });
    }
};


// ========== GET ALL ADOPTION REQUESTS ==========

exports.getAllAdoptions = async (req, res) => {
    try {
        const requests = await Adoption.find()
            .populate('userId', 'name email phone')
            .populate('petId')
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: 'All Adoption Requests',
            requests
        });

    } catch (error) {
        res.status(500).json({
            message: 'Unable to Fetch Adoption Requests',
            error: error.message
        });
    }
};


// ========== UPDATE REQUEST STATUS ==========

exports.updateAdoptionStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!['Approved', 'Rejected'].includes(status)) {
            return res.status(400).json({
                message: 'Invalid adoption status'
            });
        }

        const adoption = await Adoption.findById(req.params.id);

        if (!adoption) {
            return res.status(404).json({
                message: 'Adoption Request Not Found'
            });
        }

        if (adoption.status !== 'Pending') {
            return res.status(400).json({
                message: 'This request has already been processed'
            });
        }

        if (status === 'Approved') {
            const pet = await Pet.findById(adoption.petId);

            if (!pet || pet.adoptionStatus !== 'Available') {
                return res.status(409).json({
                    message: 'Pet is no longer available'
                });
            }

            pet.adoptionStatus = 'Adopted';
            await pet.save();
        }

        adoption.status = status;
        await adoption.save();

        res.status(200).json({
            message: `Adoption Request ${status} Successfully!`,
            adoption
        });

    } catch (error) {
        res.status(500).json({
            message: 'Unable to Update Request',
            error: error.message
        });
    }
};
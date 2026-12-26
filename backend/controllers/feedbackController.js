const Feedback = require('../models/Feedback');

// Submit Feedback

exports.addFeedback = async (req, res) => {
    try {

        const { userId, name, email, rating, message } = req.body;

        if (!userId || !name || !email || !rating || !message) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        const feedback = new Feedback({
            userId,
            name,
            email,
            rating,
            message
        });

        await feedback.save();

        res.status(201).json({
            message: 'Feedback Submitted Successfully!',
            feedback
        });

    } catch (error) {
        res.status(400).json({
            message: 'Feedback Submission Failed',
            error: error.message
        });
    }
};


// Get All Feedback

exports.getAllFeedback = async (req, res) => {
    try {

        const feedback = await Feedback.find()
            .populate('userId', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: 'Feedback Fetched Successfully!',
            feedback
        });

    } catch (error) {
        res.status(500).json({
            message: 'Unable to Fetch Feedback',
            error: error.message
        });
    }
};

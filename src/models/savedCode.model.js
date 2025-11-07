const mongoose = require('mongoose');

const savedCodeSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        prompt: {
            type: String,
            required: true,
        },
        code: {
            type: String,
            required: true,
        },
        language: {
            type: String,
            required: false, 
            default: 'Javascript',
        },
    },
    {
        timestamps: true,
    }
);

const SavedCode = mongoose.model('SavedCode', savedCodeSchema);

module.exports = SavedCode;

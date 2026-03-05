import mongoose from 'mongoose';

const productRequestSchema = new mongoose.Schema({
    creator_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    topic: {
        type: String,
        required: true,
    },
    target_audience: {
        type: String,
        required: true,
    },
    format: {
        type: String,
        required: true,
    },
    notes: {
        type: String,
        default: '',
    },
    status: {
        type: String,
        enum: ['open', 'in_progress', 'completed'],
        default: 'open',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.models.ProductRequest || mongoose.model('ProductRequest', productRequestSchema);

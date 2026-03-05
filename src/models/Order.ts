import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
    product_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true,
    },
    customer_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    status: {
        type: String,
        enum: ['success', 'failed'],
        required: true,
    },
    payment_mode: {
        type: String,
        enum: ['demo', 'razorpay'],
        default: 'demo',
    },
    payment_reference: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.models.Order || mongoose.model('Order', orderSchema);

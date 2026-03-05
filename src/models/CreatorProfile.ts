import mongoose from 'mongoose';

const creatorProfileSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true,
    },
    instagram_username: {
        type: String,
        required: true,
        unique: true,
    },
    niche: {
        type: String,
        required: true,
    },
    bio: {
        type: String,
        default: '',
    },
    avatar_key: {
        type: String,
        default: null,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.models.CreatorProfile || mongoose.model('CreatorProfile', creatorProfileSchema);

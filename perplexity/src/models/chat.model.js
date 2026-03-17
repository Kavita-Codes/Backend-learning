import mongoose from 'mongoose';

const chatSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true, // Automatically creates createdAt and updatedAt
  }
);

const chatModel = mongoose.model('chats', chatSchema);

export default chatModel;

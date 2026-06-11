const mongoose = require('mongoose');
const { Schema } = mongoose;

const MessageSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const MessageModel = mongoose.model('Message', MessageSchema);

module.exports = MessageModel;

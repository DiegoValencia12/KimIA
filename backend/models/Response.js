import mongoose from 'mongoose'

const responseSchema = new mongoose.Schema(
  {
    messageId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Message',
      required: true,
      index: true
    },
    content: {
      type: String,
      required: true,
      trim: true
    },
    model: {
      type: String,
      default: 'qwen2.5:7b'
    }
  },
  {
    timestamps: true
  }
)

const Response = mongoose.model('Response', responseSchema)

export default Response
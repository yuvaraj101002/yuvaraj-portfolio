import mongoose from 'mongoose'

export const LIMITS = { name: 100, email: 254, subject: 150, message: 5000 }

const submissionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: LIMITS.name },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: LIMITS.email },
    subject: { type: String, required: true, trim: true, maxlength: LIMITS.subject },
    message: { type: String, required: true, trim: true, maxlength: LIMITS.message },
    read: { type: Boolean, default: false },
  },
  { timestamps: true },
)

submissionSchema.index({ createdAt: -1 })

// Reuse the compiled model when a warm function (or Vite HMR) loads this file again.
export const Submission = mongoose.models.Submission ?? mongoose.model('Submission', submissionSchema)

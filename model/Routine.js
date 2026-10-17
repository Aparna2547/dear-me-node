import mongoose from 'mongoose';

const routineSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    time: {
      type: String,
    },
    completed: {
      type: Boolean,
      default: false,
    },
    category: {
      type: String,
      default: 'General',
    },
    reminder: {
      type: Boolean,
      default: true,
    },
    days: {
      type: [String],
      default: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    },
  },
  { timestamps: true }
);

const Routine = mongoose.model('Routine', routineSchema);
export default Routine;
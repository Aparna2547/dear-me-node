import mongoose from 'mongoose';

const dailyRoutineSchema = new mongoose.Schema(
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
    routines: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Routine',
      },
    ],
  },
  { timestamps: true }
);

const DailyRoutine = mongoose.model('DailyRoutine', dailyRoutineSchema);
export default DailyRoutine;
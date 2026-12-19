import mongoose from 'mongoose';

const CourseRegistrationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    grade: {
      type: String,
      required: true,
      trim: true,
    },
    whatsappNumber: {
      type: String,
      required: true,
    },
    preferredDay: {
      type: String,
      required: true,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    },
    course: {
      type: String,
      default: 'Kids Robotics Course I',
    },
  },
  { timestamps: true }
);

export default mongoose.models.CourseRegistration ||
  mongoose.model('CourseRegistration', CourseRegistrationSchema);

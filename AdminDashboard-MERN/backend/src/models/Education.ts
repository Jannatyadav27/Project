import mongoose, { Schema, Document } from 'mongoose';

export interface IEducation extends Document {
  instituteName: string;
  degree: string;
  startDate: Date;
  endDate?: Date;
  location: string;
  obtainedGPA?: number;
  skillsAcquired: string[];
  projectVerification: string;
  projectCompletionReport: string;
  issuedOn: Date;
  currentlyStudying: boolean;
}

const educationSchema: Schema<IEducation> = new Schema(
  {
    instituteName: { type: String, required: true },
    degree: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    location: { type: String, required: true },
    obtainedGPA: { type: Number },
    skillsAcquired: { type: [String], required: true },
    projectVerification: { type: String, required: true },
    projectCompletionReport: { type: String, required: true },
    issuedOn: { type: Date, required: true },
    currentlyStudying: { type: Boolean, required: true },
  },
  {
    timestamps: true,
  }
);

const Education = mongoose.model<IEducation>('Education', educationSchema);

export default Education;

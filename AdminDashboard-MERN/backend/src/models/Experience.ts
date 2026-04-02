import mongoose, { Schema, Document } from 'mongoose';

export interface IExperience extends Document {
  organizationName: string;
  startDate: Date;
  endDate?: Date;
  locationType: string;
  location: string;
  toolsUsed: string[];
  skillsRequired: string[];
  projectDetails: string;
  currentlyWorking: boolean;
}

const experienceSchema: Schema<IExperience> = new Schema(
  {
    organizationName: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    locationType: { type: String, required: true },
    location: { type: String, required: true },
    toolsUsed: { type: [String], required: true },
    skillsRequired: { type: [String], required: true },
    projectDetails: { type: String, required: true },
    currentlyWorking: { type: Boolean, required: true },
  },
  {
    timestamps: true,
  }
);

const Experience = mongoose.model<IExperience>('Experience', experienceSchema);

export default Experience;

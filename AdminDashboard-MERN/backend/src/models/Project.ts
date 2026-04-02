import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  projectName: string;
  startDate: Date;
  endDate?: Date;
  area: string;
  toolsUsed: string[];
  skillsAcquired: string[];
  projectVerification: string;
  projectCompletionReport: string;
  issuedOn: Date;
  currentlyWorking: boolean;
}

const projectSchema: Schema<IProject> = new Schema(
  {
    projectName: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    area: { type: String, required: true },
    toolsUsed: { type: [String], required: true },
    skillsAcquired: { type: [String], required: true },
    projectVerification: { type: String, required: true },
    projectCompletionReport: { type: String, required: true },
    issuedOn: { type: Date, required: true },
    currentlyWorking: { type: Boolean, required: true },
  },
  {
    timestamps: true,
  }
);

const Project = mongoose.model<IProject>('Project', projectSchema);

export default Project;

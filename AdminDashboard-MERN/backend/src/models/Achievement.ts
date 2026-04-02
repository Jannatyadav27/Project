import mongoose, { Schema, Document } from 'mongoose';

export interface IAchievement extends Document {
  category: string;
  title: string;
  description: string;
  skillsAcquired: string[];
  projectVerification: string;
  projectCompletionReport: string;
  issuedOn: Date;
}

const achievementSchema: Schema<IAchievement> = new Schema(
  {
    category: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    skillsAcquired: { type: [String], required: true },
    projectVerification: { type: String, required: true },
    projectCompletionReport: { type: String, required: true },
    issuedOn: { type: Date, required: true },
  },
  {
    timestamps: true,
  }
);

const Achievement = mongoose.model<IAchievement>('Achievement', achievementSchema);

export default Achievement;

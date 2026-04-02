import mongoose, { Schema, Document } from 'mongoose';

export interface IVolunteering extends Document {
  volunteeringName: string;
  category: string;  // (Volunteering, Certification, Open Source Contributions)
  domain: string;    // (Technical, Core Frameworks, etc.)
  skillsAcquired: string[];
  projectVerification: string;
  projectCompletionReport: string;
  issuedBy?: string; // Only for Certifications
  issuedOn: Date;
  showCredentials: boolean;
}

const volunteeringSchema: Schema<IVolunteering> = new Schema(
  {
    volunteeringName: { type: String, required: true },
    category: { type: String, required: true },
    domain: { type: String, required: true },
    skillsAcquired: { type: [String], required: true },
    projectVerification: { type: String, required: true },
    projectCompletionReport: { type: String, required: true },
    issuedBy: { type: String },
    issuedOn: { type: Date, required: true },
    showCredentials: { type: Boolean, required: true },
  },
  {
    timestamps: true,
  }
);

const Volunteering = mongoose.model<IVolunteering>('Volunteering', volunteeringSchema);

export default Volunteering;

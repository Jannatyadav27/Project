import mongoose, { Schema, Document } from 'mongoose';

export interface ICertification extends Document {
  certificationName: string;
  issuedBy: string;
  skillsAcquired: string[];
  projectVerification: string;
  projectCompletionReport: string;
  issuedOn: Date;
  showCredentials: boolean;
}

const certificationSchema: Schema<ICertification> = new Schema(
  {
    certificationName: { type: String, required: true },
    issuedBy: { type: String, required: true },
    skillsAcquired: { type: [String], required: true },
    projectVerification: { type: String, required: true },
    projectCompletionReport: { type: String, required: true },
    issuedOn: { type: Date, required: true },
    showCredentials: { type: Boolean, required: true },
  },
  {
    timestamps: true,
  }
);

const Certification = mongoose.model<ICertification>('Certification', certificationSchema);

export default Certification;

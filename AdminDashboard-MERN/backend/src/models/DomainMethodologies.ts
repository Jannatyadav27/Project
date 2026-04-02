import mongoose, { Schema, Document } from 'mongoose';

export interface IDomainMethodologies extends Document {
  frameworkAnalysis: string[];
  projectLifecycle: string[];
  roleBasedSkills: string[];
  methodologiesUsed: string[];
  domainChallenges: string[];
  problemDescription: string;
  problemSolvingApproach: string[];
  solutionSummary: string;
  postLearningReflection: string[];
  issuedOn: Date;
}

const domainMethodologiesSchema: Schema<IDomainMethodologies> = new Schema(
  {
    frameworkAnalysis: { type: [String], required: true },
    projectLifecycle: { type: [String], required: true },
    roleBasedSkills: { type: [String], required: true },
    methodologiesUsed: { type: [String], required: true },
    domainChallenges: { type: [String], required: true },
    problemDescription: { type: String, required: true },
    problemSolvingApproach: { type: [String], required: true },
    solutionSummary: { type: String, required: true },
    postLearningReflection: { type: [String], required: true },
    issuedOn: { type: Date, required: true },
  },
  {
    timestamps: true,
  }
);

const DomainMethodologies = mongoose.model<IDomainMethodologies>('DomainMethodologies', domainMethodologiesSchema);

export default DomainMethodologies;

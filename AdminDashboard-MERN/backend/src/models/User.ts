import mongoose, { Schema, Document } from 'mongoose';
import { IAchievement } from './Achievement';
import { ICertification } from './Certification';
import { IExperience } from './Experience';
import { IProject } from './Project';
import { IEducation } from './Education';
import { IVolunteering } from './Volunteering';
import { IDomainMethodologies } from './DomainMethodologies';

// Define the User interface
interface IUser extends Document {
  fullName: string;
  email: string;
  password: string;
  location?: string;
  picture?: string;
  phoneNumber?: string;
  bio?: string;
  careerObjective?: string;
  profileHighlights?: string;
  dateOfBirth?: Date;
  keyHighlights?: string[];
  achievements?: IAchievement[];
  certifications?: ICertification[];
  experiences?: IExperience[];
  projects?: IProject[];
  educations?: IEducation[];
  volunteering?: IVolunteering[];
  domainMethodologies?: IDomainMethodologies[];
}

// Create the User schema
const userSchema: Schema<IUser> = new Schema(
  {
    fullName: { type: String, required: true }, 
    email: { type: String, required: true, unique: true }, 
    password: { type: String, required: true }, 
    location: { type: String },
    picture: { type: String }, 
    phoneNumber: { type: String }, 
    bio: { type: String }, 
    careerObjective: { type: String }, 
    profileHighlights: { type: String }, 
    dateOfBirth: { type: Date },
    keyHighlights: { type: [String] }, 
    achievements: [{type: Schema.Types.ObjectId, ref: 'Achievement'}],
    certifications: [{type: Schema.Types.ObjectId, ref: 'Certification'}],
    experiences: [{type: Schema.Types.ObjectId, ref: 'Experience'}],
    projects: [{type: Schema.Types.ObjectId, ref: 'Project'}],
    educations: [{type: Schema.Types.ObjectId, ref: 'Education'}],
    volunteering: [{type: Schema.Types.ObjectId, ref: 'Volunteering'}],
    domainMethodologies: [{type: Schema.Types.ObjectId, ref: 'DomainMethodologies'}],
  },
  {
    timestamps: true,
  }
);


const User = mongoose.model<IUser>('User', userSchema);

export default User;

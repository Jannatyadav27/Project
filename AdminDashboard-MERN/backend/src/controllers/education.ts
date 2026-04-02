import { Request, Response } from 'express';
import Education from '../models/Education';
import ApiResponse from '../utils/ApiResponse';
import ApiError from '../utils/ApiError';
import User from '../models/User';

// Create a new education record
const createEducation = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      instituteName,
      degree,
      startDate,
      endDate,
      location,
      obtainedGPA,
      skillsAcquired,
      projectVerification,
      projectCompletionReport,
      issuedOn,
      currentlyStudying,
    } = req.body;

    // Validation
    if (!instituteName || !degree || !startDate || !location || !skillsAcquired || !projectVerification || !projectCompletionReport || !issuedOn || currentlyStudying === undefined) {
      throw new ApiError(400, 'All fields are required');
    }

    // Create a new education record
    const newEducation = new Education({
      instituteName,
      degree,
      startDate,
      endDate,
      location,
      obtainedGPA,
      skillsAcquired,
      projectVerification,
      projectCompletionReport,
      issuedOn,
      currentlyStudying,
    });

    await newEducation.save();

    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    user.educations.push(newEducation._id);
    await user.save();

    res.status(201).json(new ApiResponse(201, { education: newEducation }, 'Education record created successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get a list of education records
const getEducation = async (req: Request, res: Response): Promise<void> => {
  try {
    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    user = await user.populate('education');
    const education = user.education;

    res.status(200).json(new ApiResponse(200, { education }, 'Education records retrieved successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get a single education record by ID
const getEducationById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const education = await Education.findById(id);

    if (!education) {
      throw new ApiError(404, 'Education record not found');
    }

    res.status(200).json(new ApiResponse(200, { education }, 'Education record retrieved successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Update an education record
const updateEducation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const {
      instituteName,
      degree,
      startDate,
      endDate,
      location,
      obtainedGPA,
      skillsAcquired,
      projectVerification,
      projectCompletionReport,
      issuedOn,
      currentlyStudying,
    } = req.body;

    // Find education record by ID
    let education = await Education.findById(id);

    if (!education) {
      throw new ApiError(404, 'Education record not found');
    }

    // Update education record details
    education.instituteName = instituteName || education.instituteName;
    education.degree = degree || education.degree;
    education.startDate = startDate || education.startDate;
    education.endDate = endDate || education.endDate;
    education.location = location || education.location;
    education.obtainedGPA = obtainedGPA || education.obtainedGPA;
    education.skillsAcquired = skillsAcquired || education.skillsAcquired;
    education.projectVerification = projectVerification || education.projectVerification;
    education.projectCompletionReport = projectCompletionReport || education.projectCompletionReport;
    education.issuedOn = issuedOn || education.issuedOn;
    education.currentlyStudying = currentlyStudying !== undefined ? currentlyStudying : education.currentlyStudying;

    await education.save();

    res.status(200).json(new ApiResponse(200, { education }, 'Education record updated successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Delete an education record
const deleteEducation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    // Find education record by ID and delete it
    const education = await Education.findByIdAndDelete(id);

    if (!education) {
      throw new ApiError(404, 'Education record not found');
    }

    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    user.education.remove(education._id);
    await user.save();

    res.status(200).json(new ApiResponse(200, {}, 'Education record deleted successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export {
  createEducation,
  getEducation,
  getEducationById,
  updateEducation,
  deleteEducation,
};

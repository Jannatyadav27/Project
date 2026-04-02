import { Request, Response } from 'express';
import Experience from '../models/Experience';
import ApiResponse from '../utils/ApiResponse';
import ApiError from '../utils/ApiError';
import User from '../models/User';

// Create a new experience record
const createExperience = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      organizationName,
      startDate,
      endDate,
      locationType,
      location,
      toolsUsed,
      skillsRequired,
      projectDetails,
      currentlyWorking,
    } = req.body;
 
    // Validation
    if (!organizationName || !startDate || !locationType || !location || !toolsUsed || !skillsRequired || !projectDetails || currentlyWorking === undefined) {
      throw new ApiError(400, 'All fields are required');
    }

    // Create a new experience record
    const newExperience = new Experience({
      organizationName,
      startDate,
      endDate,
      locationType,
      location,
      toolsUsed,
      skillsRequired,
      projectDetails,
      currentlyWorking,
    });

    await newExperience.save();
 
    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    user.experiences.push(newExperience._id);
    await user.save();

    res.status(201).json(new ApiResponse(201, { experience: newExperience }, 'Experience record created successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get a list of experience records
const getExperience = async (req: Request, res: Response): Promise<void> => {
  try {
    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    user = await user.populate('experience');
    const experience = user.experience;

    res.status(200).json(new ApiResponse(200, { experience }, 'Experience records retrieved successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get a single experience record by ID
const getExperienceById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const experience = await Experience.findById(id);

    if (!experience) {
      throw new ApiError(404, 'Experience record not found');
    }

    res.status(200).json(new ApiResponse(200, { experience }, 'Experience record retrieved successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Update an experience record
const updateExperience = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const {
      organizationName,
      startDate,
      endDate,
      locationType,
      location,
      toolsUsed,
      skillsRequired,
      projectDetails,
      currentlyWorking,
    } = req.body;

    // Find experience record by ID
    let experience = await Experience.findById(id);

    if (!experience) {
      throw new ApiError(404, 'Experience record not found');
    }

    // Update experience record details
    experience.organizationName = organizationName || experience.organizationName;
    experience.startDate = startDate || experience.startDate;
    experience.endDate = endDate || experience.endDate;
    experience.locationType = locationType || experience.locationType;
    experience.location = location || experience.location;
    experience.toolsUsed = toolsUsed || experience.toolsUsed;
    experience.skillsRequired = skillsRequired || experience.skillsRequired;
    experience.projectDetails = projectDetails || experience.projectDetails;
    experience.currentlyWorking = currentlyWorking !== undefined ? currentlyWorking : experience.currentlyWorking;

    await experience.save();

    res.status(200).json(new ApiResponse(200, { experience }, 'Experience record updated successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Delete an experience record
const deleteExperience = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    // Find experience record by ID and delete it
    const experience = await Experience.findByIdAndDelete(id);

    if (!experience) {
      throw new ApiError(404, 'Experience record not found');
    }

    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    user.experience.remove(experience._id);
    await user.save();

    res.status(200).json(new ApiResponse(200, {}, 'Experience record deleted successfully'));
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
  createExperience,
  getExperience,
  getExperienceById,
  updateExperience,
  deleteExperience,
};

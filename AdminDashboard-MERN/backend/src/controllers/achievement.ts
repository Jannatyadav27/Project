import { Request, Response } from 'express';
import Achievement from '../models/Achievement';
import ApiResponse from '../utils/ApiResponse';
import ApiError from '../utils/ApiError';
import User from '../models/User';

// Create a new achievement
const createAchievement = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      category,
      title,
      description,
      skillsAcquired,
      projectVerification,
      projectCompletionReport,
      issuedOn,
    } = req.body;

    // Validation
    if (!category || !title || !description || !skillsAcquired || !projectVerification || !projectCompletionReport || !issuedOn) {
      throw new ApiError(400, 'All fields are required');
    }

    // Create a new achievement
    const newAchievement = new Achievement({
      category,
      title,
      description,
      skillsAcquired,
      projectVerification,
      projectCompletionReport,
      issuedOn,
    });

    await newAchievement.save();

    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    user.achievements.push(newAchievement._id);
    await user.save();

    res.status(201).json(new ApiResponse(201, { achievement: newAchievement }, 'Achievement created successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get a list of achievements
const getAchievements = async (req: Request, res: Response): Promise<void> => {
  try {

    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    user = await user.populate('achievements');
    const achievements = user.achievements;

    // if (!achievements || achievements.length === 0) {
    //   throw new ApiError(404, 'No achievements found');
    // }

    res.status(200).json(new ApiResponse(200, { achievements }, 'Achievements retrieved successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get a single achievement by ID
const getAchievement = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const achievement = await Achievement.findById(id);

    if (!achievement) {
      throw new ApiError(404, 'Achievement not found');
    }

    res.status(200).json(new ApiResponse(200, { achievement }, 'Achievement retrieved successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Update an achievement
const updateAchievement = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const {
      category,
      title,
      description,
      skillsAcquired,
      projectVerification,
      projectCompletionReport,
      issuedOn,
    } = req.body;

    // Find achievement by ID
    let achievement = await Achievement.findById(id);

    if (!achievement) {
      throw new ApiError(404, 'Achievement not found');
    }

    // Update achievement details
    achievement.category = category || achievement.category;
    achievement.title = title || achievement.title;
    achievement.description = description || achievement.description;
    achievement.skillsAcquired = skillsAcquired || achievement.skillsAcquired;
    achievement.projectVerification = projectVerification || achievement.projectVerification;
    achievement.projectCompletionReport = projectCompletionReport || achievement.projectCompletionReport;
    achievement.issuedOn = issuedOn || achievement.issuedOn;

    await achievement.save();

    res.status(200).json(new ApiResponse(200, { achievement }, 'Achievement updated successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Delete an achievement
const deleteAchievement = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    // Find achievement by ID and delete it
    const achievement = await Achievement.findByIdAndDelete(id);

    if(!achievement) {
      throw new ApiError(404, 'Achievement not found');
    }

    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    user.achievements.remove(achievement._id);
    await user.save();

    res.status(200).json(new ApiResponse(200, {}, 'Achievement deleted successfully'));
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
  createAchievement,
  getAchievements,
  getAchievement,
  updateAchievement,
  deleteAchievement,
};

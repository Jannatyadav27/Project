import { Request, Response } from 'express';
import Volunteering from '../models/Volunteering';
import ApiResponse from '../utils/ApiResponse';
import ApiError from '../utils/ApiError';
import User from '../models/User';

// Create a new volunteering record
const createVolunteering = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      volunteeringName,
      category,
      domain,
      skillsAcquired,
      projectVerification,
      projectCompletionReport,
      issuedBy,
      issuedOn,
      showCredentials,
    } = req.body;

    // Validation
    if (!volunteeringName || !category || !domain || !skillsAcquired || !projectVerification || !projectCompletionReport || !issuedOn || showCredentials === undefined) {
      throw new ApiError(400, 'All fields are required');
    }

    // Create a new volunteering record
    const newVolunteering = new Volunteering({
      volunteeringName,
      category,
      domain,
      skillsAcquired,
      projectVerification,
      projectCompletionReport,
      issuedBy,
      issuedOn,
      showCredentials,
    });

    await newVolunteering.save();

    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    user.volunteering.push(newVolunteering._id);
    await user.save();

    res.status(201).json(new ApiResponse(201, { volunteering: newVolunteering }, 'Volunteering record created successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get a list of volunteering records
const getVolunteering = async (req: Request, res: Response): Promise<void> => {
  try {
    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    user = await user.populate('volunteering');
    const volunteering = user.volunteering;

    res.status(200).json(new ApiResponse(200, { volunteering }, 'Volunteering records retrieved successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get a single volunteering record by ID
const getVolunteeringById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const volunteering = await Volunteering.findById(id);

    if (!volunteering) {
      throw new ApiError(404, 'Volunteering record not found');
    }

    res.status(200).json(new ApiResponse(200, { volunteering }, 'Volunteering record retrieved successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Update a volunteering record
const updateVolunteering = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const {
      volunteeringName,
      category,
      domain,
      skillsAcquired,
      projectVerification,
      projectCompletionReport,
      issuedBy,
      issuedOn,
      showCredentials,
    } = req.body;

    // Find volunteering record by ID
    let volunteering = await Volunteering.findById(id);

    if (!volunteering) {
      throw new ApiError(404, 'Volunteering record not found');
    }

    // Update volunteering record details
    volunteering.volunteeringName = volunteeringName || volunteering.volunteeringName;
    volunteering.category = category || volunteering.category;
    volunteering.domain = domain || volunteering.domain;
    volunteering.skillsAcquired = skillsAcquired || volunteering.skillsAcquired;
    volunteering.projectVerification = projectVerification || volunteering.projectVerification;
    volunteering.projectCompletionReport = projectCompletionReport || volunteering.projectCompletionReport;
    volunteering.issuedBy = issuedBy || volunteering.issuedBy;
    volunteering.issuedOn = issuedOn || volunteering.issuedOn;
    volunteering.showCredentials = showCredentials !== undefined ? showCredentials : volunteering.showCredentials;

    await volunteering.save();

    res.status(200).json(new ApiResponse(200, { volunteering }, 'Volunteering record updated successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Delete a volunteering record
const deleteVolunteering = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    // Find volunteering record by ID and delete it
    const volunteering = await Volunteering.findByIdAndDelete(id);

    if (!volunteering) {
      throw new ApiError(404, 'Volunteering record not found');
    }

    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    user.volunteering.remove(volunteering._id);
    await user.save();

    res.status(200).json(new ApiResponse(200, {}, 'Volunteering record deleted successfully'));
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
  createVolunteering,
  getVolunteering,
  getVolunteeringById,
  updateVolunteering,
  deleteVolunteering,
};

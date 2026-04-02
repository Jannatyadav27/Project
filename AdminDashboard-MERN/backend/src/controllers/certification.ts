import { Request, Response } from 'express';
import Certification from '../models/Certification';
import ApiResponse from '../utils/ApiResponse';
import ApiError from '../utils/ApiError';
import User from '../models/User';

// Create a new certification
const createCertification = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      certificationName,
      issuedBy,
      skillsAcquired,
      projectVerification,
      projectCompletionReport,
      issuedOn,
      showCredentials,
    } = req.body;

    // Validation
    if (!certificationName || !issuedBy || !skillsAcquired || !projectVerification || !projectCompletionReport || !issuedOn || showCredentials === undefined) {
      throw new ApiError(400, 'All fields are required');
    }

    // Create a new certification
    const newCertification = new Certification({
      certificationName,
      issuedBy,
      skillsAcquired,
      projectVerification,
      projectCompletionReport,
      issuedOn,
      showCredentials,
    });

    await newCertification.save();

    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    user.certifications.push(newCertification._id);
    await user.save();

    res.status(201).json(new ApiResponse(201, { certification: newCertification }, 'Certification created successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get a list of certifications
const getCertifications = async (req: Request, res: Response): Promise<void> => {
  try {
    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    user = await user.populate('certifications');
    const certifications = user.certifications;

    res.status(200).json(new ApiResponse(200, { certifications }, 'Certifications retrieved successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get a single certification by ID
const getCertification = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const certification = await Certification.findById(id);

    if (!certification) {
      throw new ApiError(404, 'Certification not found');
    }

    res.status(200).json(new ApiResponse(200, { certification }, 'Certification retrieved successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Update a certification
const updateCertification = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const {
      certificationName,
      issuedBy,
      skillsAcquired,
      projectVerification,
      projectCompletionReport,
      issuedOn,
      showCredentials,
    } = req.body;

    // Find certification by ID
    let certification = await Certification.findById(id);

    if (!certification) {
      throw new ApiError(404, 'Certification not found');
    }

    // Update certification details
    certification.certificationName = certificationName || certification.certificationName;
    certification.issuedBy = issuedBy || certification.issuedBy;
    certification.skillsAcquired = skillsAcquired || certification.skillsAcquired;
    certification.projectVerification = projectVerification || certification.projectVerification;
    certification.projectCompletionReport = projectCompletionReport || certification.projectCompletionReport;
    certification.issuedOn = issuedOn || certification.issuedOn;
    certification.showCredentials = showCredentials !== undefined ? showCredentials : certification.showCredentials;

    await certification.save();

    res.status(200).json(new ApiResponse(200, { certification }, 'Certification updated successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Delete a certification
const deleteCertification = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    // Find certification by ID and delete it
    const certification = await Certification.findByIdAndDelete(id);

    if (!certification) {
      throw new ApiError(404, 'Certification not found');
    }

    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    user.certifications.remove(certification._id);
    await user.save();

    res.status(200).json(new ApiResponse(200, {}, 'Certification deleted successfully'));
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
  createCertification,
  getCertifications,
  getCertification,
  updateCertification,
  deleteCertification,
};

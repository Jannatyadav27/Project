import { Request, Response } from 'express';
import ApiResponse from '../utils/ApiResponse';
import ApiError from '../utils/ApiError';
import User from '../models/User';
import DomainMethodologies from '../models/DomainMethodologies';

// Create a new domain methodology
const createDomainMethodology = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      frameworkAnalysis,
      projectLifecycle,
      roleBasedSkills,
      methodologiesUsed,
      domainChallenges,
      problemDescription,
      problemSolvingApproach,
      solutionSummary,
      postLearningReflection,
      issuedOn,
    } = req.body;

    // Validation
    if (
      !frameworkAnalysis ||
      !projectLifecycle ||
      !roleBasedSkills ||
      !methodologiesUsed ||
      !domainChallenges ||
      !problemDescription ||
      !problemSolvingApproach ||
      !solutionSummary ||
      !postLearningReflection ||
      !issuedOn
    ) {
      throw new ApiError(400, 'All fields are required');
    }

    // Create a new domain methodology record
    const newDomainMethodology = new DomainMethodologies({
      frameworkAnalysis,
      projectLifecycle,
      roleBasedSkills,
      methodologiesUsed,
      domainChallenges,
      problemDescription,
      problemSolvingApproach,
      solutionSummary,
      postLearningReflection,
      issuedOn,
    });

    await newDomainMethodology.save();

    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    user.domainMethodologies.push(newDomainMethodology._id);
    await user.save();

    res.status(201).json(new ApiResponse(201, { domainMethodology: newDomainMethodology }, 'Domain methodology created successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get a list of domain methodologies
const getDomainMethodologies = async (req: Request, res: Response): Promise<void> => {
  try {
    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    user = await user.populate('domainMethodologies');
    const domainMethodologies = user.domainMethodologies;

    res.status(200).json(new ApiResponse(200, { domainMethodologies }, 'Domain methodologies retrieved successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get a single domain methodology by ID
const getDomainMethodology = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const domainMethodology = await DomainMethodologies.findById(id);

    if (!domainMethodology) {
      throw new ApiError(404, 'Domain methodology not found');
    }

    res.status(200).json(new ApiResponse(200, { domainMethodology }, 'Domain methodology retrieved successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Update a domain methodology
const updateDomainMethodology = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const {
      frameworkAnalysis,
      projectLifecycle,
      roleBasedSkills,
      methodologiesUsed,
      domainChallenges,
      problemDescription,
      problemSolvingApproach,
      solutionSummary,
      postLearningReflection,
      issuedOn,
    } = req.body;

    // Find domain methodology by ID
    let domainMethodology = await DomainMethodologies.findById(id);

    if (!domainMethodology) {
      throw new ApiError(404, 'Domain methodology not found');
    }

    // Update domain methodology details
    domainMethodology.frameworkAnalysis = frameworkAnalysis || domainMethodology.frameworkAnalysis;
    domainMethodology.projectLifecycle = projectLifecycle || domainMethodology.projectLifecycle;
    domainMethodology.roleBasedSkills = roleBasedSkills || domainMethodology.roleBasedSkills;
    domainMethodology.methodologiesUsed = methodologiesUsed || domainMethodology.methodologiesUsed;
    domainMethodology.domainChallenges = domainChallenges || domainMethodology.domainChallenges;
    domainMethodology.problemDescription = problemDescription || domainMethodology.problemDescription;
    domainMethodology.problemSolvingApproach = problemSolvingApproach || domainMethodology.problemSolvingApproach;
    domainMethodology.solutionSummary = solutionSummary || domainMethodology.solutionSummary;
    domainMethodology.postLearningReflection = postLearningReflection || domainMethodology.postLearningReflection;
    domainMethodology.issuedOn = issuedOn || domainMethodology.issuedOn;

    await domainMethodology.save();

    res.status(200).json(new ApiResponse(200, { domainMethodology }, 'Domain methodology updated successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Delete a domain methodology
const deleteDomainMethodology = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    // Find domain methodology by ID and delete it
    const domainMethodology = await DomainMethodologies.findByIdAndDelete(id);

    if (!domainMethodology) {
      throw new ApiError(404, 'Domain methodology not found');
    }

    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    user.domainMethodologies.remove(domainMethodology._id);
    await user.save();

    res.status(200).json(new ApiResponse(200, {}, 'Domain methodology deleted successfully'));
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
  createDomainMethodology,
  getDomainMethodologies,
  getDomainMethodology,
  updateDomainMethodology,
  deleteDomainMethodology,
};

import { Request, Response } from 'express';
import Project from '../models/Project';
import ApiResponse from '../utils/ApiResponse';
import ApiError from '../utils/ApiError';
import User from '../models/User';

// Create a new project
const createProject = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      projectName,
      startDate,
      endDate,
      area,
      toolsUsed,
      skillsAcquired,
      projectVerification,
      projectCompletionReport,
      issuedOn,
      currentlyWorking,
    } = req.body;

    // Validation
    if (!projectName || !startDate || !area || !toolsUsed || !skillsAcquired || !projectVerification || !projectCompletionReport || !issuedOn || currentlyWorking === undefined) {
      throw new ApiError(400, 'All fields are required');
    }

    // Create a new project
    const newProject = new Project({
      projectName,
      startDate,
      endDate,         
      area,
      toolsUsed,
      skillsAcquired,
      projectVerification,
      projectCompletionReport,
      issuedOn,
      currentlyWorking,
    });

    await newProject.save();

    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    user.projects.push(newProject._id);
    await user.save();

    res.status(201).json(new ApiResponse(201, { project: newProject }, 'Project created successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get a list of projects
const getProjects = async (req: Request, res: Response): Promise<void> => {
  try {
    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    user = await user.populate('projects');
    const projects = user.projects;

    res.status(200).json(new ApiResponse(200, { projects }, 'Projects retrieved successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get a single project by ID
const getProject = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const project = await Project.findById(id);

    if (!project) {
      throw new ApiError(404, 'Project not found');
    }

    res.status(200).json(new ApiResponse(200, { project }, 'Project retrieved successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Update a project
const updateProject = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const {
      projectName,
      startDate,
      endDate,
      area,
      toolsUsed,
      skillsAcquired,
      projectVerification,
      projectCompletionReport,
      issuedOn,
      currentlyWorking,
    } = req.body;

    // Find project by ID
    let project = await Project.findById(id);

    if (!project) {
      throw new ApiError(404, 'Project not found');
    }

    // Update project details
    project.projectName = projectName || project.projectName;
    project.startDate = startDate || project.startDate;
    project.endDate = endDate || project.endDate;
    project.area = area || project.area;
    project.toolsUsed = toolsUsed || project.toolsUsed;
    project.skillsAcquired = skillsAcquired || project.skillsAcquired;
    project.projectVerification = projectVerification || project.projectVerification;
    project.projectCompletionReport = projectCompletionReport || project.projectCompletionReport;
    project.issuedOn = issuedOn || project.issuedOn;
    project.currentlyWorking = currentlyWorking !== undefined ? currentlyWorking : project.currentlyWorking;

    await project.save();

    res.status(200).json(new ApiResponse(200, { project }, 'Project updated successfully'));
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Delete a project
const deleteProject = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    // Find project by ID and delete it
    const project = await Project.findByIdAndDelete(id);

    if (!project) {
      throw new ApiError(404, 'Project not found');
    }

    let user = (req as any).user;
    user = await User.findById(user._id).select('-password');
    user.projects.remove(project._id);
    await user.save();

    res.status(200).json(new ApiResponse(200, {}, 'Project deleted successfully'));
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
  createProject,
  getProjects,
  getProject,
  updateProject,
  deleteProject,
};

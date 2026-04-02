import { CookieOptions, Request, Response } from 'express';
import bcrypt from 'bcrypt';
import User from '../models/User';
import ApiResponse from '../utils/ApiResponse';
import ApiError from '../utils/ApiError';
import jwt, { SignOptions } from 'jsonwebtoken';

interface UserType {
  _id: string;
}

const generateTokens = async (id: string): Promise<{ accessToken: string }> => {
  // Find user by ID and exclude password field
  const user = await User.findById(id).select('-password');
  if (!user) {
    throw new ApiError(404, 'User does not exist');
  }

  // Generate access token
  const accessToken = jwt.sign(
    { _id: user._id },
    process.env.ACCESS_TOKEN_SECRET as string,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRY || '1h' } as SignOptions
  );

  return { accessToken };
};


// Register  function
const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password, fullName } = req.body;

    if (!email || !password || !fullName) {
      throw new ApiError(400, 'All fields are required');
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new ApiError(409, 'User with this email already exists');
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new user
    const newUser = new User({
      email,
      password: hashedPassword,
      fullName,
    });

    await newUser.save();

    const user = await User.findById(newUser._id).select('-password');

    res
      .status(201)
      .json(new ApiResponse(201, { user }, 'User registered successfully'));
    return;

  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Login  function
const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new ApiError(404, 'Email and password are required');
    }

    // Find user by email
    const user = await User.findOne({ email });

    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    // Compare the hashed password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new ApiError(401, 'Invalid email or password');
    }
    
    const {accessToken} = await generateTokens(user?._id as string);
    const options:CookieOptions = {
      httpOnly: true, secure: process.env.NODE_ENV != 'development', sameSite: 'strict', maxAge: 60*60*24*30
    }
    res
      .cookie("accessToken", accessToken, options)

    res
      .status(200)
      .json(new ApiResponse(200, { user }, 'Login successful'));
    return;

  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json(new ApiError(error.statusCode, error.message));
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
// Update user data
const updateUser = async (req: Request, res: Response): Promise<void> => {
  try {
    let user = (req as any).user;
    const {
      fullName,
      location,
      picture,
      phoneNumber,
      bio,
      careerObjective,
      profileHighlights,
      dateOfBirth,
      keyHighlights,
    } = req.body;

    // Find user by ID
    user = await User.findById(user._id).select('-password');

    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    // Update user details
    user.fullName = fullName || user.fullName;
    user.location = location || user.location;
    user.picture = picture || user.picture;
    user.phoneNumber = phoneNumber || user.phoneNumber;
    user.bio = bio || user.bio;
    user.careerObjective = careerObjective || user.careerObjective;
    user.profileHighlights = profileHighlights || user.profileHighlights;
    user.dateOfBirth = dateOfBirth || user.dateOfBirth;
    user.keyHighlights = keyHighlights || user.keyHighlights;

    await user.save();

    res
      .status(200)
      .json(new ApiResponse(200, { user }, 'User data updated successfully'));
    return;

  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get user data
const getUser = async (req: Request, res: Response): Promise<void> => {
  try {
    let user = (req as any).user;

    // Find user by ID
    user = await User.findById(user._id).select('-password');

    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    res
      .status(200)
      .json(new ApiResponse(200, { user }, 'User data retrieved successfully'));
    return;

  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Delete user account
const deleteUser = async (req: Request, res: Response): Promise<void> => {
  try {
    let user = (req as any).user;

    user = await User.findByIdAndDelete(user._id).select('-password');
    
    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    res
      .status(200)
      .json(new ApiResponse(200, {}, 'User account deleted successfully'));
    return;

  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export { register, login, updateUser, getUser, deleteUser };

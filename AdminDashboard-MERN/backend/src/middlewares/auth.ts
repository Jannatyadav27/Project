import { Request, Response, NextFunction } from "express";
import Jwt from "jsonwebtoken";
import ApiError from "../utils/ApiError";
import User from "../models/User";

interface DecodedToken {
  _id: string;
}

interface CustomRequest extends Request {
  user?: any; 
}

const Auth = async (req: CustomRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    // Extract token from cookies or Authorization header
    const token = req.cookies?.accessToken || req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      throw new ApiError(401, 'Unauthorized request');
    }
    
    // Verify the token
    const decodedToken = Jwt.verify(token, process.env.ACCESS_TOKEN_SECRET as string) as DecodedToken;
    
    const user = await User.findById(decodedToken?._id).select('-password -refreshToken');
    if (!user) {
      throw new ApiError(401, 'The user does not exist!');
    }
    
    // Add user to the request object
    req.user = user;

    next();

  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({ error: error.message });
      return;
    }
    res.status(401).json({ error: 'Invalid Access Token' });
  }
}

export { Auth };

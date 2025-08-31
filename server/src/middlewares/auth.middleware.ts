    // VERSION 1: Proper TypeScript with all types
import jwt from "jsonwebtoken";
import { User } from '../models/user.model';
import { ApiError } from "../utils/ApiError";
import { asyncHandler } from "../utils/asyncHandler";
import { Request, Response, NextFunction } from "express";

// Extend Express Request interface
declare global {
    namespace Express {
        interface Request {
            user?: any;
        }
    }
}

export const verifyJWT = asyncHandler(async(req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "")
        
        if(!token){
            throw new ApiError(401,"unauthorized request")
        }
        
        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!) as any;
        
        const user = await User.findById(decodedToken?._id).select("-password -refreshToken")
        
        if(!user){
            throw new ApiError(401,"invalid access")
        }
        
        req.user = user;
        next()
    } catch (error: any) {
        throw new ApiError(401, error?.message || "Invalid access token")
    }
});


/* // VERSION 2: Simple with @ts-ignore (Your preferred way)
import jwt from "jsonwebtoken";
import { User } from '../models/user.model';
import { ApiError } from "../utils/ApiError";
import { asyncHandler } from "../utils/asyncHandler";

// @ts-ignore
export const verifyJWT = asyncHandler(async(req, res, next) => {
    try {
        const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "")
        
        if(!token){
            throw new ApiError(401,"unauthorized request")
        }
        
        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!) as any;
        
        const user = await User.findById(decodedToken?._id).select("-password -refreshToken")
        
        if(!user){
            throw new ApiError(401,"invalid access")
        }
        
        req.user = user;
        next()
    } catch (error: any) {
        throw new ApiError(401, error?.message || "Invalid access token")
    }
}); */
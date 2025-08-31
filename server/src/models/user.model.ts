import mongoose, { Schema, Document } from "mongoose";
import bcrypt from "bcryptjs";

interface Iuser extends Document {
  userName: string;
  fullName: string;
  email: string;
  avatar: string;
  coverImage?: string;
  watchHistory: string[];
  password: string;
  refreshToken: string;
  createdAt: Date;
  updatedAt: Date;
  isPasswordCorrect(password: string): Promise<boolean>;
  generateAccessToken(): string;
  generateRefreshToken(): string;
}

const userSchema = new Schema<Iuser>({
  userName: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    index: true,
  },
  fullName: {
    type: String,
    required: true,
    trim: true,
    index: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  avatar: {
    type: String,
    required: true,
  },
  coverImage: {
    type: String,
  },
  watchHistory: [
    {
      type: Schema.Types.ObjectId,
      ref: "video", // reference to Video model
    },
  ],
  password: {
    type: String,
    required: [true, "password is required"],
  },
  refreshToken: {
    type: String,
    default: "",
  },
}, {
  timestamps: true
});

// Pre-save hook → hash password before saving
userSchema.pre<Iuser>("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Check if entered password matches hashed password
userSchema.methods.isPasswordCorrect = async function (password: string) {
  return await bcrypt.compare(password, this.password);
};

// Generate short-lived access token
userSchema.methods.generateAccessToken = function () {
  const jwt = require("jsonwebtoken");
  return jwt.sign(
    {
      _id: this._id,
      userName: this.userName,
      fullName: this.fullName,
      email: this.email,
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIREY,
    }
  );
};

// Generate long-lived refresh token
userSchema.methods.generateRefreshToken = function () {
  const jwt = require("jsonwebtoken");
  return jwt.sign(
    { _id: this._id },
    process.env.REFRESH_TOKEN_SECRET,
    {
      expiresIn: process.env.REFRESH_TOKEN_EXPIREY,
    }
  );
};

export const User = mongoose.model<Iuser>("User", userSchema);
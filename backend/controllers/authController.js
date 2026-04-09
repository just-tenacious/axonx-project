import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import catchAsync from '../utils/catchAsync.js';
import ApiError from '../utils/ApiError.js';
import sendEmail from '../utils/email.js';

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '15m'
  });
};

const sendTokenResponse = (user, statusCode, res) => {
  const token = signToken(user._id);

  // Refresh token
  const refreshToken = jwt.sign({ id: user._id }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRE || '7d'
  });

  const options = {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production'
  };

  res.status(statusCode)
    .cookie('refreshToken', refreshToken, options)
    .json({
      success: true,
      token,
      user
    });
};

export const register = catchAsync(async (req, res, next) => {
  const { name, username, email, password, role, phone } = req.body;

  // Check unique username
  const existingUser = await User.findOne({ username });
  if (existingUser) {
    return next(new ApiError(400, 'Username already taken'));
  }

  // Create user
  const user = await User.create({
    name, username, email, password, role, phone
  });

  // Create verification token
  const verificationToken = crypto.randomBytes(20).toString('hex');
  user.emailVerificationToken = crypto.createHash('sha256').update(verificationToken).digest('hex');
  user.emailVerificationExpires = Date.now() + 10 * 60 * 1000; // 10 minutes
  await user.save({ validateBeforeSave: false });

  // Send Email
  const verifyUrl = `${req.protocol}://${req.get('host')}/api/auth/verify-email/${verificationToken}`;
  try {
    await sendEmail({
      email: user.email,
      subject: 'AxonX - Email Verification',
      message: `Please verify your email via: \n\n ${verifyUrl}`,
      html: `<h2>Welcome to AxonX!</h2><p>Click <a href="${verifyUrl}">here</a> to verify your email.</p>`
    });
  } catch (err) {
    user.emailVerificationToken = undefined;
    user.emailVerificationExpires = undefined;
    await user.save({ validateBeforeSave: false });
    return next(new ApiError(500, 'Email could not be sent'));
  }

  // Depending on role, create empty profiles mapping
  // Omitted complex profile creation for brevity, would sit here

  sendTokenResponse(user, 201, res);
});

export const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    return next(new ApiError(401, 'Invalid credentials'));
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return next(new ApiError(401, 'Invalid credentials'));
  }

  user.lastLogin = Date.now();
  await user.save({ validateBeforeSave: false });

  sendTokenResponse(user, 200, res);
});

export const verifyEmail = catchAsync(async (req, res, next) => {
  const resetToken = crypto.createHash('sha256').update(req.params.resettoken).digest('hex');

  const user = await User.findOne({
    emailVerificationToken: resetToken,
    emailVerificationExpires: { $gt: Date.now() }
  });

  if (!user) {
    return next(new ApiError(400, 'Invalid or expired token'));
  }

  user.isVerified = true;
  user.emailVerificationToken = undefined;
  user.emailVerificationExpires = undefined;
  await user.save({ validateBeforeSave: false });

  res.status(200).json({ success: true, message: 'Email verified successfully' });
});

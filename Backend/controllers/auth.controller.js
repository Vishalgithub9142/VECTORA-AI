const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const tokenBlacklistModel = require('../models/blacklist.model');
const asyncHandler = require('../utils/asyncHandler');
const { setAuthCookie } = require('../utils/cookieHelper');
const logger = require('../logger');
const Joi = require('joi');

// Validation schemas
const registerSchema = Joi.object({
  username: Joi.string().trim().min(3).max(30).required(),
  email: Joi.string().trim().lowercase().email().required(),
  password: Joi.string().min(6).required()
});

const loginSchema = Joi.object({
  email: Joi.string().trim().lowercase().email().required(),
  password: Joi.string().required()
});

const MISSING_FIELDS_MESSAGE = 'All fields are required';

// Turns a Joi error into a user facing message.
function validationMessage(error) {
  if (error.details.some((detail) => detail.type === 'any.required')) {
    return MISSING_FIELDS_MESSAGE;
  }

  const detail = error.details[0];
  const field = detail.path?.[0] || 'Value';

  switch (detail.type) {
    case 'string.email':
      return 'Please enter a valid email address';
    case 'string.min':
      return `${field.charAt(0).toUpperCase() + field.slice(1)} must be at least ${detail.context?.limit} characters long`;
    case 'string.max':
      return `${field.charAt(0).toUpperCase() + field.slice(1)} must be at most ${detail.context?.limit} characters long`;
    default:
      return detail.message;
  }
}

// Helper to generate JWT
function generateToken(user) {
  return jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: '1h' });
}

function publicUser(user) {
  return { id: user._id, username: user.username, email: user.email };
}

// Register User
const registerUserController = asyncHandler(async (req, res) => {
  const { error, value } = registerSchema.validate(req.body);
  if (error) {
    logger.warn(`Registration validation failed: ${error.message}`);
    return res.status(400).json({ message: validationMessage(error) });
  }
  const { username, email, password } = value;

  const existingUser = await userModel.findOne({ $or: [{ username }, { email }] });
  if (existingUser) {
    return res.status(400).json({ message: 'Account with same username or email already exists' });
  }

  const hash = await bcrypt.hash(password, 10);

  let user;
  try {
    user = await userModel.create({ username, email, password: hash });
  } catch (createError) {
    // Handles the race where two requests pass the check above at the same time.
    if (createError.code === 11000) {
      return res.status(400).json({ message: 'Account with same username or email already exists' });
    }
    throw createError;
  }

  setAuthCookie(res, generateToken(user));
  logger.info(`New user registered: ${email}`);

  res.status(201).json({
    message: 'User registered successfully',
    user: publicUser(user)
  });
});

// Login User
const loginController = asyncHandler(async (req, res) => {
  const { error, value } = loginSchema.validate(req.body);
  if (error) {
    logger.warn(`Login validation failed: ${error.message}`);
    return res.status(400).json({ message: validationMessage(error) });
  }
  const { email, password } = value;

  const user = await userModel.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: 'User not found' });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(400).json({ message: 'Invalid password' });
  }

  setAuthCookie(res, generateToken(user));
  logger.info(`User logged in: ${email}`);

  res.status(200).json({
    message: 'User logged in successfully',
    user: publicUser(user)
  });
});

// Logout User
const logoutController = asyncHandler(async (req, res) => {
  const token = req.cookies?.token;
  if (!token) {
    return res.status(400).json({ message: 'No token found' });
  }

  const isBlacklisted = await tokenBlacklistModel.exists({ token });
  if (isBlacklisted) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  // Keep the blacklist entry only until the token itself expires.
  const decoded = jwt.decode(token);
  const expiresAt = decoded?.exp
    ? new Date(decoded.exp * 1000)
    : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  await tokenBlacklistModel.create({ token, expiresAt });
  // Clear cookie using helper (maxAge 0 to delete)
  setAuthCookie(res, '', { maxAge: 0 });

  res.status(200).json({ message: 'User logged out successfully' });
});

// Get current user info
const getMeController = asyncHandler(async (req, res) => {
  const user = await userModel.findById(req.user.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.status(200).json({
    message: 'User found successfully',
    user: publicUser(user)
  });
});

module.exports = {
  registerUserController,
  loginController,
  logoutController,
  getMeController
};

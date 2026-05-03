import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';
import { Op } from 'sequelize';

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ where: { email } });

  if (user && (await user.matchPassword(password))) {
    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      regNumber: user.regNumber,
      department: user.department,
      role: user.role,
      theme: user.theme,
      token: generateToken(user.id),
    });
  } else {
    res.status(401);
    throw new Error('Invalid email or password');
  }
});

// @desc    Register a new user
// @route   POST /api/auth/signup
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, regNumber, department, role } = req.body;

  const userExists = await User.findOne({
    where: {
      [Op.or]: [{ email }, { regNumber }],
    },
  });

  if (userExists) {
    res.status(400);
    throw new Error('User already exists with that email or register number');
  }

  const user = await User.create({
    name,
    email,
    password,
    regNumber,
    department,
    role: role || 'Student',
  });

  if (user) {
    res.status(201).json({
      id: user.id,
      name: user.name,
      email: user.email,
      regNumber: user.regNumber,
      department: user.department,
      role: user.role,
      theme: user.theme,
      token: generateToken(user.id),
    });
  } else {
    res.status(400);
    throw new Error('Invalid user data');
  }
});

export { authUser, registerUser };

import asyncHandler from 'express-async-handler';
import User from '../models/User.js';

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.user.id);

  if (user) {
    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      regNumber: user.regNumber,
      department: user.department,
      role: user.role,
      theme: user.theme,
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.user.id);

  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.regNumber = req.body.regNumber || user.regNumber;
    user.department = req.body.department || user.department;
    
    if (req.body.password) {
      user.password = req.body.password;
    }

    const updatedUser = await user.save();

    res.json({
      id: updatedUser.id,
      name: updatedUser.name,
      email: updatedUser.email,
      regNumber: updatedUser.regNumber,
      department: updatedUser.department,
      role: updatedUser.role,
      theme: updatedUser.theme,
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

// @desc    Update user theme preference
// @route   PUT /api/users/theme
// @access  Private
const updateUserTheme = asyncHandler(async (req, res) => {
  const { theme } = req.body;
  if (!['light', 'dark'].includes(theme)) {
    res.status(400);
    throw new Error('Invalid theme option');
  }

  const user = await User.findByPk(req.user.id);

  if (user) {
    user.theme = theme;
    const updatedUser = await user.save();
    res.json({ message: 'Theme updated successfully', theme: updatedUser.theme });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

export { getUserProfile, updateUserProfile, updateUserTheme };

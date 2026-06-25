import User from '../models/User.js';

export class UserController {
  static async getProfile(req, res) {
    try {
      const user = await User.findById(req.user.userId);

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      return res.status(200).json({
        success: true,
        user,
      });
    } catch (error) {
      console.error('Get profile error:', error);
      return res.status(500).json({ message: 'Failed to get profile', error: error.message });
    }
  }

  static async updateProfile(req, res) {
    try {
      const { email, username } = req.body;

      if (!email || !username) {
        return res.status(400).json({ message: 'Email and username are required' });
      }

      // Check if email is already in use
      const existingEmail = await User.findByEmail(email);
      if (existingEmail && existingEmail.id !== req.user.userId) {
        return res.status(409).json({ message: 'Email already exists' });
      }

      // Check if username is already in use
      const existingUsername = await User.findByUsername(username);
      if (existingUsername && existingUsername.id !== req.user.userId) {
        return res.status(409).json({ message: 'Username already exists' });
      }

      await User.update(req.user.userId, { email, username, role: 'user' });

      const user = await User.findById(req.user.userId);

      return res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        user,
      });
    } catch (error) {
      console.error('Update profile error:', error);
      return res.status(500).json({ message: 'Failed to update profile', error: error.message });
    }
  }
}

export default UserController;

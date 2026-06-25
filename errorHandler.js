import User from '../models/User.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import { generateToken } from '../utils/jwt.js';
import validator from 'validator';

export class AuthController {
  static async register(req, res) {
    try {
      const { email, username, password, confirmPassword } = req.body;

      // Validation
      if (!email || !username || !password || !confirmPassword) {
        return res.status(400).json({ message: 'All fields are required' });
      }

      if (!validator.isEmail(email)) {
        return res.status(400).json({ message: 'Invalid email format' });
      }

      if (password !== confirmPassword) {
        return res.status(400).json({ message: 'Passwords do not match' });
      }

      if (password.length < 6) {
        return res.status(400).json({ message: 'Password must be at least 6 characters' });
      }

      // Check if user already exists
      const existingEmail = await User.findByEmail(email);
      if (existingEmail) {
        return res.status(409).json({ message: 'Email already exists' });
      }

      const existingUsername = await User.findByUsername(username);
      if (existingUsername) {
        return res.status(409).json({ message: 'Username already exists' });
      }

      // Hash password
      const hashedPassword = await hashPassword(password);

      // Create user
      const result = await User.create({
        email,
        username,
        password: hashedPassword,
        role: 'user',
      });

      const token = generateToken(result.insertId, 'user');

      return res.status(201).json({
        success: true,
        message: 'User registered successfully',
        token,
        user: {
          id: result.insertId,
          email,
          username,
          role: 'user',
        },
      });
    } catch (error) {
      console.error('Register error:', error);
      return res.status(500).json({ message: 'Registration failed', error: error.message });
    }
  }

  static async login(req, res) {
    try {
      const { email, password } = req.body;

      // Validation
      if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
      }

      // Find user
      const user = await User.findByEmail(email);
      if (!user) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      // Check password
      const isPasswordValid = await comparePassword(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      // Generate token
      const token = generateToken(user.id, user.role);

      return res.status(200).json({
        success: true,
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          role: user.role,
        },
      });
    } catch (error) {
      console.error('Login error:', error);
      return res.status(500).json({ message: 'Login failed', error: error.message });
    }
  }

  static async verifyToken(req, res) {
    try {
      if (!req.user) {
        return res.status(401).json({ message: 'Not authenticated' });
      }

      const user = await User.findById(req.user.userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      return res.status(200).json({
        success: true,
        user,
      });
    } catch (error) {
      console.error('Verify token error:', error);
      return res.status(500).json({ message: 'Verification failed', error: error.message });
    }
  }
}

export default AuthController;

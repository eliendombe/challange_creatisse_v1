import User from '../models/User.js';
import Link from '../models/Link.js';
import AuditLog from '../models/AuditLog.js';

export class AdminController {
  static async getAllUsers(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const offset = (page - 1) * limit;

      const users = await User.findAll(limit, offset);
      const total = await User.count();

      return res.status(200).json({
        success: true,
        users,
        pagination: {
          total,
          page,
          limit,
          pages: Math.ceil(total / limit),
        },
      });
    } catch (error) {
      console.error('Get all users error:', error);
      return res.status(500).json({ message: 'Failed to get users', error: error.message });
    }
  }

  static async getUserById(req, res) {
    try {
      const { id } = req.params;

      const user = await User.findById(id);

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      return res.status(200).json({
        success: true,
        user,
      });
    } catch (error) {
      console.error('Get user by id error:', error);
      return res.status(500).json({ message: 'Failed to get user', error: error.message });
    }
  }

  static async updateUser(req, res) {
    try {
      const { id } = req.params;
      const { email, username, role } = req.body;

      const user = await User.findById(id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      await User.update(id, { email, username, role });

      const updatedUser = await User.findById(id);

      return res.status(200).json({
        success: true,
        message: 'User updated successfully',
        user: updatedUser,
      });
    } catch (error) {
      console.error('Update user error:', error);
      return res.status(500).json({ message: 'Failed to update user', error: error.message });
    }
  }

  static async deleteUser(req, res) {
    try {
      const { id } = req.params;

      const user = await User.findById(id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      await User.delete(id);

      return res.status(200).json({
        success: true,
        message: 'User deleted successfully',
      });
    } catch (error) {
      console.error('Delete user error:', error);
      return res.status(500).json({ message: 'Failed to delete user', error: error.message });
    }
  }

  static async getStats(req, res) {
    try {
      const totalUsers = await User.count();
      const totalLinks = await Link.count();
      const totalClicks = await Link.getTotalClicks();
      const [recentRegistrations, recentAuditLogs, topUsers] = await Promise.all([
        User.getRecentRegistrations(5),
        AuditLog.getRecent(10),
        User.getTopUsersByClicks(10),
      ]);

      const recentActivity = [
        ...recentRegistrations.map((user) => ({
          type: 'user_registered',
          userId: user.id,
          username: user.username,
          email: user.email,
          timestamp: user.createdAt,
          message: "s'est inscrit",
        })),
        ...recentAuditLogs.map((entry) => ({
          type: entry.action,
          userId: entry.userId,
          username: entry.username,
          email: entry.email,
          timestamp: entry.createdAt,
          message:
            entry.action === 'link_created'
              ? 'a cree un lien'
              : entry.action === 'link_updated'
                ? 'a modifie un lien'
                : entry.action === 'link_deleted'
                  ? 'a supprime un lien'
                  : 'a effectue une action',
          metadata: entry.metadata,
        })),
      ]
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
        .slice(0, 5);

      return res.status(200).json({
        success: true,
        data: {
          totalUsers,
          totalLinks,
          totalClicks,
          recentActivity,
          topUsers: topUsers.map((user) => ({
            id: user.id,
            username: user.username,
            email: user.email,
            linksCount: Number(user.linksCount || 0),
            totalClicks: Number(user.totalClicks || 0),
          })),
          timestamp: new Date(),
        },
      });
    } catch (error) {
      console.error('Get stats error:', error);
      return res.status(500).json({ message: 'Failed to get stats', error: error.message });
    }
  }
}

export default AdminController;

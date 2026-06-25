import Link from '../models/Link.js';
import AuditLog from '../models/AuditLog.js';

export class LinkController {
  static async createLink(req, res) {
    try {
      const { shortCode, longUrl, title } = req.body;
      const userId = req.user.userId;

      if (!shortCode || !longUrl) {
        return res.status(400).json({ message: 'Short code and long URL are required' });
      }

      // Check if short code already exists
      const existingLink = await Link.findByShortCode(shortCode);
      if (existingLink) {
        return res.status(409).json({ message: 'Short code already exists' });
      }

      const result = await Link.create({
        userId,
        shortCode,
        longUrl,
        title: title || longUrl,
        clicks: 0,
      });

      await AuditLog.create({
        userId,
        action: 'link_created',
        entityType: 'link',
        entityId: result.insertId,
        metadata: {
          shortCode,
          longUrl,
          title: title || longUrl,
        },
      });

      return res.status(201).json({
        success: true,
        message: 'Link created successfully',
        link: {
          id: result.insertId,
          shortCode,
          longUrl,
          title: title || longUrl,
        },
      });
    } catch (error) {
      console.error('Create link error:', error);
      return res.status(500).json({ message: 'Failed to create link', error: error.message });
    }
  }

  static async getUserLinks(req, res) {
    try {
      const userId = req.user.userId;
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const offset = (page - 1) * limit;

      const links = await Link.findByUserId(userId, limit, offset);

      return res.status(200).json({
        success: true,
        links,
        pagination: {
          page,
          limit,
        },
      });
    } catch (error) {
      console.error('Get user links error:', error);
      return res.status(500).json({ message: 'Failed to get links', error: error.message });
    }
  }

  static async getLinkById(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.userId;

      const link = await Link.findById(id);

      if (!link) {
        return res.status(404).json({ message: 'Link not found' });
      }

      // Check if user owns the link
      if (link.userId !== userId && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
      }

      return res.status(200).json({
        success: true,
        link,
      });
    } catch (error) {
      console.error('Get link error:', error);
      return res.status(500).json({ message: 'Failed to get link', error: error.message });
    }
  }

  static async updateLink(req, res) {
    try {
      const { id } = req.params;
      const { title } = req.body;
      const userId = req.user.userId;

      const link = await Link.findById(id);

      if (!link) {
        return res.status(404).json({ message: 'Link not found' });
      }

      // Check if user owns the link
      if (link.userId !== userId && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
      }

      await Link.update(id, { title: title || link.title, clicks: link.clicks });

      const updatedLink = await Link.findById(id);

      await AuditLog.create({
        userId,
        action: 'link_updated',
        entityType: 'link',
        entityId: updatedLink.id,
        metadata: {
          shortCode: updatedLink.shortCode,
          oldTitle: link.title,
          newTitle: updatedLink.title,
          longUrl: updatedLink.longUrl,
        },
      });

      return res.status(200).json({
        success: true,
        message: 'Link updated successfully',
        link: updatedLink,
      });
    } catch (error) {
      console.error('Update link error:', error);
      return res.status(500).json({ message: 'Failed to update link', error: error.message });
    }
  }

  static async deleteLink(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.userId;

      const link = await Link.findById(id);

      if (!link) {
        return res.status(404).json({ message: 'Link not found' });
      }

      // Check if user owns the link
      if (link.userId !== userId && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
      }

      await AuditLog.create({
        userId,
        action: 'link_deleted',
        entityType: 'link',
        entityId: link.id,
        metadata: {
          shortCode: link.shortCode,
          title: link.title,
          longUrl: link.longUrl,
          ownerUserId: link.userId,
          performedByRole: req.user.role,
        },
      });

      await Link.delete(id);

      return res.status(200).json({
        success: true,
        message: 'Link deleted successfully',
      });
    } catch (error) {
      console.error('Delete link error:', error);
      return res.status(500).json({ message: 'Failed to delete link', error: error.message });
    }
  }

  static async redirectLink(req, res) {
    try {
      const { shortCode } = req.params;

      const link = await Link.findByShortCode(shortCode);

      if (!link) {
        return res.status(404).json({ message: 'Link not found' });
      }

      // Increment clicks
      await Link.incrementClicks(link.id);

      return res.status(200).json({
        success: true,
        longUrl: link.longUrl,
      });
    } catch (error) {
      console.error('Redirect link error:', error);
      return res.status(500).json({ message: 'Failed to redirect', error: error.message });
    }
  }
}

export default LinkController;

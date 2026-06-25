import pool from '../config/database.js';

export class Link {
  static async create(linkData) {
    const { userId, shortCode, longUrl, title, clicks } = linkData;
    const query = 'INSERT INTO links (userId, shortCode, longUrl, title, clicks) VALUES (?, ?, ?, ?, ?)';
    const [result] = await pool.query(query, [userId, shortCode, longUrl, title, clicks || 0]);
    return result;
  }

  static async findById(id) {
    const query = 'SELECT * FROM links WHERE id = ?';
    const [rows] = await pool.query(query, [id]);
    return rows[0];
  }

  static async findByShortCode(shortCode) {
    const query = 'SELECT * FROM links WHERE shortCode = ?';
    const [rows] = await pool.query(query, [shortCode]);
    return rows[0];
  }

  static async findByUserId(userId, limit = 10, offset = 0) {
    const query = 'SELECT * FROM links WHERE userId = ? LIMIT ? OFFSET ?';
    const [rows] = await pool.query(query, [userId, limit, offset]);
    return rows;
  }

  static async update(id, updateData) {
    const { title, clicks } = updateData;
    const query = 'UPDATE links SET title = ?, clicks = ?, updatedAt = NOW() WHERE id = ?';
    const [result] = await pool.query(query, [title, clicks, id]);
    return result;
  }

  static async incrementClicks(id) {
    const query = 'UPDATE links SET clicks = clicks + 1, updatedAt = NOW() WHERE id = ?';
    const [result] = await pool.query(query, [id]);
    return result;
  }

  static async delete(id) {
    const query = 'DELETE FROM links WHERE id = ?';
    const [result] = await pool.query(query, [id]);
    return result;
  }

  static async count() {
    const query = 'SELECT COUNT(*) as count FROM links';
    const [rows] = await pool.query(query);
    return rows[0]?.count || 0;
  }

  static async getTotalClicks() {
    const query = 'SELECT SUM(clicks) as totalClicks FROM links';
    const [rows] = await pool.query(query);
    return rows[0]?.totalClicks || 0;
  }

  static async getRecentLinks(limit = 5) {
    const query = `
      SELECT
        links.id,
        links.shortCode,
        links.title,
        links.longUrl,
        links.createdAt,
        users.id AS userId,
        users.username,
        users.email
      FROM links
      INNER JOIN users ON users.id = links.userId
      ORDER BY links.createdAt DESC
      LIMIT ?
    `;
    const [rows] = await pool.query(query, [limit]);
    return rows;
  }
}

export default Link;

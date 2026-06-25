import pool from '../config/database.js';

export class User {
  static async create(userData) {
    const { email, username, password, role } = userData;
    const query = 'INSERT INTO users (email, username, password, role) VALUES (?, ?, ?, ?)';
    const [result] = await pool.query(query, [email, username, password, role || 'user']);
    return result;
  }

  static async findById(id) {
    const query = `
      SELECT
        users.id,
        users.email,
        users.username,
        users.role,
        users.createdAt,
        users.updatedAt,
        COUNT(links.id) AS linksCount,
        COALESCE(SUM(links.clicks), 0) AS totalClicks
      FROM users
      LEFT JOIN links ON links.userId = users.id
      WHERE users.id = ?
      GROUP BY users.id, users.email, users.username, users.role, users.createdAt, users.updatedAt
    `;
    const [rows] = await pool.query(query, [id]);
    return rows[0];
  }

  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = ?';
    const [rows] = await pool.query(query, [email]);
    return rows[0];
  }

  static async findByUsername(username) {
    const query = 'SELECT * FROM users WHERE username = ?';
    const [rows] = await pool.query(query, [username]);
    return rows[0];
  }

  static async findAll(limit = 10, offset = 0) {
    const query = `
      SELECT
        users.id,
        users.email,
        users.username,
        users.role,
        users.createdAt,
        COUNT(links.id) AS linksCount,
        COALESCE(SUM(links.clicks), 0) AS totalClicks
      FROM users
      LEFT JOIN links ON links.userId = users.id
      GROUP BY users.id, users.email, users.username, users.role, users.createdAt
      ORDER BY users.createdAt DESC
      LIMIT ? OFFSET ?
    `;
    const [rows] = await pool.query(query, [limit, offset]);
    return rows;
  }

  static async update(id, updateData) {
    const { email, username, role } = updateData;
    const query = 'UPDATE users SET email = ?, username = ?, role = ?, updatedAt = NOW() WHERE id = ?';
    const [result] = await pool.query(query, [email, username, role, id]);
    return result;
  }

  static async delete(id) {
    const query = 'DELETE FROM users WHERE id = ?';
    const [result] = await pool.query(query, [id]);
    return result;
  }

  static async count() {
    const query = 'SELECT COUNT(*) as count FROM users';
    const [rows] = await pool.query(query);
    return rows[0].count;
  }

  static async getRecentRegistrations(limit = 5) {
    const query = `
      SELECT
        id,
        username,
        email,
        createdAt
      FROM users
      ORDER BY createdAt DESC
      LIMIT ?
    `;
    const [rows] = await pool.query(query, [limit]);
    return rows;
  }

  static async getTopUsersByClicks(limit = 10) {
    const query = `
      SELECT
        users.id,
        users.username,
        users.email,
        COUNT(links.id) AS linksCount,
        COALESCE(SUM(links.clicks), 0) AS totalClicks
      FROM users
      LEFT JOIN links ON links.userId = users.id
      GROUP BY users.id, users.username, users.email
      ORDER BY totalClicks DESC, linksCount DESC, users.createdAt DESC
      LIMIT ?
    `;
    const [rows] = await pool.query(query, [limit]);
    return rows;
  }
}

export default User;

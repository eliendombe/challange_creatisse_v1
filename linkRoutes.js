import pool from '../config/database.js';

export class AuditLog {
  static async create({ userId, action, entityType, entityId, metadata = null }) {
    const query = `
      INSERT INTO audit_logs (userId, action, entityType, entityId, metadata)
      VALUES (?, ?, ?, ?, ?)
    `;
    const payload = metadata ? JSON.stringify(metadata) : null;
    const [result] = await pool.query(query, [userId, action, entityType, entityId, payload]);
    return result;
  }

  static async getRecent(limit = 10) {
    const query = `
      SELECT
        audit_logs.id,
        audit_logs.userId,
        audit_logs.action,
        audit_logs.entityType,
        audit_logs.entityId,
        audit_logs.metadata,
        audit_logs.createdAt,
        users.username,
        users.email
      FROM audit_logs
      INNER JOIN users ON users.id = audit_logs.userId
      ORDER BY audit_logs.createdAt DESC
      LIMIT ?
    `;
    const [rows] = await pool.query(query, [limit]);

    return rows.map((row) => ({
      ...row,
      metadata: row.metadata ? JSON.parse(row.metadata) : null,
    }));
  }
}

export default AuditLog;

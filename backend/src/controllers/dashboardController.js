const db = require("../config/database");
const { successResponse, errorResponse } = require("../utils/helpers");

/**
 * Get dashboard statistics
 */
const getStatistics = async (req, res) => {
  try {
    // Count data from each table
    const [dances] = await db.query("SELECT COUNT(*) as total FROM traditional_dances");
    const [batiks] = await db.query("SELECT COUNT(*) as total FROM batik_patterns");
    const [wayangChars] = await db.query("SELECT COUNT(*) as total FROM wayang_characters");
    const [culinary] = await db.query("SELECT COUNT(*) as total FROM culinary");
    const [ceremonies] = await db.query("SELECT COUNT(*) as total FROM ceremonies");
    const [users] = await db.query('SELECT COUNT(*) as total FROM users WHERE status = "active"');
    const [totalRequests] = await db.query("SELECT COUNT(*) as total FROM api_logs WHERE DATE(created_at) = CURDATE()");
    const [newUsers] = await db.query("SELECT COUNT(*) as total FROM users WHERE DATE(created_at) = CURDATE()");

    res.json(
      successResponse({
        total_dances: dances[0].total,
        total_batiks: batiks[0].total,
        total_wayang: wayangChars[0].total,
        total_culinary: culinary[0].total,
        total_ceremonies: ceremonies[0].total,
        total_cultural_data: dances[0].total + batiks[0].total + wayangChars[0].total + culinary[0].total + ceremonies[0].total,
        active_users: users[0].total,
        api_calls_today: totalRequests[0].total,
        new_users_today: newUsers[0].total,
      })
    );
  } catch (error) {
    console.error("Get Statistics Error:", error);
    res.status(500).json(errorResponse("Terjadi kesalahan pada server"));
  }
};

/**
 * Get recent API activity
 */
const getRecentActivity = async (req, res) => {
  try {
    const { limit = 20 } = req.query;

    const [logs] = await db.query(
      `SELECT l.*, u.name, u.email 
             FROM api_logs l
             LEFT JOIN users u ON l.user_id = u.id
             ORDER BY l.created_at DESC
             LIMIT ?`,
      [parseInt(limit)]
    );

    res.json(successResponse(logs));
  } catch (error) {
    console.error("Get Recent Activity Error:", error);
    res.status(500).json(errorResponse("Terjadi kesalahan pada server"));
  }
};

/**
 * Get all users (Admin)
 */
const getAllUsers = async (req, res) => {
  try {
    const [users] = await db.query(
      `SELECT id, name, email, organization, api_key, status, rate_limit, 
                    request_count, last_request_at, expires_at, created_at
             FROM users
             ORDER BY created_at DESC`
    );

    res.json(successResponse(users));
  } catch (error) {
    console.error("Get All Users Error:", error);
    res.status(500).json(errorResponse("Terjadi kesalahan pada server"));
  }
};

/**
 * Update user status (Admin)
 */
const updateUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["active", "inactive", "suspended"].includes(status)) {
      return res.status(400).json(errorResponse("Status tidak valid"));
    }

    await db.query("UPDATE users SET status = ? WHERE id = ?", [status, id]);

    res.json(successResponse(null, "Status user berhasil diupdate"));
  } catch (error) {
    console.error("Update User Status Error:", error);
    res.status(500).json(errorResponse("Terjadi kesalahan pada server"));
  }
};

/**
 * Delete user (Admin)
 */
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const [existing] = await db.query("SELECT * FROM users WHERE id = ?", [id]);
    if (existing.length === 0) {
      return res.status(404).json(errorResponse("User tidak ditemukan"));
    }

    await db.query("DELETE FROM users WHERE id = ?", [id]);

    res.json(successResponse(null, "User berhasil dihapus"));
  } catch (error) {
    console.error("Delete User Error:", error);
    res.status(500).json(errorResponse("Terjadi kesalahan pada server"));
  }
};

module.exports = {
  getStatistics,
  getRecentActivity,
  getAllUsers,
  updateUserStatus,
  deleteUser,
};

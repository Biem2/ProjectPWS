const db = require("../config/database");
const { successResponse, errorResponse, paginate, paginationResponse } = require("../utils/helpers");

const tableName = "batik_patterns";

const getAll = async (req, res) => {
  try {
    const { page = 1, limit = 10, origin, pattern_type, province, search } = req.query;
    const { limit: queryLimit, offset } = paginate(page, limit);

    let query = `SELECT * FROM ${tableName} WHERE 1=1`;
    let countQuery = `SELECT COUNT(*) as total FROM ${tableName} WHERE 1=1`;
    const params = [];

    if (origin) {
      query += " AND origin LIKE ?";
      countQuery += " AND origin LIKE ?";
      params.push(`%${origin}%`);
    }
    if (pattern_type) {
      query += " AND pattern_type = ?";
      countQuery += " AND pattern_type = ?";
      params.push(pattern_type);
    }
    if (province) {
      query += " AND province LIKE ?";
      countQuery += " AND province LIKE ?";
      params.push(`%${province}%`);
    }
    if (search) {
      query += " AND (name LIKE ? OR description LIKE ?)";
      countQuery += " AND (name LIKE ? OR description LIKE ?)";
      params.push(`%${search}%`, `%${search}%`);
    }

    query += " ORDER BY created_at DESC LIMIT ? OFFSET ?";

    const [data] = await db.query(query, [...params, queryLimit, offset]);
    const [countResult] = await db.query(countQuery, params);

    res.json(successResponse(paginationResponse(data, countResult[0].total, page, queryLimit)));
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json(errorResponse("Terjadi kesalahan pada server"));
  }
};

const getById = async (req, res) => {
  try {
    const [data] = await db.query(`SELECT * FROM ${tableName} WHERE id = ?`, [req.params.id]);
    if (data.length === 0) return res.status(404).json(errorResponse("Data tidak ditemukan"));
    res.json(successResponse(data[0]));
  } catch (error) {
    res.status(500).json(errorResponse("Terjadi kesalahan pada server"));
  }
};

const create = async (req, res) => {
  try {
    const { code, name, origin, province, description, meaning, pattern_type, philosophy, image_url } = req.body;

    if (!code || !name || !origin || !pattern_type) {
      return res.status(400).json(errorResponse("Field wajib harus diisi"));
    }

    const [existing] = await db.query(`SELECT * FROM ${tableName} WHERE code = ?`, [code]);
    if (existing.length > 0) return res.status(400).json(errorResponse("Code sudah digunakan"));

    const [result] = await db.query(`INSERT INTO ${tableName} (code, name, origin, province, description, meaning, pattern_type, philosophy, image_url, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
      code,
      name,
      origin,
      province,
      description,
      meaning,
      pattern_type,
      philosophy,
      image_url,
      req.admin.id,
    ]);

    const [created] = await db.query(`SELECT * FROM ${tableName} WHERE id = ?`, [result.insertId]);
    res.status(201).json(successResponse(created[0], "Data berhasil ditambahkan"));
  } catch (error) {
    res.status(500).json(errorResponse("Terjadi kesalahan pada server"));
  }
};

const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { code, name, origin, province, description, meaning, pattern_type, philosophy, image_url } = req.body;

    const [existing] = await db.query(`SELECT * FROM ${tableName} WHERE id = ?`, [id]);
    if (existing.length === 0) return res.status(404).json(errorResponse("Data tidak ditemukan"));

    if (code && code !== existing[0].code) {
      const [codeCheck] = await db.query(`SELECT * FROM ${tableName} WHERE code = ? AND id != ?`, [code, id]);
      if (codeCheck.length > 0) return res.status(400).json(errorResponse("Code sudah digunakan"));
    }

    await db.query(`UPDATE ${tableName} SET code = ?, name = ?, origin = ?, province = ?, description = ?, meaning = ?, pattern_type = ?, philosophy = ?, image_url = ? WHERE id = ?`, [
      code || existing[0].code,
      name || existing[0].name,
      origin || existing[0].origin,
      province || existing[0].province,
      description || existing[0].description,
      meaning || existing[0].meaning,
      pattern_type || existing[0].pattern_type,
      philosophy || existing[0].philosophy,
      image_url || existing[0].image_url,
      id,
    ]);

    const [updated] = await db.query(`SELECT * FROM ${tableName} WHERE id = ?`, [id]);
    res.json(successResponse(updated[0], "Data berhasil diupdate"));
  } catch (error) {
    res.status(500).json(errorResponse("Terjadi kesalahan pada server"));
  }
};

const remove = async (req, res) => {
  try {
    const [existing] = await db.query(`SELECT * FROM ${tableName} WHERE id = ?`, [req.params.id]);
    if (existing.length === 0) return res.status(404).json(errorResponse("Data tidak ditemukan"));

    await db.query(`DELETE FROM ${tableName} WHERE id = ?`, [req.params.id]);
    res.json(successResponse(null, "Data berhasil dihapus"));
  } catch (error) {
    res.status(500).json(errorResponse("Terjadi kesalahan pada server"));
  }
};

module.exports = { getAll, getById, create, update, remove };

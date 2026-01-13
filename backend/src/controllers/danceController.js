const db = require('../config/database');
const { successResponse, errorResponse, paginate, paginationResponse } = require('../utils/helpers');

/**
 * Get all traditional dances (Public - with API key)
 */
const getAll = async (req, res) => {
    try {
        const { page = 1, limit = 10, origin, type, province, search } = req.query;
        const { limit: queryLimit, offset } = paginate(page, limit);

        let query = 'SELECT * FROM traditional_dances WHERE 1=1';
        let countQuery = 'SELECT COUNT(*) as total FROM traditional_dances WHERE 1=1';
        const params = [];

        // Filters
        if (origin) {
            query += ' AND origin LIKE ?';
            countQuery += ' AND origin LIKE ?';
            params.push(`%${origin}%`);
        }

        if (type) {
            query += ' AND type = ?';
            countQuery += ' AND type = ?';
            params.push(type);
        }

        if (province) {
            query += ' AND province LIKE ?';
            countQuery += ' AND province LIKE ?';
            params.push(`%${province}%`);
        }

        if (search) {
            query += ' AND (name LIKE ? OR description LIKE ?)';
            countQuery += ' AND (name LIKE ? OR description LIKE ?)';
            params.push(`%${search}%`, `%${search}%`);
        }

        query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';

        const [dances] = await db.query(query, [...params, queryLimit, offset]);
        const [countResult] = await db.query(countQuery, params);
        const total = countResult[0].total;

        res.json(successResponse(
            paginationResponse(dances, total, page, queryLimit)
        ));

    } catch (error) {
        console.error('Get All Dances Error:', error);
        res.status(500).json(errorResponse('Terjadi kesalahan pada server'));
    }
};

/**
 * Get single traditional dance by ID (Public - with API key)
 */
const getById = async (req, res) => {
    try {
        const { id } = req.params;

        const [dances] = await db.query(
            'SELECT * FROM traditional_dances WHERE id = ?',
            [id]
        );

        if (dances.length === 0) {
            return res.status(404).json(errorResponse('Tarian tidak ditemukan'));
        }

        res.json(successResponse(dances[0]));

    } catch (error) {
        console.error('Get Dance By ID Error:', error);
        res.status(500).json(errorResponse('Terjadi kesalahan pada server'));
    }
};

/**
 * Create new traditional dance (Admin only)
 */
const create = async (req, res) => {
    try {
        const {
            code, name, origin, province, description,
            type, history, image_url, video_url
        } = req.body;

        // Validation
        if (!code || !name || !origin || !type) {
            return res.status(400).json(
                errorResponse('Code, nama, origin, dan type harus diisi')
            );
        }

        // Check if code already exists
        const [existing] = await db.query(
            'SELECT * FROM traditional_dances WHERE code = ?',
            [code]
        );

        if (existing.length > 0) {
            return res.status(400).json(
                errorResponse('Code sudah digunakan. Gunakan code lain.')
            );
        }

        // Insert new dance
        const [result] = await db.query(
            `INSERT INTO traditional_dances 
             (code, name, origin, province, description, type, history, image_url, video_url, created_by) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [code, name, origin, province, description, type, history, image_url, video_url, req.admin.id]
        );

        // Get created dance
        const [created] = await db.query(
            'SELECT * FROM traditional_dances WHERE id = ?',
            [result.insertId]
        );

        res.status(201).json(
            successResponse(created[0], 'Tarian berhasil ditambahkan')
        );

    } catch (error) {
        console.error('Create Dance Error:', error);
        res.status(500).json(errorResponse('Terjadi kesalahan pada server'));
    }
};

/**
 * Update traditional dance (Admin only)
 */
const update = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            code, name, origin, province, description,
            type, history, image_url, video_url
        } = req.body;

        // Check if dance exists
        const [existing] = await db.query(
            'SELECT * FROM traditional_dances WHERE id = ?',
            [id]
        );

        if (existing.length === 0) {
            return res.status(404).json(errorResponse('Tarian tidak ditemukan'));
        }

        // Check if new code already used by other dance
        if (code && code !== existing[0].code) {
            const [codeCheck] = await db.query(
                'SELECT * FROM traditional_dances WHERE code = ? AND id != ?',
                [code, id]
            );

            if (codeCheck.length > 0) {
                return res.status(400).json(
                    errorResponse('Code sudah digunakan oleh tarian lain')
                );
            }
        }

        // Update dance
        await db.query(
            `UPDATE traditional_dances 
             SET code = ?, name = ?, origin = ?, province = ?, description = ?, 
                 type = ?, history = ?, image_url = ?, video_url = ? 
             WHERE id = ?`,
            [
                code || existing[0].code,
                name || existing[0].name,
                origin || existing[0].origin,
                province || existing[0].province,
                description || existing[0].description,
                type || existing[0].type,
                history || existing[0].history,
                image_url || existing[0].image_url,
                video_url || existing[0].video_url,
                id
            ]
        );

        // Get updated dance
        const [updated] = await db.query(
            'SELECT * FROM traditional_dances WHERE id = ?',
            [id]
        );

        res.json(successResponse(updated[0], 'Tarian berhasil diupdate'));

    } catch (error) {
        console.error('Update Dance Error:', error);
        res.status(500).json(errorResponse('Terjadi kesalahan pada server'));
    }
};

/**
 * Delete traditional dance (Admin only)
 */
const remove = async (req, res) => {
    try {
        const { id } = req.params;

        // Check if dance exists
        const [existing] = await db.query(
            'SELECT * FROM traditional_dances WHERE id = ?',
            [id]
        );

        if (existing.length === 0) {
            return res.status(404).json(errorResponse('Tarian tidak ditemukan'));
        }

        // Delete dance
        await db.query('DELETE FROM traditional_dances WHERE id = ?', [id]);

        res.json(successResponse(null, 'Tarian berhasil dihapus'));

    } catch (error) {
        console.error('Delete Dance Error:', error);
        res.status(500).json(errorResponse('Terjadi kesalahan pada server'));
    }
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};
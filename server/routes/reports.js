import { Router } from "express";
import pool from "../../db/connection.js";

const router = Router();

// GET /api/reports
router.get("/", async (req, res) => {
  try {
    const { sector, search, page = 1, limit = 50 } = req.query;
    const p = parseInt(page);
    const l = Math.min(parseInt(limit) || 50, 100);
    const offset = (p - 1) * l;

    let where = [];
    let params = [];
    let idx = 1;

    if (sector) {
      where.push(`sector = $${idx++}`);
      params.push(sector);
    }
    if (search) {
      where.push(`(name ILIKE $${idx} OR company ILIKE $${idx} OR sector ILIKE $${idx})`);
      params.push(`%${search}%`);
      idx++;
    }

    const whereClause = where.length ? `WHERE ${where.join(" AND ")}` : "";

    const countResult = await pool.query(`SELECT COUNT(*) FROM reports ${whereClause}`, params);
    const total = parseInt(countResult.rows[0].count);

    const dataResult = await pool.query(
      `SELECT * FROM reports ${whereClause} ORDER BY sector, name LIMIT $${idx} OFFSET $${idx + 1}`,
      [...params, l, offset]
    );

    res.json({
      data: dataResult.rows,
      total,
      page: p,
      totalPages: Math.ceil(total / l),
    });
  } catch (err) {
    console.error("Reports query error:", err.message);
    res.status(500).json({ error: "Failed to fetch reports" });
  }
});

export default router;

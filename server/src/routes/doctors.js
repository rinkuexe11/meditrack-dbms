import { Router } from 'express';
import { pool, wrap } from '../db.js';

const router = Router();

// Get all doctors with their department names
router.get('/', wrap(async (req, res) => {
  const [rows] = await pool.query(
    `SELECT d.doctor_id, d.doctor_name, d.specialization, d.phone,
      d.consultation_fee, dep.dept_name
    FROM doctor d
    JOIN department dep ON dep.dept_id = d.dept_id
    ORDER BY d.doctor_id`
  );

  res.json(rows);
}));

export default router;
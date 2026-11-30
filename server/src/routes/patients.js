import { Router } from 'express';
import { pool, wrap } from '../db.js';

const router = Router();

// Get all patients
router.get('/', wrap(async (req, res) => {
  const [rows] = await pool.query(
    `SELECT patient_id, full_name, gender, date_of_birth,
      TIMESTAMPDIFF(YEAR, date_of_birth, CURDATE()) AS age,
      phone, city, blood_group
    FROM patient ORDER BY patient_id`
  );

  res.json(rows);
}));

// Add a new patient
router.post('/', wrap(async (req, res) => {
  const { full_name, gender, date_of_birth, phone, city, blood_group } = req.body;

  if (
    !full_name ||
    !['M', 'F', 'O'].includes(gender) ||
    !date_of_birth ||
    !/^[0-9]{10}$/.test(phone || '') ||
    !city
  ) {
    return res.status(400).json({
      error: 'full_name, gender (M/F/O), date_of_birth, 10-digit phone and city are required.'
    });
  }

  const [result] = await pool.query(
    `INSERT INTO patient
    (full_name, gender, date_of_birth, phone, city, blood_group)
    VALUES (?, ?, ?, ?, ?, ?)`,
    [full_name, gender, date_of_birth, phone, city, blood_group || null]
  );

  res.status(201).json({ patient_id: result.insertId });
}));

export default router;
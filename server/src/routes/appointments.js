import { Router } from 'express';
import { pool, wrap } from '../db.js';

const router = Router();
const STATUSES = ['Scheduled', 'Completed', 'Cancelled', 'No-Show'];

// Get all appointments (optional status filter)
router.get('/', wrap(async (req, res) => {
  const params = [];
  let where = '';

  if (req.query.status) {
    where = 'WHERE a.status = ?';
    params.push(req.query.status);
  }

  const [rows] = await pool.query(
    `SELECT a.appointment_id, a.patient_id, p.full_name AS patient,
      a.doctor_id, d.doctor_name AS doctor,
      dep.dept_name, a.appointment_date, a.appointment_time, a.status,
      a.reason, b.total_amount, b.payment_status
      FROM appointment a
      JOIN patient p ON p.patient_id = a.patient_id
      JOIN doctor d ON d.doctor_id = a.doctor_id
      JOIN department dep ON dep.dept_id = d.dept_id
      LEFT JOIN billing b ON b.appointment_id = a.appointment_id
      ${where}
      ORDER BY a.appointment_date DESC, a.appointment_time DESC`,
    params
  );

  res.json(rows);
}));

// Create a new appointment
router.post('/', wrap(async (req, res) => {
  const {
    patient_id,
    doctor_id,
    appointment_date,
    appointment_time,
    reason
  } = req.body;

  if (!patient_id || !doctor_id || !appointment_date || !appointment_time) {
    return res.status(400).json({
      error: 'patient_id, doctor_id, appointment_date and appointment_time are required.'
    });
  }

  const [result] = await pool.query(
    `INSERT INTO appointment
    (patient_id, doctor_id, appointment_date, appointment_time, reason)
    VALUES (?, ?, ?, ?, ?)`,
    [patient_id, doctor_id, appointment_date, appointment_time, reason || null]
  );

  res.status(201).json({ appointment_id: result.insertId });
}));

// Update appointment status
router.patch('/:id/status', wrap(async (req, res) => {
  const { status } = req.body;

  if (!STATUSES.includes(status)) {
    return res.status(400).json({
      error: `status must be one of: ${STATUSES.join(', ')}`
    });
  }

  // Database trigger creates the bill when status becomes Completed
  const [result] = await pool.query(
    'UPDATE appointment SET status = ? WHERE appointment_id = ?',
    [status, req.params.id]
  );

  if (result.affectedRows === 0) {
    return res.status(404).json({ error: 'Appointment not found.' });
  }

  res.json({ appointment_id: Number(req.params.id), status });
}));

export default router;
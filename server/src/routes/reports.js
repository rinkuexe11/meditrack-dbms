import { Router } from 'express';
import { pool, wrap } from '../db.js';

const router = Router();

const REPORTS = {
  'doctor-performance': 'SELECT * FROM v_doctor_performance ORDER BY revenue DESC',

  'pending-payments': `SELECT full_name, phone, doctor_name,
    appointment_date, total_amount FROM v_pending_payments ORDER BY appointment_date`,

  'revenue-by-department': `
    SELECT dep.dept_name, COUNT(DISTINCT a.appointment_id) AS billed_appointments,
    SUM(b.total_amount) AS revenue
    FROM billing b
    JOIN appointment a ON a.appointment_id = b.appointment_id
    JOIN doctor d ON d.doctor_id = a.doctor_id
    JOIN department dep ON dep.dept_id = d.dept_id
    GROUP BY dep.dept_id, dep.dept_name
    ORDER BY revenue DESC`,

  'monthly-trend': `
    SELECT DATE_FORMAT(appointment_date, '%Y-%m') AS month, COUNT(*) AS total,
    SUM(status = 'Completed') AS completed,
    SUM(status = 'Cancelled') AS cancelled,
    SUM(status = 'No-Show') AS no_show
    FROM appointment
    GROUP BY DATE_FORMAT(appointment_date, '%Y-%m')
    ORDER BY month`,

  'age-groups': `
    SELECT CASE
      WHEN age < 13 THEN 'Child (0-12)'
      WHEN age < 40 THEN 'Adult (13-39)'
      WHEN age < 60 THEN 'Middle (40-59)'
      ELSE 'Senior (60+)'
       END AS age_group,
      COUNT(*) AS appointments
    FROM (
      SELECT TIMESTAMPDIFF(YEAR, p.date_of_birth, CURDATE()) AS age
      FROM appointment a
      JOIN patient p ON p.patient_id = a.patient_id
    ) t
    GROUP BY age_group
    ORDER BY MIN(age)`,

  'cancellation-rate': `
    SELECT d.doctor_name, COUNT(*) AS total,
    SUM(a.status IN ('Cancelled','No-Show')) AS lost,
    ROUND(100 * SUM(a.status IN ('Cancelled','No-Show')) / COUNT(*), 1) AS lost_pct
    FROM doctor d
    JOIN appointment a ON a.doctor_id = d.doctor_id
    GROUP BY d.doctor_id, d.doctor_name
    ORDER BY lost_pct DESC`,

  'doctor-rank': `
    SELECT dept_name, doctor_name, revenue,
    RANK() OVER (PARTITION BY dept_name ORDER BY revenue DESC) AS rank_in_dept
    FROM v_doctor_performance
    ORDER BY dept_name, rank_in_dept`
};

router.get('/:name', wrap(async (req, res) => {
  const sql = REPORTS[req.params.name];
  if (!sql) return res.status(404).json({ error: 'Unknown report.' });
  const [rows] = await pool.query(sql);
  res.json(rows);
}));

export default router;
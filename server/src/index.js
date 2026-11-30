
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { pool, wrap } from './db.js';
import patients from './routes/patients.js';
import doctors from './routes/doctors.js';
import appointments from './routes/appointments.js';
import reports from './routes/reports.js';

const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/stats', wrap(async (req, res) =>  {
  const [[row]] = await pool.query(
    `SELECT
      (SELECT COUNT(*) FROM patient) AS patients,
      (SELECT COUNT(*) FROM doctor) AS doctors,
      (SELECT COUNT(*) FROM appointment) AS appointments,
      (SELECT COALESCE(SUM(total_amount), 0)
        FROM billing WHERE payment_status = 'Paid') AS revenue_collected,
      (SELECT COALESCE(SUM(total_amount), 0)
        FROM billing WHERE payment_status = 'Pending') AS revenue_pending`
  );

  res.json(row);
}));

app.use('/api/patients', patients);
app.use('/api/doctors', doctors);
app.use('/api/appointments', appointments);
app.use('/api/reports', reports);

// Error handler
app.use((err, req, res, next) => {
  console.error(err.code || '', err.message);

  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({
      error: 'Already exists: this phone number is used, or the doctor is already booked at that time.'
    });
  }

  if (err.code === 'ER_NO_REFERENCED_ROW_2') {
    return res.status(400).json({
      error: 'Invalid patient or doctor id.'
    });
  }

  if (err.code === 'ER_CHECK_CONSTRAINT_VIOLATED') {
    return res.status(400).json({
      error: 'A value is outside the allowed range.'
    });
  }

  res.status(500).json({
    error: 'Server error. Check the server terminal.'
  });
});

const PORT = process.env.PORT || 5001;

pool.query('SELECT 1')
  .then(() => {
    console.log('MySQL connected');
    app.listen(PORT, () => {
      console.log(`MediTrack API running on http://localhost:${PORT}`);
    });
  })
  .catch((e) => {
    console.error('MySQL connection failed:', e.message);
    process.exit(1);
  });

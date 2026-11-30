# MediTrack API (base URL http://localhost:5001)

| Method | Path | Purpose | Body / notes |
|---|---|---|---|
| GET | /api/stats | Dashboard totals | none |
| GET | /api/patients | List patients with age | none |
| POST | /api/patients | Add a patient | full_name, gender (M/F/O), date_of_birth, phone (10 digits), city, blood_group (optional) |
| GET | /api/doctors | List doctors with department | none |
| GET | /api/appointments | List appointments with bill info | optional ?status=Completed |
| POST | /api/appointments | Book an appointment | patient_id, doctor_id, appointment_date, appointment_time, reason (optional) |
| PATCH | /api/appointments/:id/status | Change status (Completed creates a bill via trigger) | status |
| GET | /api/reports/:name | Analytics | doctor-performance, pending-payments, revenue-by-department, monthly-trend, age-groups, cancellation-rate, doctor-rank |

Errors return JSON `{ error: message }` with status 400 (bad input), 404 (not found), 409 (duplicate) or 500.
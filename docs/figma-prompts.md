
# MediTrack – Figma Prompts Log

## Prompt 1 – Initial UI Generation
Build a responsive web app called MediTrack, a hospital patient and appointment analytics dashboard for front-desk staff and admin. No login screen. Use mock data only for now.

Design: clean medical look, teal primary color (#0F766E), white cards with soft shadows, rounded corners, Inter font. Left sidebar with the app name and 5 items: Dashboard, Patients, Doctors, Appointments, Reports. On mobile the sidebar becomes a top menu.

Screens:

1. Dashboard: 5 stat cards (Patients 15, Doctors 8, Appointments 30, Revenue collected, Revenue pending), a bar chart of appointments per month, a donut chart of appointment status (Scheduled, Completed, Cancelled, No-Show), and a small table of the 5 latest appointments.

2. Patients: searchable table with columns Name, Gender, Age, Phone, City, Blood group, and an Add Patient button that opens a form with full name, gender (M/F/O), date of birth, phone (10 digits), city, blood group.

3. Doctors: grid of cards showing name, specialization, department, consultation fee.

4. Appointments: table with a status filter dropdown and columns Patient, Doctor, Department, Date, Time, Status (colored badge), Bill amount, Payment status. A Book Appointment button opens a form (patient dropdown, doctor dropdown, date, time, reason). Each row has a dropdown to change the status.

5. Reports: tabs for Doctor performance (table), Revenue by department (bar chart), Monthly trend (line chart), Pending payments (table), Patient age groups (pie chart), Cancellation rate per doctor (table), Doctor ranking inside department (table).

Use exactly these field names in the mock data so it can be connected to a real API later:
- patients: patient\_id, full\_name, gender, age, phone, city, blood\_group
- doctors: doctor\_id, doctor\_name, specialization, phone, consultation\_fee, dept\_name
- appointments: appointment\_id, patient, doctor, dept\_name, appointment\_date, appointment\_time, status, reason, total\_amount, payment\_status
- stats: patients, doctors, appointments, revenue\_collected, revenue\_pending
- doctor-performance rows: doctor\_name, dept\_name, total\_appointments, completed, revenue
- revenue-by-department rows: dept\_name, billed\_appointments, revenue
- monthly-trend rows: month, total, completed, cancelled, no\_show
- pending-payments rows: full\_name, phone, doctor\_name, appointment\_date, total\_amount
- age-groups rows: age\_group, appointments
- cancellation-rate rows: doctor\_name, total, lost, lost\_pct
- doctor-rank rows: dept\_name, doctor\_name, revenue, rank\_in\_dept

Keep the code in small separate components and keep all data loading in one place so it is easy to replace later.

## Prompt 2 – UI Refinements
[Paste the second prompt, if used]

## Prompt 3 – Additional Changes
[Paste the third prompt, if used]

## Prompt 4 – Final Changes
[Paste the fourth prompt, if used]

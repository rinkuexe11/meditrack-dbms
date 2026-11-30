
USE meditrack;

-- 1. INSERT DEPARTMENTS
INSERT INTO department (dept_name, floor_no) VALUES
('Cardiology', 2),
('Orthopedics', 1),
('Pediatrics', 3),
('Dermatology', 3),
('General Medicine', 0);


-- 2. INSERT DOCTORS
INSERT INTO doctor
(doctor_name, specialization, phone, consultation_fee, dept_id)
VALUES
('Dr. Anita Rao', 'Cardiologist', '9845000001', 800, 1),
('Dr. Vikram Shetty', 'Cardiologist', '9845000002', 900, 1),
('Dr. Suresh Nair', 'Orthopedic Surgeon', '9845000003', 700, 2),
('Dr. Meera Iyer', 'Pediatrician', '9845000004', 500, 3),
('Dr. Rohan Kulkarni', 'Pediatrician', '9845000005', 550, 3),
('Dr. Kavya Reddy', 'Dermatologist', '9845000006', 600, 4),
('Dr. Imran Khan', 'General Physician', '9845000007', 400, 5),
('Dr. Priya Menon', 'General Physician', '9845000008', 450, 5);


-- 3. INSERT PATIENTS
INSERT INTO patient
(full_name, gender, date_of_birth, phone, city, blood_group, registered_on)
VALUES
('Ramesh Gowda', 'M', '1968-04-12', '9845100001', 'Bengaluru', 'B+', '2026-09-01'),
('Lakshmi Devi', 'F', '1972-09-23', '9845100002', 'Mysuru', 'O+', '2026-09-02'),
('Arjun Patil', 'M', '1985-01-30', '9845100003', 'Hubballi', 'A+', '2026-09-03'),
('Ananya Sharma', 'F', '2016-06-15', '9845100004', 'Bengaluru', 'O+', '2026-09-05'),
('Mohammed Faiz', 'M', '1995-11-02', '9845100005', 'Bengaluru', 'B-', '2026-09-07'),
('Divya Hegde', 'F', '1999-03-18', '9845100006', 'Mangaluru', 'A+', '2026-09-08'),
('Suresh Babu', 'M', '1960-07-07', '9845100007', 'Chennai', 'AB+', '2026-09-10'),
('Neha Joshi', 'F', '1990-12-25', '9845100008', 'Bengaluru', 'O+', '2026-09-12'),
('Aarav Menon', 'M', '2019-02-09', '9845100009', 'Mysuru', 'B+', '2026-09-15'),
('Kiran Kumar', 'M', '1979-08-14', '9845100010', 'Bengaluru', 'A-', '2026-09-18'),
('Sneha Naik', 'F', '1988-05-21', '9845100011', 'Mangaluru', 'O-', '2026-09-20'),
('Pooja Rao', 'F', '2001-10-10', '9845100012', 'Hubballi', 'B+', '2026-09-22'),
('Gopal Krishna', 'M', '1955-01-01', '9845100013', 'Bengaluru', 'A+', '2026-09-25'),
('Fatima Begum', 'F', '2012-04-04', '9845100014', 'Mysuru', 'O+', '2026-09-27'),
('Harish Shetty', 'M', '1964-09-09', '9845100015', 'Chennai', 'B+', '2026-09-30');


-- 4. INSERT MEDICINES
INSERT INTO medicine (medicine_name, unit_price) VALUES
('Paracetamol 650', 2.50),
('Amoxicillin 500', 12.00),
('Atorvastatin 10', 9.00),
('Metformin 500', 3.50),
('Cetirizine 10', 2.00),
('Ibuprofen 400', 3.00),
('Aspirin 75', 1.50),
('ORS Sachet', 15.00);


-- 5. INSERT APPOINTMENTS
INSERT INTO appointment
(patient_id, doctor_id, appointment_date, appointment_time, status, reason)
VALUES
(1, 1, '2026-10-05', '10:00:00', 'Completed', 'Chest pain'),
(2, 1, '2026-10-05', '10:30:00', 'Completed', 'BP checkup'),
(3, 3, '2026-10-06', '11:00:00', 'Completed', 'Knee pain'),
(4, 4, '2026-10-06', '09:30:00', 'Completed', 'Fever'),
(5, 7, '2026-10-07', '10:00:00', 'Completed', 'Cold and cough'),
(6, 6, '2026-10-08', '14:00:00', 'Cancelled', 'Skin rash'),
(7, 2, '2026-10-09', '10:00:00', 'Completed', 'Palpitations'),
(8, 8, '2026-10-12', '11:30:00', 'Completed', 'Fever'),
(9, 5, '2026-10-13', '09:00:00', 'Completed', 'Vaccination'),
(10, 3, '2026-10-14', '15:00:00', 'No-Show', 'Back pain'),
(11, 7, '2026-10-15', '10:30:00', 'Completed', 'Headache'),
(12, 6, '2026-10-16', '12:00:00', 'Completed', 'Acne'),
(13, 1, '2026-10-19', '10:00:00', 'Completed', 'Follow-up'),
(14, 4, '2026-10-20', '09:30:00', 'Completed', 'Cough'),
(15, 8, '2026-10-21', '11:00:00', 'Completed', 'Diabetes checkup'),
(1, 1, '2026-11-02', '10:00:00', 'Completed', 'Follow-up'),
(3, 3, '2026-11-03', '11:00:00', 'Completed', 'Physiotherapy review'),
(5, 7, '2026-11-04', '10:00:00', 'Completed', 'Fever'),
(2, 2, '2026-11-05', '10:00:00', 'Completed', 'ECG'),
(1, 1, '2026-11-06', '10:30:00', 'Cancelled', 'Follow-up'),
(9, 5, '2026-11-09', '09:00:00', 'Completed', 'Fever'),
(4, 4, '2026-11-10', '09:30:00', 'Completed', 'Allergy'),
(10, 3, '2026-11-11', '15:00:00', 'Completed', 'Back pain'),
(12, 6, '2026-11-12', '12:00:00', 'Completed', 'Skin allergy'),
(5, 8, '2026-11-16', '11:00:00', 'Completed', 'Body ache'),
(15, 8, '2026-11-17', '11:30:00', 'Completed', 'Diabetes follow-up'),
(6, 6, '2026-11-18', '14:00:00', 'Completed', 'Skin rash'),
(8, 7, '2026-11-23', '10:00:00', 'Scheduled', 'Fever'),
(2, 2, '2026-12-01', '10:00:00', 'Scheduled', 'Heart checkup'),
(13, 1, '2026-12-02', '10:30:00', 'Scheduled', 'Follow-up');


-- 6. INSERT BILLING RECORDS
INSERT INTO billing
(appointment_id, consultation_charge, medicine_charge, payment_status, payment_date)
VALUES
(1, 800, 350, 'Paid', '2026-10-05'),
(2, 800, 120, 'Paid', '2026-10-05'),
(3, 700, 450, 'Paid', '2026-10-06'),
(4, 500, 180, 'Paid', '2026-10-06'),
(5, 400, 90, 'Paid', '2026-10-07'),
(7, 900, 600, 'Paid', '2026-10-09'),
(8, 450, 150, 'Paid', '2026-10-12'),
(9, 550, 0, 'Paid', '2026-10-13'),
(11, 400, 60, 'Paid', '2026-10-15'),
(12, 600, 300, 'Pending', NULL),
(13, 800, 200, 'Paid', '2026-10-19'),
(14, 500, 110, 'Paid', '2026-10-20'),
(15, 450, 380, 'Pending', NULL),
(16, 800, 250, 'Paid', '2026-11-02'),
(17, 700, 0, 'Paid', '2026-11-03'),
(18, 400, 75, 'Paid', '2026-11-04'),
(19, 900, 500, 'Paid', '2026-11-05'),
(21, 550, 140, 'Paid', '2026-11-09'),
(22, 500, 220, 'Pending', NULL),
(23, 700, 400, 'Paid', '2026-11-11'),
(24, 600, 260, 'Paid', '2026-11-12'),
(25, 450, 95, 'Pending', NULL),
(26, 450, 300, 'Paid', '2026-11-17'),
(27, 600, 180, 'Paid', '2026-11-18');


-- 7. INSERT PRESCRIPTIONS
INSERT INTO prescription (appointment_id, medicine_id, dosage, days) VALUES
(1, 3, '0-0-1', 30),
(1, 7, '0-0-1', 30),
(2, 3, '0-0-1', 30),
(3, 6, '1-0-1', 5),
(4, 1, '1-1-1', 3),
(5, 5, '0-0-1', 5),
(7, 7, '0-0-1', 30),
(8, 1, '1-1-1', 3),
(15, 4, '1-0-1', 30),
(16, 3, '0-0-1', 30),
(18, 1, '1-1-1', 3),
(26, 4, '1-0-1', 30);

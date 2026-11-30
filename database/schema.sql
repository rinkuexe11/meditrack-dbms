
DROP DATABASE IF EXISTS meditrack;
CREATE DATABASE meditrack;
USE meditrack;

CREATE TABLE department (
    dept_id INT AUTO_INCREMENT PRIMARY KEY,
    dept_name VARCHAR(50) NOT NULL UNIQUE,
    floor_no INT NOT NULL CHECK (floor_no BETWEEN 0 AND 10)
);

CREATE TABLE doctor (
    doctor_id INT AUTO_INCREMENT PRIMARY KEY,
    doctor_name VARCHAR(80) NOT NULL,
    specialization VARCHAR(60) NOT NULL,
    phone CHAR(10) NOT NULL UNIQUE,
    consultation_fee DECIMAL(8,2) NOT NULL CHECK (consultation_fee > 0),
    dept_id INT NOT NULL,
    FOREIGN KEY (dept_id) REFERENCES department(dept_id)
);

CREATE TABLE patient (
    patient_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(80) NOT NULL,
    gender ENUM('M','F','O') NOT NULL,
    date_of_birth DATE NOT NULL,
    phone CHAR(10) NOT NULL UNIQUE,
    city VARCHAR(40) NOT NULL,
    blood_group VARCHAR(3),
    registered_on DATE NOT NULL DEFAULT (CURRENT_DATE)
);

CREATE TABLE appointment (
    appointment_id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    status ENUM('Scheduled','Completed','Cancelled','No-Show')
        NOT NULL DEFAULT 'Scheduled',
    reason VARCHAR(150),
    FOREIGN KEY (patient_id) REFERENCES patient(patient_id),
    FOREIGN KEY (doctor_id) REFERENCES doctor(doctor_id),
    UNIQUE (doctor_id, appointment_date, appointment_time)
);

CREATE TABLE billing (
    bill_id INT AUTO_INCREMENT PRIMARY KEY,
    appointment_id INT NOT NULL UNIQUE,
    consultation_charge DECIMAL(8,2) NOT NULL
        CHECK (consultation_charge >= 0),
    medicine_charge DECIMAL(8,2) NOT NULL DEFAULT 0
        CHECK (medicine_charge >= 0),
    total_amount DECIMAL(9,2)
        GENERATED ALWAYS AS (consultation_charge + medicine_charge) STORED,
    payment_status ENUM('Paid','Pending') NOT NULL DEFAULT 'Pending',
    payment_date DATE,
    FOREIGN KEY (appointment_id) REFERENCES appointment(appointment_id)
);

CREATE TABLE medicine (
    medicine_id INT AUTO_INCREMENT PRIMARY KEY,
    medicine_name VARCHAR(60) NOT NULL UNIQUE,
    unit_price DECIMAL(7,2) NOT NULL CHECK (unit_price > 0)
);

CREATE TABLE prescription (
    appointment_id INT NOT NULL,
    medicine_id INT NOT NULL,
    dosage VARCHAR(20) NOT NULL,
    days INT NOT NULL CHECK (days > 0),
    PRIMARY KEY (appointment_id, medicine_id),
    FOREIGN KEY (appointment_id) REFERENCES appointment(appointment_id),
    FOREIGN KEY (medicine_id) REFERENCES medicine(medicine_id)
);

CREATE INDEX idx_appointment_date ON appointment(appointment_date);

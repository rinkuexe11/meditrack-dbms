
USE meditrack;

-- VIEW 1: Doctor Performance
CREATE OR REPLACE VIEW v_doctor_performance AS
SELECT d.doctor_id, d.doctor_name, dep.dept_name,
       COUNT(a.appointment_id) AS total_appointments,
       SUM(a.status = 'Completed') AS completed,
       COALESCE(SUM(b.total_amount), 0) AS revenue
FROM doctor d
JOIN department dep ON dep.dept_id = d.dept_id
LEFT JOIN appointment a ON a.doctor_id = d.doctor_id
LEFT JOIN billing b ON b.appointment_id = a.appointment_id
GROUP BY d.doctor_id, d.doctor_name, dep.dept_name;

-- VIEW 2: Pending Payments
CREATE OR REPLACE VIEW v_pending_payments AS
SELECT p.patient_id, p.full_name, p.phone, d.doctor_name,
       a.appointment_date, b.total_amount
FROM billing b
JOIN appointment a ON a.appointment_id = b.appointment_id
JOIN patient p ON p.patient_id = a.patient_id
JOIN doctor d ON d.doctor_id = a.doctor_id
WHERE b.payment_status = 'Pending';

-- TRIGGER
DROP TRIGGER IF EXISTS trg_appointment_completed;

DELIMITER $$

CREATE TRIGGER trg_appointment_completed
AFTER UPDATE ON appointment
FOR EACH ROW
BEGIN
  IF NEW.status = 'Completed' AND OLD.status <> 'Completed' THEN
    INSERT IGNORE INTO billing (
      appointment_id, consultation_charge,
      medicine_charge, payment_status
    )
    SELECT NEW.appointment_id, d.consultation_fee, 0, 'Pending'
    FROM doctor d
    WHERE d.doctor_id = NEW.doctor_id;
  END IF;
END$$

DELIMITER ;


USE meditrack;

SHOW FULL TABLES
WHERE Table_type = 'VIEW';

SHOW TRIGGERS;
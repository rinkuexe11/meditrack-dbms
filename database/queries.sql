USE meditrack;

SELECT
    a.appointment_id,
    p.full_name AS patient_name,
    d.doctor_name,
    dep.dept_name,
    a.appointment_date,
    a.appointment_time,
    a.status
FROM appointment a
JOIN patient p ON a.patient_id = p.patient_id
JOIN doctor d ON a.doctor_id = d.doctor_id
JOIN department dep ON d.dept_id = dep.dept_id;



USE meditrack;

SELECT
    d.doctor_id,
    d.doctor_name,
    dep.dept_name,
    COUNT(a.appointment_id) AS total_appointments
FROM doctor d
JOIN department dep
    ON d.dept_id = dep.dept_id
LEFT JOIN appointment a
    ON d.doctor_id = a.doctor_id
GROUP BY
    d.doctor_id,
    d.doctor_name,
    dep.dept_name
ORDER BY d.doctor_id;





USE meditrack;

SELECT
    dep.dept_name,
    COUNT(a.appointment_id) AS completed_appointments
FROM department dep
JOIN doctor d
    ON dep.dept_id = d.dept_id
JOIN appointment a
    ON d.doctor_id = a.doctor_id
WHERE a.status = 'Completed'
GROUP BY dep.dept_id, dep.dept_name
HAVING COUNT(a.appointment_id) >= 4;




USE meditrack;

SELECT
    dep.dept_name,
    SUM(b.total_amount) AS total_revenue
FROM department dep
JOIN doctor d
    ON dep.dept_id = d.dept_id
JOIN appointment a
    ON d.doctor_id = a.doctor_id
JOIN billing b
    ON a.appointment_id = b.appointment_id
GROUP BY dep.dept_id, dep.dept_name
ORDER BY total_revenue DESC;





USE meditrack;

SELECT
    DATE_FORMAT(appointment_date, '%Y-%m') AS month,
    COUNT(*) AS total_appointments,
    SUM(status = 'Completed') AS completed,
    SUM(status = 'Cancelled') AS cancelled,
    SUM(status = 'No-Show') AS no_show
FROM appointment
GROUP BY DATE_FORMAT(appointment_date, '%Y-%m')
ORDER BY month;








USE meditrack;

SELECT p.full_name, COUNT(*) AS visits
FROM patient p
JOIN appointment a
    ON a.patient_id = p.patient_id
GROUP BY p.patient_id, p.full_name
HAVING COUNT(*) > (
    SELECT AVG(cnt)
    FROM (
        SELECT COUNT(*) AS cnt
        FROM appointment
        GROUP BY patient_id
    ) t
)
ORDER BY visits DESC;






USE meditrack;

SELECT full_name, phone
FROM patient
WHERE patient_id IN (
    SELECT a.patient_id
    FROM appointment a
    JOIN billing b
        ON b.appointment_id = a.appointment_id
    WHERE b.payment_status = 'Pending'
);






USE meditrack;

SELECT m.medicine_name
FROM medicine m
WHERE NOT EXISTS (
    SELECT 1
    FROM prescription pr
    WHERE pr.medicine_id = m.medicine_id
);






USE meditrack;

SELECT d.doctor_name, d.consultation_fee
FROM doctor d
WHERE d.consultation_fee > (
    SELECT AVG(d2.consultation_fee)
    FROM doctor d2
    WHERE d2.dept_id = d.dept_id
);







USE meditrack;

SELECT
    CASE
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
ORDER BY MIN(age);







USE meditrack;

SELECT
    d.doctor_name,
    COUNT(*) AS total,
    SUM(a.status IN ('Cancelled','No-Show')) AS lost,
    ROUND(
        100 * SUM(a.status IN ('Cancelled','No-Show')) / COUNT(*),
        1
    ) AS lost_pct
FROM doctor d
JOIN appointment a
    ON a.doctor_id = d.doctor_id
GROUP BY d.doctor_id, d.doctor_name
ORDER BY lost_pct DESC;






USE meditrack;

SELECT
    dept_name,
    doctor_name,
    revenue,
    RANK() OVER (
        PARTITION BY dept_name
        ORDER BY revenue DESC
    ) AS rank_in_dept
FROM v_doctor_performance
ORDER BY dept_name, rank_in_dept;







USE meditrack;

-- View 1: Doctor performance
SELECT * FROM v_doctor_performance
ORDER BY revenue DESC;

-- View 2: Pending payments
SELECT * FROM v_pending_payments
ORDER BY appointment_date;







USE meditrack;

-- Step 1: Check billing before updating
SELECT * FROM billing
WHERE appointment_id = 28;

-- Step 2: Change appointment status
UPDATE appointment
SET status = 'Completed'
WHERE appointment_id = 28;

-- Step 3: Check billing after updating
SELECT * FROM billing
WHERE appointment_id = 28;


# MediTrack – SQL Query Results and Insights

## Query 1
**Question:** List every appointment with patient, doctor and department.

**Screenshot:** docs/screenshots/queries/01_appointment_details.png

**Insight:** The result displays appointment details along with the corresponding patient, doctor and department information.

## Query 2
**Question:** How many appointments does each doctor have, including doctors with none?

**Screenshot:** docs/screenshots/queries/Q2_appointments_per_doctor.png

**Insight:** The result compares the appointment workload of each doctor.

## Query 3
**Question:** Which departments completed at least 4 appointments?

**Screenshot:** docs/screenshots/queries/Q3_department_completed.png

**Insight:** The result identifies departments that meet the minimum of four completed appointments.

## Query 4
**Question:** How much revenue does each department earn?

**Screenshot:** docs/screenshots/queries/Q4_department_revenue.png

**Insight:** The result shows the total billing revenue grouped by department.

## Query 5
**Question:** What is the monthly appointment trend and status split?

**Screenshot:** docs/screenshots/queries/Q5_monthly_trends.png

**Insight:** The result compares monthly appointment totals and their completed, cancelled and no-show statuses.

## Query 6
**Question:** Which patients visit more often than the average patient?

**Screenshot:** docs/screenshots/queries/Q6_frequent_patients.png

**Insight:** The result identifies patients whose appointment count is above the average visit count.

## Query 7
**Question:** Which patients have an unpaid bill?

**Screenshot:** docs/screenshots/queries/Q7_unpaid_bills.png

**Insight:** The result lists patients with pending payments and their contact numbers.

## Query 8
**Question:** Which medicines have never been prescribed?

**Screenshot:** docs/screenshots/queries/Q8_unused_medicines.png

**Insight:** The result identifies medicines that do not appear in the prescription records.

## Query 9
**Question:** Which doctors charge more than the average fee of their own department?

**Screenshot:** docs/screenshots/queries/Q9_doctor_fees.png

**Insight:** The result compares each doctor's consultation fee with the average fee in their department.

## Query 10
**Question:** How many appointments come from each patient age group?

**Screenshot:** docs/screenshots/queries/Q10_patient_age_groups.png

**Insight:** The result groups appointments according to the patient's age category.

## Query 11
**Question:** What percentage of each doctor's appointments are cancelled or no-show?

**Screenshot:** docs/screenshots/queries/Q11_cancellation_percentage.png

**Insight:** The result calculates the percentage of cancelled and no-show appointments for each doctor.

## Query 12
**Question:** Rank doctors by revenue inside their department.

**Screenshot:** docs/screenshots/queries/Q12_doctor_revenue_ranking.png

**Insight:** The result ranks doctors according to their revenue within their respective departments.

## Query 13
**Question:** Show doctor performance and the unpaid-bills list using the two views.

**Screenshots:**
- docs/screenshots/queries/Q13_doctor_performance.png
- docs/screenshots/queries/Q13_pending_payment.png

**Insight:** The two views display doctor performance information and details of pending payments.

## Query 14
**Question:** Completing appointment 28 must create its bill automatically.

**Screenshots:**
- Before: docs/screenshots/queries/Q14_trigger_demo.png
- After: docs/screenshots/queries/Q14_trigger_demo.png

**Insight:** After appointment 28 was marked Completed, the trigger automatically created a pending bill with a consultation charge of 400.


# Database Normalization – MediTrack

## 1. Introduction

Database normalization is the process of organizing data into well-structured tables to reduce data redundancy and avoid insertion, deletion and update anomalies.

The MediTrack database is designed using normalization principles to maintain data consistency and integrity.

## 2. Unnormalized Form (UNF)

In an unnormalized database, all hospital information could be stored in a single large table containing patient, doctor, department, appointment, billing and medicine details.

This could result in:
- Repeated patient and doctor information.
- Multiple medicine details in a single record.
- Data duplication.
- Difficulty updating records.

## 3. First Normal Form (1NF)

A table is in First Normal Form when:
- Each column contains atomic (single) values.
- There are no repeating groups.
- Each record can be uniquely identified.

In MediTrack, patient, doctor, department and appointment details are stored in separate columns and records.

The prescription table stores one medicine per appointment-medicine combination.

## 4. Second Normal Form (2NF)

A table is in Second Normal Form when:
- It is already in 1NF.
- Every non-key attribute depends on the complete candidate key.
- There are no partial dependencies.

In MediTrack, the prescription table uses a composite primary key consisting of appointment_id and medicine_id.

The dosage and days attributes depend on the complete combination of these two keys.

The other tables use single-column primary keys.

## 5. Third Normal Form (3NF)

A table is in Third Normal Form when:
- It is already in 2NF.
- There are no transitive dependencies of non-key attributes on a candidate key.

In MediTrack:
- Department details are stored separately from doctor details.
- Doctor details are stored separately from appointment details.
- Patient details are stored separately from appointment details.
- Medicine details are stored separately from prescription details.

Foreign keys connect related tables without unnecessarily duplicating their descriptive information.

## 6. Boyce-Codd Normal Form (BCNF)

A table is in BCNF when every determinant is a candidate key.

The MediTrack tables use primary keys and declared unique constraints to identify records.

The design separates independent entities and uses foreign keys to maintain relationships.

## 7. Conclusion

The MediTrack database follows normalization principles up to Third Normal Form (3NF), with its declared keys and unique constraints supporting BCNF.

This structure helps reduce redundancy, maintain data consistency and simplify database management.

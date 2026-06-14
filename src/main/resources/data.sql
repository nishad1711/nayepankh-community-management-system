
-- VOLUNTEERS

INSERT INTO volunteer (id, name, email, phone, skills)
VALUES (1,
        'John Doe',
        'john@example.com',
        '9876543210',
        'Teaching');

INSERT INTO volunteer (id, name, email, phone, skills)
VALUES (2,
        'Priya Sharma',
        'priya@example.com',
        '9876543211',
        'Food Distribution');


-- BENEFICIARIES

INSERT INTO beneficiary
(id, name, age, gender, location, need_type)
VALUES
(1,
 'Rahul',
 12,
 'Male',
 'Bhopal',
 'EDUCATION');

INSERT INTO beneficiary
(id, name, age, gender, location, need_type)
VALUES
(2,
 'Sita',
 35,
 'Female',
 'Indore',
 'FOOD');

INSERT INTO beneficiary
(id, name, age, gender, location, need_type)
VALUES
(3,
 'Ramesh',
 55,
 'Male',
 'Sehore',
 'CLOTHES');


-- DRIVES

INSERT INTO drive
(id, title, date, location, category)
VALUES
(1,
 'Education Drive 2026',
 '2026-06-15',
 'Bhopal',
 'EDUCATION_DRIVE');

INSERT INTO drive
(id, title, date, location, category)
VALUES
(2,
 'Food Distribution Camp',
 '2026-06-20',
 'Indore',
 'FOOD_DRIVE');


-- DISTRIBUTIONS

INSERT INTO distribution
(id,
 item_name,
 quantity,
 distribution_date,
 beneficiary_id,
 drive_id)
VALUES
(1,
 'Notebook',
 50,
 '2026-06-15',
 1,
 1);

INSERT INTO distribution
(id,
 item_name,
 quantity,
 distribution_date,
 beneficiary_id,
 drive_id)
VALUES
(2,
 'Meal Packet',
 100,
 '2026-06-20',
 2,
 2);
-- Customers

INSERT INTO customers (full_name, email, phone)
VALUES
    ('Bakytzhan Magzhan', 'magzhan@example.com', '+77010000001'),
    ('Alikhan Omarov', 'alikhan@example.com', '+77010000002'),
    ('Dias Saparov', 'dias@example.com', '+77010000003'),
    ('Aruzhan Karimova', 'aruzhan@example.com', '+77010000004'),
    ('Aibek Nurmanov', 'aibek@example.com', '+77010000005')
ON CONFLICT (email) DO NOTHING;


-- Cars

INSERT INTO cars
    (make, model, year, plate, daily_rate,
     transmission, seats, available)
VALUES
    ('Toyota', 'Camry', 2022, '123ABC01', 15000, 'automatic', 5, true),
    ('Hyundai', 'Sonata', 2023, '456DEF01', 18000, 'automatic', 5, true),
    ('BMW', '530i', 2024, '001MAG12', 27000, 'automatic', 5, true),
    ('Kia', 'K5', 2023, '777KIA01', 20000, 'automatic', 5, true),
    ('Mercedes-Benz', 'E200', 2024, '555BEN01', 35000, 'automatic', 5, false),
    ('Lada', 'Vesta', 2020, '222LAD01', 8000, 'manual', 5, true),
    ('Toyota', 'Land Cruiser', 2025, '888LCR01', 45000, 'automatic', 7, false),
    ('Renault', 'Logan', 2021, '333REN01', 10000, 'manual', 5, true),
    ('Hyundai', 'Tucson', 2024, '444TUC01', 23000, 'automatic', 5, true),
    ('Chevrolet', 'Cobalt', 2023, '999COB01', 12000, 'automatic', 5, true)
ON CONFLICT (plate) DO NOTHING;


-- Rentals

INSERT INTO rentals
    (id, car_id, customer_id, start_date, end_date)
VALUES
(
    'b1000000-0000-4000-8000-000000000001',
    (SELECT id FROM cars WHERE plate = '123ABC01'),
    (SELECT id FROM customers WHERE email = 'magzhan@example.com'),
    '2026-12-01', '2026-12-04'
),
(
    'b1000000-0000-4000-8000-000000000002',
    (SELECT id FROM cars WHERE plate = '456DEF01'),
    (SELECT id FROM customers WHERE email = 'alikhan@example.com'),
    '2026-12-05', '2026-12-08'
),
(
    'b1000000-0000-4000-8000-000000000003',
    (SELECT id FROM cars WHERE plate = '001MAG12'),
    (SELECT id FROM customers WHERE email = 'dias@example.com'),
    '2026-12-10', '2026-12-14'
),
(
    'b1000000-0000-4000-8000-000000000004',
    (SELECT id FROM cars WHERE plate = '777KIA01'),
    (SELECT id FROM customers WHERE email = 'aruzhan@example.com'),
    '2026-12-15', '2026-12-18'
),
(
    'b1000000-0000-4000-8000-000000000005',
    (SELECT id FROM cars WHERE plate = '123ABC01'),
    (SELECT id FROM customers WHERE email = 'aibek@example.com'),
    '2026-12-20', '2026-12-23'
)
ON CONFLICT (id) DO NOTHING;
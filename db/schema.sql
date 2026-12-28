CREATE TABLE IF NOT EXISTS customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    phone VARCHAR(30) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS cars (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    make VARCHAR(100) NOT NULL,
    model VARCHAR(100) NOT NULL,
    year INTEGER NOT NULL CHECK (
        year >= 2000 AND
        year <= EXTRACT(YEAR FROM CURRENT_DATE)
    ),
    plate VARCHAR(20) NOT NULL UNIQUE
        CHECK (plate ~ '^[0-9]{3}[A-Z]{3}[0-9]{2}$'),
    daily_rate NUMERIC(12, 2) NOT NULL
        CHECK (daily_rate > 0),
    transmission VARCHAR(20) NOT NULL
        CHECK (transmission IN ('automatic', 'manual')),
    seats INTEGER NOT NULL CHECK (seats BETWEEN 2 AND 9),
    available BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS rentals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    car_id UUID NOT NULL
        REFERENCES cars(id) ON DELETE RESTRICT,
    customer_id UUID NOT NULL
        REFERENCES customers(id) ON DELETE RESTRICT,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CHECK (end_date > start_date)
);

CREATE INDEX IF NOT EXISTS idx_cars_make
    ON cars(make);

CREATE INDEX IF NOT EXISTS idx_cars_model
    ON cars(model);

CREATE INDEX IF NOT EXISTS idx_rentals_car_id
    ON rentals(car_id);

CREATE INDEX IF NOT EXISTS idx_rentals_customer_id
    ON rentals(customer_id);
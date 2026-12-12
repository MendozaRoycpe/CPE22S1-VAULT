-- ==========================================================
-- Group 4: LTO Land Transportation Management System (LTMS)
-- Proposed Design (based on publicly available LTO/LTMS information)
-- Members: Mangcucang, Rhianne | Mauro, Ryan | Medina, Jomz | Mendoza, Roy | Pangilinan, Bienvenido
-- ==========================================================

-- [IMPLEMENTATION] Create and select the database
CREATE DATABASE grp4_ltms_db;
USE grp4_ltms_db;

-- [IMPLEMENTATION] Drivers and license holders
CREATE TABLE drivers (
    driver_no     INT,
    last_name     VARCHAR(50),
    first_name    VARCHAR(50),
    middle_name   VARCHAR(50),
    birth_date    DATE,
    sex           CHAR(1),
    mobile_no     CHAR(11),
    email         VARCHAR(100),
    address       VARCHAR(150)
);

-- [IMPLEMENTATION] Driver's license records
CREATE TABLE driver_licenses (
    license_no        CHAR(13),
    driver_name       VARCHAR(100),
    license_type      VARCHAR(20),
    restriction_code  VARCHAR(10),
    issue_date        DATE,
    expiry_date       DATE,
    is_valid          BOOLEAN
);

-- [IMPLEMENTATION] Registered motor vehicles
CREATE TABLE vehicles (
    vehicle_no    INT,
    mv_file_no    CHAR(15),
    plate_no      CHAR(7),
    make          VARCHAR(50),
    model         VARCHAR(50),
    vehicle_type  VARCHAR(30),
    color         VARCHAR(30),
    year_model    INT,
    engine_no     VARCHAR(30),
    chassis_no    VARCHAR(30)
);

-- [IMPLEMENTATION] Vehicle registration and renewal records
CREATE TABLE vehicle_registrations (
    registration_no    INT,
    plate_no           CHAR(7),
    owner_name         VARCHAR(100),
    registration_date  DATE,
    expiry_date        DATE,
    registration_fee   DECIMAL(10, 2),
    or_no              VARCHAR(20),
    status             VARCHAR(20)
);

-- [IMPLEMENTATION] Traffic violations and fines
CREATE TABLE violations (
    violation_no        INT,
    license_no          CHAR(13),
    plate_no            CHAR(7),
    violation_type      VARCHAR(100),
    violation_datetime  DATETIME,
    location            VARCHAR(150),
    fine_amount         DECIMAL(10, 2),
    is_paid             BOOLEAN,
    remarks             TEXT
);

-- [IMPLEMENTATION] Temporary table for the violation amnesty program
CREATE TABLE amnesty_signups (
    signup_no      INT,
    driver_name    VARCHAR(100),
    license_no     CHAR(13),
    signed_up_at   DATETIME
);

-- ==========================================================
-- TESTING: run these commands to show the database and structure
-- ==========================================================
-- SHOW DATABASES;
-- USE grp4_ltms_db;
-- SHOW TABLES;
-- DESCRIBE drivers;
-- DESCRIBE driver_licenses;
-- DESCRIBE vehicles;
-- DESCRIBE vehicle_registrations;
-- DESCRIBE violations;
-- DESCRIBE amnesty_signups;

-- ==========================================================
-- MAINTENANCE SCENARIO (proposed): the agency adds PhilSys ID
-- recording, longer violation descriptions, a clearer column name,
-- then ends the amnesty program.
-- ==========================================================

-- [MAINTENANCE] New requirement: record each driver's PhilSys ID number
ALTER TABLE drivers ADD philsys_no CHAR(16);

-- [MAINTENANCE] Some violation descriptions are longer than 100 characters
ALTER TABLE violations MODIFY violation_type VARCHAR(150);

-- [MAINTENANCE] Staff asked for a clearer column name
ALTER TABLE vehicle_registrations CHANGE status registration_status VARCHAR(20);

-- [MAINTENANCE] Clear the amnesty sign-ups before the next batch; keep the table
TRUNCATE TABLE amnesty_signups;

-- [MAINTENANCE] The amnesty program ended; the table is no longer needed
DROP TABLE amnesty_signups;

-- Confirm the final structure
SHOW TABLES;

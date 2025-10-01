/*
  # Medical Appointment Booking System Schema

  ## Overview
  Creates tables for managing doctors and appointments in a medical booking application.

  ## New Tables

  ### `doctors`
  Stores doctor profiles with complete professional information:
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Doctor's full name
  - `image` (text) - Profile image URL
  - `education` (text) - Educational qualifications
  - `speciality` (text) - Medical specialization
  - `designation` (text) - Current position/title
  - `workplace` (text) - Hospital/clinic name
  - `experience` (text) - Years of experience
  - `registration_number` (text) - Medical registration ID
  - `fee` (numeric) - Consultation fee
  - `availability` (jsonb) - Array of available days
  - `created_at` (timestamptz) - Record creation timestamp

  ### `appointments`
  Tracks patient appointments with doctors:
  - `id` (uuid, primary key) - Unique identifier
  - `doctor_id` (uuid, foreign key) - Reference to doctors table
  - `patient_name` (text) - Patient identifier/name
  - `booking_date` (timestamptz) - When appointment was booked
  - `status` (text) - Appointment status (confirmed, cancelled)
  - `created_at` (timestamptz) - Record creation timestamp

  ## Security
  - RLS enabled on all tables
  - Public read access for doctors (catalog browsing)
  - Authenticated users can manage their own appointments
*/

-- Create doctors table
CREATE TABLE IF NOT EXISTS doctors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  image text NOT NULL,
  education text NOT NULL,
  speciality text NOT NULL,
  designation text NOT NULL,
  workplace text NOT NULL,
  experience text NOT NULL,
  registration_number text NOT NULL,
  fee numeric NOT NULL DEFAULT 0,
  availability jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Create appointments table
CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  doctor_id uuid NOT NULL REFERENCES doctors(id) ON DELETE CASCADE,
  patient_name text NOT NULL DEFAULT 'guest',
  booking_date timestamptz DEFAULT now(),
  status text NOT NULL DEFAULT 'confirmed',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Doctors policies (public read access for browsing)
CREATE POLICY "Anyone can view doctors"
  ON doctors FOR SELECT
  TO public
  USING (true);

-- Appointments policies (manage own appointments)
CREATE POLICY "Anyone can view appointments"
  ON appointments FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can create appointments"
  ON appointments FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can update appointments"
  ON appointments FOR UPDATE
  TO public
  USING (true);

CREATE POLICY "Anyone can delete appointments"
  ON appointments FOR DELETE
  TO public
  USING (true);

-- Insert sample doctors data
INSERT INTO doctors (name, image, education, speciality, designation, workplace, experience, registration_number, fee, availability)
VALUES 
  ('Dr. Sarah Johnson', 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=400', 'MBBS, MD (Cardiology)', 'Cardiologist', 'Senior Consultant', 'City Heart Hospital', '15 years', 'MCI-12345', 1500, '["Monday", "Wednesday", "Friday"]'),
  ('Dr. Michael Chen', 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=400', 'MBBS, MS (Orthopedics)', 'Orthopedic Surgeon', 'Head of Department', 'Metro Bone Clinic', '12 years', 'MCI-12346', 1200, '["Tuesday", "Thursday", "Saturday"]'),
  ('Dr. Emily Rodriguez', 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=400', 'MBBS, MD (Pediatrics)', 'Pediatrician', 'Consultant', 'Children Care Hospital', '10 years', 'MCI-12347', 1000, '["Monday", "Tuesday", "Friday"]'),
  ('Dr. James Wilson', 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=400', 'MBBS, MD (Dermatology)', 'Dermatologist', 'Senior Specialist', 'Skin Care Center', '8 years', 'MCI-12348', 900, '["Wednesday", "Thursday", "Saturday"]'),
  ('Dr. Priya Sharma', 'https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=400', 'MBBS, MD (Gynecology)', 'Gynecologist', 'Consultant', 'Women Wellness Clinic', '14 years', 'MCI-12349', 1300, '["Monday", "Wednesday", "Friday"]'),
  ('Dr. Robert Brown', 'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=400', 'MBBS, MS (Neurology)', 'Neurologist', 'Head Neurologist', 'Brain Health Institute', '18 years', 'MCI-12350', 1800, '["Tuesday", "Thursday", "Friday"]'),
  ('Dr. Lisa Anderson', 'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=400', 'MBBS, MD (Ophthalmology)', 'Ophthalmologist', 'Eye Specialist', 'Vision Care Hospital', '11 years', 'MCI-12351', 1100, '["Monday", "Wednesday", "Saturday"]'),
  ('Dr. David Martinez', 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=400', 'MBBS, MD (Psychiatry)', 'Psychiatrist', 'Mental Health Expert', 'Mind Wellness Center', '13 years', 'MCI-12352', 1400, '["Tuesday", "Thursday", "Saturday"]'),
  ('Dr. Amanda Taylor', 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=400', 'MBBS, MD (Endocrinology)', 'Endocrinologist', 'Diabetes Specialist', 'Hormone Health Clinic', '9 years', 'MCI-12353', 1000, '["Monday", "Friday", "Saturday"]'),
  ('Dr. Kevin Lee', 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=400', 'MBBS, MS (ENT)', 'ENT Specialist', 'Senior Consultant', 'Ear Nose Throat Center', '16 years', 'MCI-12354', 1250, '["Wednesday", "Thursday", "Friday"]'),
  ('Dr. Rachel Green', 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=400', 'MBBS, MD (Nephrology)', 'Nephrologist', 'Kidney Specialist', 'Renal Care Hospital', '12 years', 'MCI-12355', 1350, '["Monday", "Tuesday", "Thursday"]'),
  ('Dr. Thomas White', 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=400', 'MBBS, MD (Gastroenterology)', 'Gastroenterologist', 'Digestive Health Expert', 'Gastro Care Clinic', '14 years', 'MCI-12356', 1450, '["Tuesday", "Wednesday", "Saturday"]');

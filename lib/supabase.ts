import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Doctor {
  id: string;
  name: string;
  image: string;
  education: string;
  speciality: string;
  designation: string;
  workplace: string;
  experience: string;
  registration_number: string;
  fee: number;
  availability: string[];
  created_at: string;
}

export interface Appointment {
  id: string;
  doctor_id: string;
  patient_name: string;
  booking_date: string;
  status: string;
  created_at: string;
  doctors?: Doctor;
}

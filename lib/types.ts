export interface EmploymentRecord {
  id: number;
  // Personal
  full_name: string;
  date_of_birth: string | null;
  gender: string;
  marital_status: string;
  nationality: string;
  state_of_origin: string;
  lga: string;
  state_of_residence: string;
  residential_address: string;
  phone_number: string;
  email: string;
  national_id_number: string;
  // Next of kin
  next_of_kin_name: string;
  next_of_kin_relationship: string;
  next_of_kin_phone: string;
  next_of_kin_address: string;
  // Education
  highest_qualification: string;
  institution: string;
  course_of_study: string;
  year_of_graduation: string;
  // Employment
  position_applied: string;
  department: string;
  employment_type: string;
  years_of_experience: string;
  previous_employer: string;
  date_available: string | null;
  // Bank
  bank_name: string;
  account_number: string;
  // System
  passport_photo: string;
  document_image: string;
  created_at: string;
  entry_by: number | null;
  entry_by_username?: string | null;
}

export type RecordFormData = Partial<Omit<EmploymentRecord, 'id' | 'created_at' | 'entry_by'>>;

export interface Stats {
  total: number;
  target: number;
  percent: number;
  today: number;
  per_user: { entry_by__username: string | null; count: number }[];
}

export interface Paginated<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

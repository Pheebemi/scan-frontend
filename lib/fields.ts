export type FieldType = 'text' | 'date' | 'email' | 'textarea' | 'select';

export interface FieldDef {
  name: string;
  label: string;
  type: FieldType;
  options?: { value: string; label: string }[];
}

export interface FieldGroup {
  title: string;
  fields: FieldDef[];
}

export const FIELD_GROUPS: FieldGroup[] = [
  {
    title: 'Personal Information',
    fields: [
      { name: 'full_name', label: 'Full Name', type: 'text' },
      { name: 'date_of_birth', label: 'Date of Birth', type: 'date' },
      {
        name: 'gender',
        label: 'Gender',
        type: 'select',
        options: [
          { value: '', label: '—' },
          { value: 'M', label: 'Male' },
          { value: 'F', label: 'Female' },
        ],
      },
      {
        name: 'marital_status',
        label: 'Marital Status',
        type: 'select',
        options: [
          { value: '', label: '—' },
          { value: 'single', label: 'Single' },
          { value: 'married', label: 'Married' },
          { value: 'divorced', label: 'Divorced' },
          { value: 'widowed', label: 'Widowed' },
        ],
      },
      { name: 'nationality', label: 'Nationality', type: 'text' },
      { name: 'state_of_origin', label: 'State of Origin', type: 'text' },
      { name: 'lga', label: 'LGA of Origin', type: 'text' },
      { name: 'state_of_residence', label: 'State of Residence', type: 'text' },
      { name: 'residential_address', label: 'Residential Address', type: 'textarea' },
      { name: 'phone_number', label: 'Phone Number', type: 'text' },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'national_id_number', label: 'National ID (NIN)', type: 'text' },
    ],
  },
  {
    title: 'Next of Kin',
    fields: [
      { name: 'next_of_kin_name', label: 'Name', type: 'text' },
      { name: 'next_of_kin_relationship', label: 'Relationship', type: 'text' },
      { name: 'next_of_kin_phone', label: 'Phone', type: 'text' },
      { name: 'next_of_kin_address', label: 'Address', type: 'textarea' },
    ],
  },
  {
    title: 'Educational Background',
    fields: [
      {
        name: 'highest_qualification',
        label: 'Highest Qualification',
        type: 'select',
        options: [
          { value: '', label: '—' },
          { value: 'SSCE', label: 'SSCE' },
          { value: 'OND', label: 'OND' },
          { value: 'NCE', label: 'NCE' },
          { value: 'HND', label: 'HND' },
          { value: 'BSc', label: 'BSc' },
          { value: 'MSc', label: 'MSc' },
          { value: 'PhD', label: 'PhD' },
        ],
      },
      { name: 'institution', label: 'Institution', type: 'text' },
      { name: 'course_of_study', label: 'Course of Study', type: 'text' },
      { name: 'year_of_graduation', label: 'Year of Graduation', type: 'text' },
    ],
  },
  {
    title: 'Employment Details',
    fields: [
      { name: 'position_applied', label: 'Position Applied', type: 'text' },
      { name: 'department', label: 'Department', type: 'text' },
      {
        name: 'employment_type',
        label: 'Employment Type',
        type: 'select',
        options: [
          { value: '', label: '—' },
          { value: 'full_time', label: 'Full-time' },
          { value: 'part_time', label: 'Part-time' },
          { value: 'contract', label: 'Contract' },
        ],
      },
      { name: 'years_of_experience', label: 'Years of Experience', type: 'text' },
      { name: 'previous_employer', label: 'Previous Employer', type: 'text' },
      { name: 'date_available', label: 'Date Available', type: 'date' },
    ],
  },
  {
    title: 'Bank Details',
    fields: [
      { name: 'bank_name', label: 'Bank Name', type: 'text' },
      { name: 'account_number', label: 'Account Number', type: 'text' },
    ],
  },
];

export const ALL_FIELDS: FieldDef[] = FIELD_GROUPS.flatMap((g) => g.fields);

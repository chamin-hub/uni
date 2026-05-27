export type TabState = 'admission' | 'campus' | 'college';

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ScheduleItem {
  id: string;
  category: string;
  dates: string;
  note: string;
}

export interface FacilityItem {
  id: string;
  category: string;
  title: string;
  description: string;
  imageUrl?: string;
  tag: string;
  linkText?: string;
}

export interface ScholarshipItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  criteria: string;
}

export interface DepartmentItem {
  id: string;
  college: '비즈니스대학' | '인문사회대학' | '공과대학' | '예술대학';
  name: string;
  description: string;
  iconName: string;
  careers: string[];
  introduction: string;
  curriculum: string[];
  contact: string;
}

export interface QuoteRequestItem {
  id: number;
  title: string;
  category: string;
  budgetAed: number;
  city: string;
  quotesCount: number;
  createdAt: string;
  updatedAt: string;
}

export const CATEGORIES = [
  'AC Repair',
  'Plumbing',
  'Cleaning',
  'Electrical',
  'Moving',
  'Painting',
  'Handyman',
] as const;

export const UAE_CITIES = [
  'Dubai',
  'Abu Dhabi',
  'Sharjah',
  'Ajman',
  'Ras Al Khaimah',
  'Fujairah',
  'Umm Al Quwain',
] as const;


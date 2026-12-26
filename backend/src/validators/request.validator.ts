import { z } from 'zod';

export const ALLOWED_CATEGORIES = [
  'AC Repair',
  'Plumbing',
  'Cleaning',
  'Electrical',
  'Moving',
  'Painting',
  'Handyman',
] as const;

export const ALLOWED_CITIES = [
  'Dubai',
  'Abu Dhabi',
  'Sharjah',
  'Ajman',
  'Ras Al Khaimah',
  'Fujairah',
  'Umm Al Quwain',
] as const;

export const createRequestSchema = z.object({
  title: z
    .string({ required_error: 'Title is required' })
    .trim()
    .min(5, 'Title must be at least 5 characters')
    .max(150, 'Title must be 150 characters or less'),
  category: z
    .string({ required_error: 'Category is required' })
    .trim()
    .min(2, 'Category is required')
    .max(60, 'Category must be 60 characters or less'),
  budgetAed: z.coerce
    .number({
      required_error: 'Budget in AED is required',
      invalid_type_error: 'Budget must be a valid number',
    })
    .int('Budget must be a whole number in AED')
    .min(50, 'Budget must be at least 50 AED')
    .max(1000000, 'Budget cannot exceed 1,000,000 AED'),
  city: z
    .string({ required_error: 'City is required' })
    .trim()
    .min(2, 'City is required')
    .max(60, 'City must be 60 characters or less'),
});

export type CreateRequestInput = z.infer<typeof createRequestSchema>;


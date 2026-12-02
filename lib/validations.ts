import { z } from 'zod';

export const SERVICES = ['Logo', 'Branding', 'Graphic Design', 'Web Design', 'App Design', 'Other'] as const;
export const BUDGETS = ['< $1k', '$1k – $3k', '$3k – $7k', '$7k – $15k', '$15k+'] as const;
export const TIMELINES = ['ASAP', '1 month', '2–3 months', 'Flexible'] as const;

export const step1 = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  email: z.string().trim().email('Please enter a valid email'),
});
export const step2 = z.object({
  services: z.array(z.enum(SERVICES)).min(1, 'Pick at least one'),
});
export const step3 = z.object({
  budget: z.enum(BUDGETS, { errorMap: () => ({ message: 'Choose a budget range' }) }),
  timeline: z.enum(TIMELINES, { errorMap: () => ({ message: 'Choose a timeline' }) }),
});
export const step4 = z.object({
  details: z.string().trim().min(10, 'Tell me a little more (10+ characters)').max(3000),
  link: z.union([z.literal(''), z.string().trim().url('Enter a valid URL')]).optional(),
});

export const contactSchema = step1.merge(step2).merge(step3).merge(step4).extend({
  website: z.string().max(0).optional(), // honeypot, must stay empty
});

export type ContactValues = z.infer<typeof contactSchema>;
export const stepSchemas = [step1, step2, step3, step4] as const;

import { z } from 'zod'

// One schema for the search form (Search.tsx) and the URL (Results.tsx).
// TODO(task 11): replace these plain strings with the rules of task 11:
// - from and to are trimmed, uppercased, and must match ^[A-Z]{1,4}$ (Raipur is R);
// - date is checked with z.iso.date() and is not before today;
// - a refine() so that from and to differ, with path: ['to'].
// Give every rule a message a passenger understands, such as
// "Pick two different stations".
export const searchSchema = z.object({
  from: z.string(),
  to: z.string(),
  date: z.string(),
})

export type SearchValues = z.infer<typeof searchSchema>

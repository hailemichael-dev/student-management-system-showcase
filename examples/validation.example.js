// Sanitized illustration of strict request validation using Zod.
// Demonstrates the pattern used across the API without exposing production schemas or secrets.
import { z } from 'zod';

const quizCodeSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^[A-Z0-9][A-Z0-9_-]{1,59}$/, 'Use letters, numbers, hyphens, or underscores.');

const matchingPairSchema = z.strictObject({
  id: z.string().trim().min(1).max(64),
  left: z.string().trim().min(1).max(300),
  right: z.string().trim().min(1).max(300),
  marks: z.coerce.number().positive('Pair marks must be greater than zero.'),
});

export const createQuizExampleSchema = z
  .strictObject({
    title: z.string().trim().min(3).max(160),
    publicCode: quizCodeSchema.optional(),
    durationMinutes: z.coerce.number().int().min(1).max(360),
    passMarks: z.coerce.number().min(0),
    strictSecurity: z.boolean().default(true),
    matchingQuestionExample: z
      .strictObject({
        type: z.literal('matching'),
        text: z.string().trim().min(1),
        matchingPairs: z.array(matchingPairSchema).min(2).max(20),
      })
      .optional(),
  })
  .superRefine((data, ctx) => {
    if (data.matchingQuestionExample) {
      const total = data.matchingQuestionExample.matchingPairs.reduce((sum, p) => sum + p.marks, 0);
      if (data.passMarks > total) {
        ctx.addIssue({
          code: 'custom',
          path: ['passMarks'],
          message: 'Pass mark cannot exceed total question marks.',
        });
      }
    }
  });

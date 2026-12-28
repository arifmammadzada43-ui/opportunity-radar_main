// Shape of the optional findings written by Claude Code (see README).
import { z } from 'zod';
import { TOPICS } from './guide/legal.js';
import { MAX_POINTS } from './score.js';
import { INDUSTRY_OF } from './taxonomy.js';

const text = z.string().trim().min(1);
const criterion = (key) => z.object({ points: z.number().int().min(0).max(MAX_POINTS[key]), reason: text });

// "How to start" plan. Without it the dashboard shows a general template and says permits were not researched.
const StartGuide = z.object({
  kind: z.enum(['trade', 'freelance_possible']),                    // likely German classification
  clients: z.enum(['consumers', 'businesses', 'mixed']),
  topics: z.array(z.enum(Object.keys(TOPICS))),                     // researched legal topics, see src/guide/legal.js
  monthly: z.tuple([z.number().int().min(0), z.number().int().min(0)]).refine(([a, b]) => a <= b),
  monthly_notes: text,
  steps: z.array(text).min(3), needs: z.array(text).min(1), find: z.array(text).min(1), first: text, test: text,
  weeks: z.array(text).length(4),                                   // weeks 1 to 4
  growth: z.array(text).length(3),                                  // days 31-45, 46-60, 61-90
});

export const FindingsSchema = z.object({
  opportunities: z.array(z.object({
    name: text, description: text, problem: text, target_customers: text, industry: text,
    sub: z.enum([...INDUSTRY_OF.keys()]).optional(),                // subcategory id from taxonomy.js, sets the industry
    countries: z.array(text).min(1),
    why_now: text,
    evidence: z.array(z.object({ source_id: z.number().int(), quote: text })),
    competitors: z.array(text),
    capital_min_eur: z.number().int().min(0),
    capital_max_eur: z.number().int().min(0),
    capital_notes: text,
    revenue_model: text,
    difficulty: z.enum(['Easy', 'Medium', 'Hard']),
    risks: z.array(text).min(1),
    start_guide: StartGuide.optional(),
    scores: z.object({
      market_demand: criterion('market_demand'),
      competition_gap: criterion('competition_gap'),
      profit_potential: criterion('profit_potential'),
      scalability: criterion('scalability'),
      future_relevance: criterion('future_relevance'),
    }),
  })),
});

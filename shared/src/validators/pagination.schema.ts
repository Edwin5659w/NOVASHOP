import { z } from 'zod';
import { PAGINATION_DEFAULTS } from '../constants/pagination';

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(PAGINATION_DEFAULTS.PAGE),
  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(PAGINATION_DEFAULTS.MAX_LIMIT)
    .default(PAGINATION_DEFAULTS.LIMIT),
  sort: z.string().optional().default(PAGINATION_DEFAULTS.SORT),
  order: z.enum(['asc', 'desc']).optional().default(PAGINATION_DEFAULTS.ORDER),
  search: z.string().trim().optional(),
  filters: z.record(z.union([z.string(), z.number(), z.boolean(), z.array(z.string())])).optional(),
});

export type PaginationSchemaInput = z.infer<typeof paginationSchema>;

import { z } from "zod";

export const paginationSchema = z.object({
  page: z
    .number({
      error: "Page is required",
    })
    .int("Page must be an integer")
    .positive("Page must be positive")
    .default(1),
  limit: z
    .number({
      error: "Limit is required",
    })
    .int("Limit must be an integer")
    .positive("Limit must be positive")
    .default(10),

  orderBy: z.string().default("createdAt"),
  order: z.enum(["asc", "desc"]).default("desc"),
});

export type PaginationDto = z.infer<typeof paginationSchema>;

import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const projects = defineCollection({
    loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            subtitle: z.string(),
            url: z.url().optional(),
            icon: image().optional(),
            tags: z.array(z.string()).default([]),
            // Ascending; lower shows first.
            order: z.number(),
        }),
});

const jobs = defineCollection({
    loader: glob({ pattern: "*.md", base: "./src/content/jobs" }),
    schema: z.object({
        company: z.string(),
        years: z.string(),
        // Current position first; earlier ones are shown struck through.
        positions: z.array(z.string()).min(1),
        tags: z.array(z.string()).default([]),
        order: z.number(),
    }),
});

export const collections = { projects, jobs };

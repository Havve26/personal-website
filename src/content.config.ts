import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
    loader: glob({
        pattern: '**/*.md',
        base: './src/content/projects',
    }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.date(),
        status: z.enum(['planned', 'active', 'completed']),
        tags: z.array(z.string()).default([]),
    }),
});

const notes = defineCollection({
    loader: glob({
        pattern: '**/*.md',
        base: './src/content/notes',
    }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.date(),
        tags: z.array(z.string()).default([]),
    }),
});

export const collections = {
    projects,
    notes,
};
import { defineCollection, z } from "astro:content";

const books = defineCollection({
    schema: z.object({
        title: z.string(),
        author: z.string(),
        img: z.string().url(),
        readtime: z.number(),
        description: z.string(),
        buy: z.object({
            peru: z.string().url(),
            argentina: z.string().url(),
        }),
    }),
});

export const collections = { books };
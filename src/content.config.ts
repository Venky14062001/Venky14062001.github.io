// Defines the shape of every content file. If you make a typo in a
// field name, the build will tell you which file and which field.
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse } from 'yaml';

// Lets the YAML files be plain lists (no ids needed). Items keep file order.
const list = (path: string) =>
  file(path, {
    parser: (text) =>
      (parse(text) ?? []).map((item: object, i: number) => ({ id: String(i).padStart(3, '0'), ...item })),
  });

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    // system = deployed engineering, paper = paper or preprint, project = everything else
    kind: z.enum(['system', 'paper', 'project']),
    summary: z.string(),
    period: z.coerce.string(), // free text, e.g. "2024 – present"
    org: z.string().optional(),
    status: z.string().optional(), // e.g. "Deployed", "Preprint in preparation"
    authors: z.string().optional(), // for papers; your name is bolded automatically
    venue: z.string().optional(), // for papers, e.g. "arXiv 2023"
    image: z.string().optional(), // path under /public, e.g. /media/port.gif
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    featured: z.boolean().default(false), // show on the home page
    order: z.number().default(100), // smaller numbers come first
    placeholder: z.boolean().default(false),
    hasPage: z.boolean().default(true), // false = no case-study page, row only
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    draft: z.boolean().default(false), // drafts are never published
  }),
});

const news = defineCollection({
  loader: list('./src/content/news.yaml'),
  schema: z.object({
    date: z.coerce.string(), // "2026-11" or "2026-11-16"
    text: z.string(), // markdown links allowed: [label](url)
    placeholder: z.boolean().default(false),
  }),
});

const journey = defineCollection({
  loader: list('./src/content/journey.yaml'),
  schema: z.object({
    when: z.coerce.string(),
    org: z.string(),
    role: z.string(),
    note: z.string(),
    placeholder: z.boolean().default(false),
  }),
});

const beliefs = defineCollection({
  loader: list('./src/content/beliefs.yaml'),
  schema: z.object({
    claim: z.string(),
    detail: z.string(),
    placeholder: z.boolean().default(false),
  }),
});

const recognition = defineCollection({
  loader: list('./src/content/recognition.yaml'),
  schema: z.object({
    quote: z.string(),
    name: z.string(),
    title: z.string(),
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { work, writing, news, journey, beliefs, recognition };

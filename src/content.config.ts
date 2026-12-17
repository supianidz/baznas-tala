import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { NEWS_CATEGORY_KEYS, PROGRAM_CATEGORY_KEYS } from './lib/categories';

const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug hanya boleh huruf kecil, angka, dan tanda hubung.');

// Images are stored in /public/uploads and referenced by their public path.
const imagePath = z.string().regex(/^\/uploads\/.+\.(?:webp|jpe?g|png|avif|svg)$/i, 'Gambar harus berada di /uploads.');

const shared = {
  title: z.string().min(5).max(120),
  slug,
  image: imagePath,
  imageAlt: z.string().min(3).max(160),
  summary: z.string().min(20).max(220),
  published: z.boolean().default(true),
  sample: z.boolean().default(false),
};

const berita = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/berita' }),
  schema: z.object({
    ...shared,
    date: z.coerce.date(),
    category: z.enum(NEWS_CATEGORY_KEYS),
  }),
});

const program = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/program' }),
  schema: z.object({
    ...shared,
    category: z.enum(PROGRAM_CATEGORY_KEYS),
    order: z.number().int().min(1).max(999),
  }),
});

export const collections = { berita, program };

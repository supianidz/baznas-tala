import { getCollection, type CollectionEntry } from 'astro:content';
import { PROGRAM_CATEGORIES, NEWS_CATEGORIES } from './categories';

export type NewsEntry = CollectionEntry<'berita'>;
export type ProgramEntry = CollectionEntry<'program'>;

export const NEWS_PAGE_SIZE = 9;

function assertUniqueSlugs(entries: { id: string; data: { slug: string } }[], collection: string) {
  const seen = new Map<string, string>();
  for (const entry of entries) {
    const other = seen.get(entry.data.slug);
    if (other) {
      throw new Error(`Slug "${entry.data.slug}" dipakai dua kali di ${collection}: ${other} dan ${entry.id}.`);
    }
    seen.set(entry.data.slug, entry.id);
  }
}

/** Published news, newest first. */
export async function getNews(): Promise<NewsEntry[]> {
  const entries = await getCollection('berita');
  assertUniqueSlugs(entries, 'berita');
  return entries
    .filter((entry) => entry.data.published)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Published programs, by display order then title. */
export async function getPrograms(): Promise<ProgramEntry[]> {
  const entries = await getCollection('program');
  assertUniqueSlugs(entries, 'program');
  return entries
    .filter((entry) => entry.data.published)
    .sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title, 'id'));
}

export function programCategory(entry: ProgramEntry) {
  return PROGRAM_CATEGORIES[entry.data.category];
}

export function newsCategory(entry: NewsEntry) {
  return NEWS_CATEGORIES[entry.data.category];
}

const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Asia/Makassar',
});

export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

import { z } from 'astro/zod';
import siteJson from '@/data/site.json';
import donationJson from '@/data/donation.json';
import profileJson from '@/data/profile.json';
import zakatJson from '@/data/zakat.json';

/**
 * Website settings are edited through the CMS (collection "Pengaturan website").
 * They are validated at build time so a broken edit fails the build instead of
 * publishing a broken page.
 */

const uploadPath = z.string().regex(/^\/uploads\/.+\.(?:webp|jpe?g|png|avif|svg)$/i);
const optionalUrl = z.union([z.literal(''), z.url()]);

/**
 * Google Maps embed address. Admins may paste either the address or the whole
 * <iframe> code from Google Maps (Share > Embed a map); only the src is kept.
 * Only Google Maps embeds are accepted, so the page never frames another site.
 */
const mapsEmbedUrl = z.preprocess(
  (value) => {
    if (typeof value !== 'string') return value;
    const src = value.match(/src=["']([^"']+)["']/i)?.[1] ?? value;
    return src.trim().replace(/&amp;/g, '&');
  },
  z.union([
    z.literal(''),
    z
      .url()
      .refine(
        (url) =>
          /^https:\/\/(?:www\.)?google\.com\/maps\/embed\?/.test(url) ||
          /^https:\/\/(?:www\.|maps\.)?google\.com\/maps\?.*\boutput=embed\b/.test(url),
        'Isi dengan alamat embed Google Maps (dari Bagikan > Sematkan peta).',
      ),
  ]),
);

const siteSchema = z.object({
  orgName: z.string().min(3),
  shortName: z.string().min(3),
  tagline: z.string().min(3),
  description: z.string().min(20).max(200),
  heroTitle: z.string().min(10).max(120),
  heroDescription: z.string().min(20).max(300),
  logo: uploadPath,
  address: z.string().min(5),
  mapsUrl: z.url(),
  mapsEmbedUrl: mapsEmbedUrl.optional().default(''),
  phone: z.string().min(5),
  whatsapp: z.string().regex(/^62\d{8,13}$/, 'Nomor WhatsApp harus diawali 62, tanpa spasi atau tanda +.'),
  email: z.string().min(5),
  serviceHours: z.string().min(5),
  social: z.object({
    facebook: optionalUrl,
    instagram: optionalUrl,
    youtube: optionalUrl,
    tiktok: optionalUrl,
    x: optionalUrl,
  }),
  previewBanner: z.boolean(),
});

const donationSchema = z.object({
  accounts: z
    .array(
      z.object({
        bank: z.string().min(2),
        number: z.string().regex(/^[0-9 -]{5,30}$/, 'Nomor rekening hanya boleh angka, spasi, atau tanda hubung.'),
        holder: z.string().min(3),
        purpose: z.string().min(3),
      }),
    )
    .min(1),
  qrisImage: uploadPath,
  qrisCaption: z.string().min(3),
  note: z.string(),
});

const profileSchema = z.object({
  about: z.array(z.string().min(10)).min(1),
  vision: z.string().min(5),
  missions: z.array(z.string().min(5)).min(1),
  leaders: z.array(
    z.object({
      name: z.string().min(3),
      position: z.string().min(3),
      photo: uploadPath,
    }),
  ),
});

// Empty number fields in the CMS may be saved as null or "", both mean "not set".
const optionalNumber = z.preprocess(
  (value) => (value === '' || value === null ? undefined : value),
  z.number().positive().optional(),
);

const zakatSchema = z.object({
  enabled: z.boolean(),
  sample: z.boolean(),
  rate: z.preprocess(
    (value) => (value === '' || value === null ? undefined : value),
    z.number().positive().max(100).optional(),
  ),
  nisabGoldGrams: optionalNumber,
  goldPrice: optionalNumber,
  goldPriceDate: z.string().optional().default(''),
});

function parse<T extends z.ZodType>(schema: T, data: unknown, file: string): z.infer<T> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Pengaturan tidak valid di ${file}:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

export const site = parse(siteSchema, siteJson, 'src/data/site.json');
export const donation = parse(donationSchema, donationJson, 'src/data/donation.json');
export const profile = parse(profileSchema, profileJson, 'src/data/profile.json');
export const zakat = parse(zakatSchema, zakatJson, 'src/data/zakat.json');

/** Text written as "[...]" is a placeholder that still has to be replaced. */
export function isPlaceholder(value: string): boolean {
  return /^\[.*\]$/s.test(value.trim());
}

const PLACEHOLDER_WHATSAPP = /^6280+$/;

export function whatsappDisplay(number = site.whatsapp): string {
  if (PLACEHOLDER_WHATSAPP.test(number)) return '[Nomor WhatsApp admin]';
  const local = `0${number.slice(2)}`;
  return local.replace(/^(\d{4})(\d{4})(\d+)$/, '$1-$2-$3');
}

export function whatsappLink(message?: string, number = site.whatsapp): string {
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function isEmail(value: string): boolean {
  return z.email().safeParse(value).success;
}

/** Digits only, for `tel:` links. Returns null for placeholders. */
export function telHref(value: string): string | null {
  if (isPlaceholder(value)) return null;
  const digits = value.replace(/[^\d+]/g, '');
  return digits.length >= 6 ? `tel:${digits}` : null;
}

export const SOCIAL_LABELS = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  youtube: 'YouTube',
  tiktok: 'TikTok',
  x: 'X',
} as const;

export type SocialKey = keyof typeof SOCIAL_LABELS;

export function socialLinks() {
  return (Object.keys(SOCIAL_LABELS) as SocialKey[])
    .filter((key) => site.social[key])
    .map((key) => ({ key, label: SOCIAL_LABELS[key], url: site.social[key] }));
}

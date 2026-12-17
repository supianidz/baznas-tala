/**
 * Fixed category lists. The keys are stored in content files and used in URLs,
 * so they must stay in sync with `public/admin/config.yml`.
 */

export const PROGRAM_CATEGORIES = {
  pendidikan: {
    label: 'Pendidikan',
    description: 'Dukungan pendidikan bagi mustahik, dari biaya sekolah hingga perlengkapan belajar.',
    icon: 'GraduationCap',
  },
  kesehatan: {
    label: 'Kesehatan',
    description: 'Bantuan layanan dan biaya kesehatan bagi mustahik yang membutuhkan.',
    icon: 'HeartPulse',
  },
  ekonomi: {
    label: 'Ekonomi',
    description: 'Pemberdayaan usaha mustahik agar lebih mandiri secara ekonomi.',
    icon: 'Store',
  },
  kemanusiaan: {
    label: 'Kemanusiaan',
    description: 'Bantuan darurat dan kebutuhan dasar bagi warga yang terdampak musibah.',
    icon: 'HandHeart',
  },
  dakwah: {
    label: 'Dakwah',
    description: 'Dukungan kegiatan dakwah, pembinaan, dan syiar keagamaan.',
    icon: 'BookOpen',
  },
} as const;

export type ProgramCategory = keyof typeof PROGRAM_CATEGORIES;
export const PROGRAM_CATEGORY_KEYS = Object.keys(PROGRAM_CATEGORIES) as [ProgramCategory, ...ProgramCategory[]];

export const NEWS_CATEGORIES = {
  kegiatan: { label: 'Kegiatan' },
  penyaluran: { label: 'Penyaluran' },
  pengumuman: { label: 'Pengumuman' },
  artikel: { label: 'Artikel' },
} as const;

export type NewsCategory = keyof typeof NEWS_CATEGORIES;
export const NEWS_CATEGORY_KEYS = Object.keys(NEWS_CATEGORIES) as [NewsCategory, ...NewsCategory[]];

/** Donation types offered in the WhatsApp confirmation message. */
export const DONATION_TYPES = ['Zakat', 'Infak', 'Sedekah'] as const;

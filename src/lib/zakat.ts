/**
 * Zakat calculator logic, shared by the page and its browser script.
 * Rate, nisab and gold price come from the CMS (src/data/zakat.json); any of
 * them may be missing, and the result then says what could not be checked.
 */

export const ZAKAT_PATH = '/kalkulator-zakat';

export type ZakatType = 'penghasilan' | 'maal' | 'emas';

export interface ZakatConfig {
  /** Percentage, e.g. 2.5. */
  rate: number | null;
  /** Nisab per year, in grams of gold. */
  nisabGoldGrams: number | null;
  /** Reference gold price per gram from the CMS, in rupiah. */
  goldPrice: number | null;
}

export interface ZakatInput {
  /** Gold price per gram typed on the page (prefilled from the CMS). */
  goldPrice: number;
  /** Monthly income, for zakat penghasilan. */
  income: number;
  /** Total wealth before debts, for zakat maal. */
  assets: number;
  /** Debts due, subtracted from wealth for zakat maal. */
  debts: number;
  /** Stored gold in grams, for zakat emas. */
  goldGrams: number;
}

export interface ZakatResult {
  /** Income or net wealth in rupiah, or grams for zakat emas. */
  total: number;
  /** Nisab in the same unit as `total`, or null when it cannot be worked out. */
  nisab: number | null;
  /** Estimated zakat in rupiah, or null when it cannot be worked out. */
  amount: number | null;
  /** Estimated zakat in grams, for zakat emas only. */
  zakatGrams: number | null;
  /** One plain sentence describing the result. */
  message: string;
}

const MESSAGES = {
  empty: 'Isi angka di formulir untuk melihat perkiraan zakat.',
  noRate: 'Tarif zakat belum diisi oleh admin website, jadi perkiraan belum bisa dihitung.',
  noNisab: 'Nisab belum ditetapkan di website, jadi perkiraan ini dihitung tanpa mengecek nisab.',
  noPrice: 'Isi harga emas per gram untuk mengecek apakah harta Anda sudah mencapai nisab.',
  noPriceGold: 'Isi harga emas per gram untuk melihat nilai zakat dalam rupiah.',
  below: 'Belum mencapai nisab, jadi zakat belum wajib. Anda tetap bisa berinfak atau bersedekah.',
  reached: 'Sudah mencapai nisab. Silakan tunaikan zakat Anda.',
};

export function calculateZakat(type: ZakatType, config: ZakatConfig, input: ZakatInput): ZakatResult {
  const rate = config.rate && config.rate > 0 ? config.rate / 100 : null;
  const nisabGrams = config.nisabGoldGrams && config.nisabGoldGrams > 0 ? config.nisabGoldGrams : null;
  const price = input.goldPrice > 0 ? input.goldPrice : null;

  if (type === 'emas') {
    const total = Math.max(0, input.goldGrams);
    const nisab = nisabGrams;
    if (total === 0) return { total, nisab, amount: null, zakatGrams: null, message: MESSAGES.empty };
    if (rate === null) return { total, nisab, amount: null, zakatGrams: null, message: MESSAGES.noRate };
    if (nisab !== null && total < nisab) return { total, nisab, amount: 0, zakatGrams: 0, message: MESSAGES.below };

    const zakatGrams = total * rate;
    const amount = price === null ? null : zakatGrams * price;
    const message = nisab === null ? MESSAGES.noNisab : price === null ? MESSAGES.noPriceGold : MESSAGES.reached;
    return { total, nisab, amount, zakatGrams, message };
  }

  const total = type === 'penghasilan' ? Math.max(0, input.income) : Math.max(0, input.assets - input.debts);
  // Zakat penghasilan is paid monthly, so its yearly nisab is spread over 12 months.
  const months = type === 'penghasilan' ? 12 : 1;
  const nisab = nisabGrams !== null && price !== null ? (nisabGrams * price) / months : null;

  if (total === 0) return { total, nisab, amount: null, zakatGrams: null, message: MESSAGES.empty };
  if (rate === null) return { total, nisab, amount: null, zakatGrams: null, message: MESSAGES.noRate };
  if (nisab !== null && total < nisab) return { total, nisab, amount: 0, zakatGrams: null, message: MESSAGES.below };

  const message = nisab !== null ? MESSAGES.reached : nisabGrams === null ? MESSAGES.noNisab : MESSAGES.noPrice;
  return { total, nisab, amount: total * rate, zakatGrams: null, message };
}

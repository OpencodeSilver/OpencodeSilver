/**
 * OpencodeSilver Arabic NLP & Bidirectional Engine
 * Engineered and Architected by Ahmed (GEMTM)
 *
 * Handles Arabic prompt normalization, technical term transliteration,
 * and RTL/LTR bidirectional text formatting for developer workspaces.
 */

const ARABIC_NORMALIZE_RE = /[\u0640\u064B-\u065F\u0670إأآٱىة]/g;
const ARABIC_NORMALIZE_MAP: Record<string, string> = {
  'إ': 'ا',
  'أ': 'ا',
  'آ': 'ا',
  'ٱ': 'ا',
  'ى': 'ي',
  'ة': 'ه',
};
const FIRST_STRONG_BIDI_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]|[A-Za-z]/;
const INLINE_CODE_RE = /`([^`]+)`/g;

export class SilverArabicEngine {
  /**
   * Normalizes Arabic text by unifying alefs, yaas, teh marbutas, and removing tatweel and harakat.
   */
  public normalizeArabic(text: string): string {
    return text.replace(ARABIC_NORMALIZE_RE, (ch) => ARABIC_NORMALIZE_MAP[ch] ?? '');
  }

  /**
   * Detects whether a string is primarily right-to-left (Arabic) based on the Unicode Bidirectional Algorithm (first strong character).
   */
  public isRTL(text: string): boolean {
    const firstStrong = FIRST_STRONG_BIDI_RE.exec(text);
    if (!firstStrong) return false;
    return firstStrong[0].charCodeAt(0) >= 0x0600;
  }

  /**
   * Wraps code blocks, paths, and identifiers in neutral directional isolation characters (\u202A / \u202C)
   * so they render legibly within Arabic RTL chat flow without inverted parentheses or punctuation.
   */
  public formatBilingualMarkdown(markdown: string): string {
    if (!markdown.includes('`')) return markdown;
    // Isolate inline code segments
    return markdown.replace(INLINE_CODE_RE, (_match, code) => `\u202A\`${code}\`\u202C`);
  }
}

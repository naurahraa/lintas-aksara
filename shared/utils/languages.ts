export const LANGUAGES = {
  inggris: { name: 'Inggris', glyph: 'A' },
  jepang: { name: 'Jepang', glyph: 'あ' },
  korea: { name: 'Korea', glyph: '가' },
} as const

export type Language = keyof typeof LANGUAGES
export type Level = 1 | 2 | 3

export const LANGUAGE_IDS = Object.keys(LANGUAGES) as Language[]
export const LEVELS: Level[] = [1, 2, 3]

export const courseName = ({ language, level }: { language: Language; level: Level }) => `${LANGUAGES[language].name} ${level}`

export const isLanguage = (value: unknown): value is Language => LANGUAGE_IDS.includes(value as Language)

export const LEVEL_TOPICS: Record<Language, Record<Level, string>> = {
  inggris: {
    1: 'Perkenalan, kegiatan sehari-hari, dan kalimat sederhana.',
    2: 'Cerita tentang masa lalu, membandingkan, dan bertanya.',
    3: 'Diskusi, presentasi singkat, dan menulis email.',
  },
  jepang: {
    1: 'Hiragana, katakana, dan perkenalan.',
    2: 'Partikel, kata kerja, dan percakapan harian. Sekitar N5.',
    3: 'Kalimat yang lebih panjang dan kanji dasar. Sekitar N4.',
  },
  korea: {
    1: 'Hangeul, sapaan, dan perkenalan.',
    2: 'Partikel, waktu, dan percakapan harian. Sekitar TOPIK 1.',
    3: 'Bercerita, memberi alasan, dan bentuk sopan. Sekitar TOPIK 2.',
  },
}

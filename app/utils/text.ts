// Picks the right voice for screen readers and the right letter shapes for the browser.
export function detectLang(text: string): 'ja' | 'ko' | undefined {
  if (/[\u3040-\u30ff\u4e00-\u9fff]/.test(text)) return 'ja'
  if (/[\uac00-\ud7af]/.test(text)) return 'ko'
}

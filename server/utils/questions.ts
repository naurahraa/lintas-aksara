import type { Language } from '#shared/utils/languages'
import type { PlacementQuestion } from '#shared/types'

// The answers stay on the server. The browser only gets the questions.
interface Question extends PlacementQuestion {
  level: 1 | 2
  answer: string
}

export const QUESTIONS: Record<Language, Question[]> = {
  inggris: [
    { id: 'en1', level: 1, prompt: 'She ___ from Bandung.', options: ['are', 'is', 'am'], answer: 'is' },
    { id: 'en2', level: 1, prompt: 'They ___ coffee every morning.', options: ['drink', 'drinks', 'drinking'], answer: 'drink' },
    { id: 'en3', level: 1, prompt: '___ you live near here?', options: ['Are', 'Does', 'Do'], answer: 'Do' },
    { id: 'en4', level: 1, prompt: 'There ___ two books on the table.', options: ['is', 'are', 'be'], answer: 'are' },
    { id: 'en5', level: 2, prompt: 'I ___ to Yogyakarta last weekend.', options: ['go', 'have gone', 'went'], answer: 'went' },
    { id: 'en6', level: 2, prompt: 'This bag is ___ than that one.', options: ['cheaper', 'more cheap', 'cheap'], answer: 'cheaper' },
    { id: 'en7', level: 2, prompt: 'We ___ dinner when the phone rang.', options: ['are having', 'were having', 'have had'], answer: 'were having' },
    { id: 'en8', level: 2, prompt: "You ___ wear a helmet on a motorbike. It's the law.", options: ['might', 'would', 'must'], answer: 'must' },
  ],
  jepang: [
    { id: 'ja1', level: 1, prompt: 'さ', hint: 'Huruf ini dibaca apa?', options: ['ki', 'sa', 'chi'], answer: 'sa' },
    { id: 'ja2', level: 1, prompt: 'カメラ', hint: 'Apa artinya?', options: ['kamera', 'kereta', 'kemeja'], answer: 'kamera' },
    { id: 'ja3', level: 1, prompt: 'わたし ___ がくせいです。', hint: 'Saya pelajar.', options: ['を', 'に', 'は'], answer: 'は' },
    { id: 'ja4', level: 1, prompt: 'ありがとう', hint: 'Apa artinya?', options: ['selamat pagi', 'terima kasih', 'maaf'], answer: 'terima kasih' },
    { id: 'ja5', level: 2, prompt: 'まいあさ コーヒー ___ のみます。', hint: 'Tiap pagi saya minum kopi.', options: ['を', 'に', 'へ'], answer: 'を' },
    { id: 'ja6', level: 2, prompt: 'きのう えいがを ___。', hint: 'Kemarin saya menonton film.', options: ['みます', 'みて', 'みました'], answer: 'みました' },
    { id: 'ja7', level: 2, prompt: '7じ ___ おきます。', hint: 'Saya bangun jam 7.', options: ['を', 'に', 'へ'], answer: 'に' },
    { id: 'ja8', level: 2, prompt: 'このりんごは ___ です。', hint: 'Apel ini tidak mahal.', options: ['たかくない', 'たかいない', 'たかいじゃない'], answer: 'たかくない' },
  ],
  korea: [
    { id: 'ko1', level: 1, prompt: '가', hint: 'Huruf ini dibaca apa?', options: ['na', 'da', 'ga'], answer: 'ga' },
    { id: 'ko2', level: 1, prompt: '안녕하세요', hint: 'Apa artinya?', options: ['halo', 'terima kasih', 'maaf'], answer: 'halo' },
    { id: 'ko3', level: 1, prompt: '저는 학생___.', hint: 'Saya pelajar.', options: ['예요', '이에요', '있어요'], answer: '이에요' },
    { id: 'ko4', level: 1, prompt: '물', hint: 'Apa artinya?', options: ['nasi', 'buku', 'air'], answer: 'air' },
    { id: 'ko5', level: 2, prompt: '저는 커피___ 마셔요.', hint: 'Saya minum kopi.', options: ['를', '을', '에서'], answer: '를' },
    { id: 'ko6', level: 2, prompt: '어제 영화를 ___.', hint: 'Kemarin saya menonton film.', options: ['봐요', '봤어요', '볼 거예요'], answer: '봤어요' },
    { id: 'ko7', level: 2, prompt: '학교___ 가요.', hint: 'Saya pergi ke sekolah.', options: ['에서', '은', '에'], answer: '에' },
    { id: 'ko8', level: 2, prompt: '시간이 ___.', hint: 'Saya tidak punya waktu.', options: ['있어요', '없어요', '아니에요'], answer: '없어요' },
  ],
}

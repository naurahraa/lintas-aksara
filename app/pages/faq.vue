<script setup lang="ts">
useSeoMeta({
  title: 'Pertanyaan umum',
  description: 'Jawaban singkat soal level, harga, cara daftar, dan kelas di Lintas Aksara.',
})

const FAQS = [
  {
    question: 'Aku belum pernah belajar bahasanya. Mulai dari mana?',
    answer: 'Langsung pilih kelas Level 1. Kelas ini mulai dari dasar, jadi kamu tidak perlu ikut tes level.',
  },
  {
    question: 'Apakah tes level itu wajib?',
    answer:
      'Tidak. Tes level cuma membantu kalau kamu ragu harus mulai dari mana. Isinya 8 soal, sekitar 3 menit, dan hasilnya langsung keluar.',
  },
  {
    question: 'Harga kelasnya sudah termasuk apa saja?',
    answer: 'Harga yang tertulis berlaku untuk satu level selama 8 minggu, sudah termasuk buku.',
  },
  {
    question: 'Ada kelas online?',
    answer: 'Ada, untuk beberapa kelas Level 3. Di halaman Jadwal, tempatnya tertulis "Online".',
  },
  {
    question: 'Apa yang terjadi setelah aku mendaftar?',
    answer:
      'Kamu mendapat kode pendaftaran. Simpan kodenya, lalu masukkan di halaman Cek pendaftaran untuk melihat statusnya.',
  },
  {
    question: 'Kelas yang aku mau sudah penuh. Bagaimana?',
    answer:
      'Pilih jadwal lain di bahasa dan level yang sama. Kalau ada pendaftar yang batal, kursinya otomatis terbuka lagi di halaman Jadwal.',
  },
]
</script>

<template>
  <div class="container page">
    <div class="page-title">
      <h1>Pertanyaan umum</h1>
      <p class="lead">Klik pertanyaannya untuk melihat jawabannya.</p>
    </div>

    <ul class="list">
      <FaqItem v-for="faq in FAQS" :key="faq.question" :question="faq.question" :answer="faq.answer" />
    </ul>
  </div>
</template>

<style scoped>
.list {
  margin-top: clamp(1.5rem, 3vw, 2.25rem);
  max-width: 52rem;
}
</style>

<script setup lang="ts">
useSeoMeta({
  title: 'Tes level',
  description: 'Tes singkat 8 soal untuk tahu kamu cocok mulai dari level mana. Gratis dan tanpa akun.',
})
</script>

<template>
  <div class="container page">
    <div class="page-title">
      <h1>Mau tes bahasa apa?</h1>
      <p class="lead">Tesnya sekitar 3 menit. Hasilnya langsung keluar bersama kelas yang cocok, tanpa perlu buat akun.</p>
    </div>

    <ul class="choices">
      <li v-for="language in LANGUAGE_IDS" :key="language">
        <NuxtLink :to="`/tes/${language}`" :class="`tone-${language}`">
          <LanguageGlyph :language="language" />
          <span>
            <strong>Bahasa {{ LANGUAGES[language].name }}</strong>
            <span>8 soal</span>
          </span>
        </NuxtLink>
      </li>
    </ul>

    <p class="beginner">
      Belum pernah belajar sama sekali? Tidak perlu tes.
      <NuxtLink :to="{ path: '/jadwal', query: { level: 1 } }" class="link strong">Lihat kelas Level 1</NuxtLink>
    </p>
  </div>
</template>

<style scoped>
.choices {
  display: grid;
  gap: 0.75rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-block: clamp(1.75rem, 3vw, 2.75rem);
}

a[class^='tone'] {
  border-radius: var(--radius);
  display: flex;
  flex-direction: column;
  height: clamp(13rem, 25vw, 18.75rem);
  justify-content: space-between;
  padding: clamp(1.25rem, 2vw, 1.75rem);
  text-decoration: none;
}

.glyph {
  font-size: clamp(4.5rem, 10vw, 7.5rem);
}

strong {
  display: block;
  font-size: var(--h3);
  font-weight: 600;
}

a:hover strong {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.2em;
}

@media (max-width: 699px) {
  .choices {
    grid-template-columns: 1fr;
  }

  a[class^='tone'] {
    align-items: center;
    flex-direction: row;
    gap: 1.25rem;
    height: auto;
    justify-content: flex-start;
  }

  .glyph {
    font-size: 2.75rem;
    min-width: 2.75rem;
  }
}
</style>

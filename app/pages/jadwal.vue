<script setup lang="ts">
useSeoMeta({
  title: 'Pilih kelas',
  description: 'Semua kelas bahasa Inggris, Jepang, dan Korea, lengkap dengan jadwal, harga, dan sisa kursi.',
})

const { data: classes } = await useFetch('/api/classes', { default: () => [] })

const language = useQueryFilter('bahasa')
const level = useQueryFilter('level')

const shown = computed(() =>
  classes.value.filter(
    (course) =>
      (!language.value || course.language === language.value) && (!level.value || String(course.level) === level.value),
  ),
)
</script>

<template>
  <div class="container page">
    <div class="page-title">
      <h1>Pilih kelas</h1>
      <p class="lead">Harga untuk satu level selama 8 minggu, sudah termasuk buku.</p>
    </div>

    <div class="filters">
      <select v-model="language" class="select" aria-label="Bahasa">
        <option value="">Semua bahasa</option>
        <option v-for="id in LANGUAGE_IDS" :key="id" :value="id">{{ LANGUAGES[id].name }}</option>
      </select>
      <select v-model="level" class="select" aria-label="Level">
        <option value="">Semua level</option>
        <option v-for="number in LEVELS" :key="number" :value="String(number)">Level {{ number }}</option>
      </select>
      <p class="small muted" role="status">{{ shown.length }} kelas</p>
    </div>

    <h2 class="sr-only">Daftar kelas</h2>
    <ul v-if="shown.length">
      <ClassRow v-for="course in shown" :key="course.id" :course="course" />
    </ul>
    <p v-else class="notice">Tidak ada kelas dengan pilihan ini. Coba pilih bahasa atau level lain.</p>

    <p class="hint">
      Belum yakin levelnya?
      <NuxtLink to="/tes" class="link strong">Ikut tes level</NuxtLink>
    </p>
  </div>
</template>

<style scoped>
.filters {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.625rem;
  margin-block: clamp(1.5rem, 3vw, 2.25rem) 0.75rem;
}

.filters .select {
  width: 11.25rem;
}

.filters p {
  margin-left: 0.625rem;
}

.hint {
  margin-top: 1.75rem;
}

@media (max-width: 599px) {
  .filters .select {
    flex: 1;
    width: auto;
  }

  .filters p {
    flex-basis: 100%;
    margin-left: 0;
  }
}
</style>

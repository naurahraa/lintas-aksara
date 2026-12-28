<script setup lang="ts">
const route = useRoute()

const { data: result, error } = await useFetch(`/api/placement/results/${route.params.id}`)
if (!result.value) throw pageError(error.value)
const { language, level, score, total } = result.value

const { data: classes } = await useFetch('/api/classes', { default: () => [] })
const matches = computed(() => classes.value.filter((course) => course.language === language && course.level === level))
const otherLevels = LEVELS.filter((other) => other !== level)

const EXPLANATION: Record<Level, string> = {
  1: 'Beberapa materi Level 1 masih perlu dipelajari, jadi mulai dari sana supaya dasarnya kuat.',
  2: 'Materi Level 1 sudah kamu kuasai, tapi beberapa soal Level 2 masih perlu dipelajari.',
  3: 'Materi Level 1 dan Level 2 sudah kamu kuasai.',
}

useSeoMeta({ title: `Hasil tes: ${courseName({ language, level })}`, robots: 'noindex' })
</script>

<template>
  <div>
    <section :class="`tone-${language}`">
      <div class="container result">
        <LanguageGlyph :language="language" />
        <div class="page-title">
          <h1>Kamu cocok mulai di {{ courseName({ language, level }) }}</h1>
          <p>{{ score }} dari {{ total }} jawabanmu benar. {{ EXPLANATION[level] }}</p>
        </div>
      </div>
    </section>

    <div class="container matches">
      <h2>Kelas yang cocok</h2>
      <p class="muted">Materi Level {{ level }}: {{ LEVEL_TOPICS[language][level] }}</p>
      <ul>
        <ClassRow v-for="course in matches" :key="course.id" :course="course" />
      </ul>
      <p class="others">
        <span>Merasa hasilnya kurang pas?</span>
        <NuxtLink
          v-for="other in otherLevels"
          :key="other"
          :to="{ path: '/jadwal', query: { bahasa: language, level: other } }"
          class="link strong"
        >
          Lihat Level {{ other }}
        </NuxtLink>
        <NuxtLink :to="`/tes/${language}`" class="link strong">Ulangi tes</NuxtLink>
      </p>
    </div>
  </div>
</template>

<style scoped>
.result {
  align-items: center;
  display: flex;
  gap: clamp(1.25rem, 5vw, 4rem);
  padding-block: clamp(2rem, 5vw, 4rem);
}

.result .glyph {
  font-size: clamp(4.5rem, 12vw, 10.5rem);
}

.result p {
  font-size: var(--lead);
  line-height: 1.5;
}

.matches {
  padding-block: clamp(2.5rem, 5vw, 4.5rem) clamp(4rem, 8vw, 7rem);
}

.matches h2 {
  margin-bottom: 0.375rem;
}

ul {
  margin-block: 0.5rem 1.75rem;
}

.others {
  display: flex;
  flex-wrap: wrap;
  gap: 0.625rem 1.75rem;
}

@media (max-width: 599px) {
  .result {
    align-items: flex-start;
    flex-direction: column;
  }

  .others {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>

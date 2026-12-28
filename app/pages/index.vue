<script setup lang="ts">
useSeoMeta({
  title: 'Kelas bahasa Inggris, Jepang, dan Korea',
  description: 'Kelas kecil bahasa Inggris, Jepang, dan Korea dengan jadwal yang pasti. Ikut tes level 3 menit, lalu pilih kelasnya.',
})

const { data: classes } = await useFetch('/api/classes', { default: () => [] })

const firstDay = computed(() => {
  const [first] = classes.value.map((course) => course.startsOn).sort()
  return first ? formatDate(first) : ''
})
const countClasses = (language: Language) => classes.value.filter((course) => course.language === language).length

const STEPS = [
  { title: 'Ikut tes level', text: '8 soal, sekitar 3 menit. Kalau belum pernah belajar, langsung mulai dari Level 1.' },
  { title: 'Pilih kelas', text: 'Cari hari dan jam yang cocok. Sisa kursinya kelihatan di jadwal.' },
  { title: 'Isi data', text: 'Kamu dapat kode pendaftaran, lalu staf menghubungi lewat WhatsApp.' },
]
</script>

<template>
  <div>
    <section class="container hero">
      <div class="intro">
        <h1>Belajar bahasa di kelas kecil, dengan jadwal yang pasti.</h1>
        <p class="lead">
          Inggris, Jepang, dan Korea. Paling banyak 8 orang per kelas, dua kali seminggu atau tiap Sabtu.
          <template v-if="firstDay">Kelas berikutnya mulai {{ firstDay }}.</template>
        </p>
        <div class="actions">
          <NuxtLink to="/tes" class="button">Mulai tes level</NuxtLink>
          <NuxtLink to="/jadwal" class="button outline">Lihat jadwal</NuxtLink>
        </div>
      </div>
      <ul class="languages">
        <li v-for="language in LANGUAGE_IDS" :key="language">
          <NuxtLink :to="{ path: '/jadwal', query: { bahasa: language } }" :class="`tone-${language}`">
            <LanguageGlyph :language="language" />
            <span>
              <strong>{{ LANGUAGES[language].name }}</strong>
              <span class="small">{{ countClasses(language) }} kelas</span>
            </span>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <section class="container timetable" aria-labelledby="jadwal">
      <div class="page-title">
        <h2 id="jadwal">Jadwal kelas</h2>
        <p class="muted">Jadwal ini berlaku tiap minggu mulai {{ firstDay }}. Pilih satu kelas untuk lihat detailnya dan daftar.</p>
      </div>
      <WeeklyTimetable :classes="classes" />
    </section>

    <section class="how" aria-labelledby="cara">
      <div class="container">
        <h2 id="cara">Cara daftar</h2>
        <ol>
          <li v-for="(step, index) in STEPS" :key="step.title">
            <span class="number" aria-hidden="true">{{ index + 1 }}</span>
            <div>
              <h3>{{ step.title }}</h3>
              <p class="muted">{{ step.text }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <section class="container topics" aria-labelledby="materi">
      <h2 id="materi">Yang dipelajari di tiap level</h2>
      <div class="table">
        <div class="levels" aria-hidden="true">
          <span v-for="level in LEVELS" :key="level">Level {{ level }}</span>
        </div>
        <section v-for="language in LANGUAGE_IDS" :key="language">
          <h3 :class="`tone-${language}`">
            <LanguageGlyph :language="language" />
            {{ LANGUAGES[language].name }}
          </h3>
          <dl v-for="level in LEVELS" :key="level">
            <dt>Level {{ level }}</dt>
            <dd>{{ LEVEL_TOPICS[language][level] }}</dd>
          </dl>
        </section>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  align-items: center;
  display: grid;
  gap: 2rem clamp(2rem, 4vw, 3.5rem);
  grid-template-columns: minmax(0, 1fr) minmax(0, 31.5rem);
  padding-block: clamp(2rem, 5vw, 4.5rem) clamp(3.5rem, 6.5vw, 6rem);
}

.intro {
  display: grid;
  gap: clamp(1.375rem, 2vw, 1.75rem);
}

.hero h1 {
  font-size: var(--display);
  letter-spacing: -0.03em;
  line-height: 1.05;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.languages {
  display: grid;
  gap: 0.75rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.languages a {
  border-radius: var(--radius);
  display: flex;
  flex-direction: column;
  height: clamp(9.5rem, 25vw, 21.25rem);
  justify-content: space-between;
  padding: clamp(0.875rem, 1.4vw, 1.25rem);
  text-decoration: none;
}

.languages .glyph {
  font-size: clamp(3rem, 7.6vw, 7rem);
}

.languages strong {
  display: block;
  font-size: var(--h3);
  font-weight: 600;
  line-height: 1.3;
}

.languages a:hover strong {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.2em;
}

.timetable {
  display: grid;
  gap: clamp(1.25rem, 3vw, 2.25rem);
  padding-bottom: clamp(4rem, 8vw, 7rem);
}

.how {
  background: var(--surface);
  padding-block: clamp(3.5rem, 7vw, 6rem);
}

.how .container {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: minmax(0, 1fr) minmax(0, 47.5rem);
}

.how li {
  border-top: 1.5px solid var(--line);
  display: flex;
  gap: clamp(1.25rem, 3vw, 2.25rem);
  padding-block: 1.375rem;
}

.how h3 {
  margin-bottom: 0.25rem;
}

.number {
  font-size: var(--h3);
  font-weight: 600;
  line-height: 1.3;
}

.topics {
  display: grid;
  gap: clamp(2rem, 3vw, 2.5rem);
  padding-block: clamp(4rem, 8vw, 7rem);
}

/* Level names on the left, one column per language, and rows that line up. */
.table {
  column-gap: 0.75rem;
  display: grid;
  grid-template-columns: 7.5rem repeat(3, minmax(0, 1fr));
  grid-template-rows: auto repeat(3, auto);
}

.table section,
.levels {
  display: grid;
  grid-row: 1 / span 4;
  grid-template-rows: subgrid;
}

.table h3 {
  align-items: center;
  border-radius: var(--radius);
  display: flex;
  gap: 0.875rem;
  margin-bottom: 0.75rem;
  min-height: 60px;
  padding-inline: 1.25rem;
}

.table h3 .glyph {
  font-size: 1.5rem;
}

.levels span {
  border-top: 1.5px solid var(--line);
  font-weight: 600;
  padding-block: 1.25rem 2rem;
}

/* Leaves the first row empty, next to the language names. */
.levels::before {
  content: '';
}

.table dl {
  border-top: 1.5px solid var(--line);
  padding: 1.25rem 1rem 2rem 0;
}

.table dt {
  clip-path: inset(50%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  width: 1px;
}

@media (max-width: 959px) {
  .hero,
  .how .container {
    grid-template-columns: minmax(0, 1fr);
  }

  .languages a {
    height: clamp(9.5rem, 28vw, 14rem);
  }

  .table {
    display: grid;
    gap: 2rem;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: none;
  }

  .levels {
    display: none;
  }

  .table section {
    display: block;
    grid-row: auto;
  }

  .table h3 {
    margin-bottom: 0;
    min-height: 52px;
  }

  .table dl {
    border-bottom: 1.5px solid var(--line);
    border-top: 0;
    display: grid;
    gap: 1rem;
    grid-template-columns: 3.75rem 1fr;
    padding: 1rem 0;
  }

  .table dt {
    clip-path: none;
    font-weight: 600;
    height: auto;
    overflow: visible;
    position: static;
    width: auto;
  }
}

@media (max-width: 599px) {
  .actions .button {
    width: 100%;
  }

  .languages {
    gap: 0.5rem;
  }
}
</style>

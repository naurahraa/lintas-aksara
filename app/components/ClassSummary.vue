<script setup lang="ts">
import type { CourseClass } from '#shared/types'

defineProps<{ course: CourseClass }>()
</script>

<template>
  <section class="summary" aria-label="Kelas yang dipilih">
    <h2 :class="`tone-${course.language}`">
      <LanguageGlyph :language="course.language" />
      {{ courseName(course) }}
    </h2>
    <dl>
      <div>
        <dt>Jadwal</dt>
        <dd>{{ formatDays(course.days) }}, {{ course.startTime }} – {{ course.endTime }}</dd>
      </div>
      <div>
        <dt>Mulai</dt>
        <dd>{{ formatDate(course.startsOn) }}</dd>
      </div>
      <div>
        <dt>Pengajar</dt>
        <dd>{{ course.teacher }}</dd>
      </div>
      <div>
        <dt>Tempat</dt>
        <dd>{{ course.room }}</dd>
      </div>
      <div>
        <dt>Harga</dt>
        <dd>{{ formatRupiah(course.price) }}</dd>
      </div>
    </dl>
  </section>
</template>

<style scoped>
h2 {
  align-items: center;
  border-radius: var(--radius);
  display: flex;
  font-size: var(--h3);
  font-weight: 600;
  gap: 1rem;
  margin-bottom: 0.5rem;
  padding: 1rem 1.25rem;
}

.glyph {
  font-size: 2.25rem;
}

dl div {
  border-top: 1.5px solid var(--line);
  display: grid;
  gap: 1rem;
  grid-template-columns: 6.5rem 1fr;
  padding-block: 0.75rem;
}

dl div:first-child {
  border-top: 0;
}

dt {
  color: var(--muted);
  font-size: var(--small);
  line-height: 1.75;
}
</style>

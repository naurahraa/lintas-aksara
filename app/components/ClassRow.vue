<script setup lang="ts">
import type { CourseClass } from '#shared/types'

defineProps<{ course: CourseClass }>()
</script>

<template>
  <li class="row">
    <LanguageGlyph :language="course.language" tile />
    <h3>{{ courseName(course) }}</h3>
    <div class="details">
      <p>{{ formatDays(course.days) }}, {{ course.startTime }} – {{ course.endTime }}</p>
      <p class="small muted">{{ course.teacher }}, {{ course.room }}</p>
    </div>
    <div class="price">
      <p>
        <strong>{{ formatRupiah(course.price) }}</strong>
      </p>
      <p class="small muted">{{ course.seatsLeft > 0 ? `Sisa ${course.seatsLeft} kursi` : 'Penuh' }}</p>
    </div>
    <NuxtLink v-if="course.seatsLeft > 0" :to="`/daftar/${course.id}`" class="button outline">
      Daftar<span class="sr-only"> {{ courseName(course) }}, {{ formatDays(course.days) }}</span>
    </NuxtLink>
  </li>
</template>

<style scoped>
.row {
  align-items: center;
  border-bottom: 1.5px solid var(--line);
  column-gap: 1.25rem;
  display: grid;
  grid-template-columns: 52px 9rem 1fr 11rem 6rem;
  padding-block: 1.375rem;
}

strong {
  font-weight: 600;
}

@media (max-width: 859px) {
  .row {
    column-gap: 1rem;
    grid-template-columns: 52px 1fr auto;
    row-gap: 0.25rem;
  }

  .glyph {
    align-self: start;
    grid-row: 1 / span 2;
  }

  h3,
  .details {
    grid-column: 2 / -1;
  }

  .price {
    grid-column: 1 / 3;
    margin-top: 0.75rem;
  }

  .button {
    margin-top: 0.75rem;
  }
}
</style>

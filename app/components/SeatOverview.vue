<script setup lang="ts">
import type { CourseClass } from '#shared/types'

defineProps<{ classes: CourseClass[] }>()

const taken = (course: CourseClass) => course.capacity - course.seatsLeft
</script>

<template>
  <ul>
    <li v-for="course in classes" :key="course.id">
      <strong>{{ courseName(course) }}</strong>
      <span class="days muted">{{ formatDays(course.days) }}</span>
      <span class="bars" aria-hidden="true">
        <span v-for="seat in course.capacity" :key="seat" :class="seat <= taken(course) && `tone-${course.language}`" />
      </span>
      <span class="count">{{ course.seatsLeft === 0 ? 'Penuh' : `${taken(course)} dari ${course.capacity}` }}</span>
    </li>
  </ul>
</template>

<style scoped>
li {
  align-items: center;
  column-gap: 1.5rem;
  display: grid;
  grid-template-columns: 6.5rem 9.5rem 1fr 5rem;
  padding-block: 0.5rem;
}

strong {
  font-weight: 600;
}

.days,
.count {
  font-size: var(--small);
}

.count {
  font-weight: 600;
  text-align: right;
}

.bars {
  display: flex;
  gap: 4px;
}

.bars span {
  border-radius: 2px;
  flex: 1;
  height: 14px;
}

.bars span:not([class*='tone-']) {
  background: var(--line);
}

@media (max-width: 759px) {
  li {
    column-gap: 0.5rem;
    grid-template-columns: auto 1fr auto;
    padding-block: 0.75rem;
    row-gap: 0.5rem;
  }

  .bars {
    grid-column: 1 / -1;
    grid-row: 2;
  }
}
</style>

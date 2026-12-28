<script setup lang="ts">
import type { CourseClass } from '#shared/types'

const props = defineProps<{ classes: CourseClass[] }>()

const week = computed(() =>
  DAYS.map((name, index) => ({
    name,
    classes: props.classes
      .filter((course) => course.days.includes(index + 1))
      .sort((a, b) => a.startTime.localeCompare(b.startTime)),
  })),
)

// Phones show one day at a time.
const selectedDay = ref(0)
</script>

<template>
  <div>
    <div class="days" role="group" aria-label="Pilih hari">
      <button
        v-for="(day, index) in week"
        :key="day.name"
        type="button"
        :aria-pressed="selectedDay === index"
        @click="selectedDay = index"
      >
        {{ day.name.slice(0, 3) }}<span class="sr-only">{{ day.name.slice(3) }}</span>
      </button>
    </div>

    <div class="week">
      <section v-for="(day, index) in week" :key="day.name" :class="{ selected: selectedDay === index }">
        <h3>{{ day.name }}</h3>
        <ul>
          <li v-for="course in day.classes" :key="course.id">
            <NuxtLink v-if="course.seatsLeft > 0" :to="`/daftar/${course.id}`" class="block" :class="`tone-${course.language}`">
              <span>{{ course.startTime }} – {{ course.endTime }}</span>
              <strong>{{ courseName(course) }}</strong>
              <span>Sisa {{ course.seatsLeft }} kursi</span>
            </NuxtLink>
            <div v-else class="block full">
              <span>{{ course.startTime }} – {{ course.endTime }}</span>
              <strong>{{ courseName(course) }}</strong>
              <span>Penuh</span>
            </div>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style scoped>
.days {
  display: none;
}

.week {
  display: grid;
  gap: 2rem 0.75rem;
  grid-template-columns: repeat(6, minmax(0, 1fr));
}

h3 {
  border-bottom: 2px solid var(--ink);
  font-size: var(--body);
  margin-bottom: 0.5rem;
  padding-bottom: 0.625rem;
}

ul {
  display: grid;
  gap: 0.5rem;
}

.block {
  border-radius: var(--radius);
  display: grid;
  font-size: var(--small);
  line-height: 1.5;
  padding: 0.75rem 0.875rem;
  text-decoration: none;
}

.block strong {
  font-size: var(--body);
  font-weight: 600;
}

a.block:hover strong {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.2em;
}

.full {
  background: var(--surface);
  color: var(--muted);
}

@media (max-width: 1039px) {
  .week {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 759px) {
  .days {
    display: flex;
    margin-bottom: 1.25rem;
  }

  .days button {
    background: none;
    border: 0;
    border-bottom: 1.5px solid var(--line);
    color: var(--muted);
    flex: 1;
    min-height: 48px;
    padding: 0;
  }

  .days button[aria-pressed='true'] {
    border-bottom: 3px solid var(--ink);
    color: var(--ink);
    font-weight: 600;
  }

  .week {
    display: block;
  }

  .week section:not(.selected) {
    display: none;
  }

  /* The selected button above already shows the day. */
  h3 {
    clip-path: inset(50%);
    height: 1px;
    margin: 0;
    overflow: hidden;
    position: absolute;
    width: 1px;
  }
}
</style>

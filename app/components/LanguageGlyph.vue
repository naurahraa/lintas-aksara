<script setup lang="ts">
import type { Language } from '#shared/utils/languages'

// The first letter of each writing system, used as the sign for that language.
defineProps<{ language: Language; tile?: boolean }>()
</script>

<template>
  <span class="glyph" :class="tile && ['tile', `tone-${language}`]" aria-hidden="true">{{ LANGUAGES[language].glyph }}</span>
</template>

<style scoped>
.glyph {
  flex: none;
  font-weight: 700;
  line-height: 1;
}

.tile {
  border-radius: var(--radius);
  display: grid;
  font-size: 1.75rem;
  height: 52px;
  place-items: center;
  width: 52px;
}
</style>

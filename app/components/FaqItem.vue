<script setup lang="ts">
defineProps<{ question: string; answer: string }>()

const isOpen = ref(false)
const answerId = useId()
</script>

<template>
  <li class="item">
    <h2>
      <button type="button" :aria-expanded="isOpen" :aria-controls="answerId" @click="isOpen = !isOpen">
        {{ question }}
        <span aria-hidden="true">{{ isOpen ? '−' : '+' }}</span>
      </button>
    </h2>
    <div :id="answerId">
      <p v-if="isOpen">{{ answer }}</p>
    </div>
  </li>
</template>

<style scoped>
.item {
  border-bottom: 1.5px solid var(--line);
}

h2 {
  font-size: var(--h3);
  letter-spacing: -0.01em;
  line-height: 1.3;
}

button {
  align-items: center;
  background: none;
  border: 0;
  display: flex;
  font-weight: 600;
  gap: 1.5rem;
  justify-content: space-between;
  padding: 1.375rem 0;
  text-align: left;
  width: 100%;
}

button:hover {
  color: var(--muted);
}

button span {
  font-size: 1.75rem;
  font-weight: 400;
  line-height: 1;
}

p {
  max-width: 42rem;
  padding: 0 3rem 1.5rem 0;
}
</style>

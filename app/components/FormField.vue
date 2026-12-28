<script setup lang="ts">
defineOptions({ inheritAttrs: false })

const props = defineProps<{ label: string; name: string; hint?: string; error?: string; multiline?: boolean }>()
const value = defineModel<string>({ required: true })

const message = computed(() => props.error || props.hint)
</script>

<template>
  <div class="field">
    <label :for="name">{{ label }}</label>
    <component
      :is="multiline ? 'textarea' : 'input'"
      :id="name"
      :value="value"
      :name="name"
      :rows="multiline ? 3 : undefined"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="message ? `${name}-message` : undefined"
      v-bind="$attrs"
      @input="value = ($event.target as HTMLInputElement).value"
    />
    <p v-if="message" :id="`${name}-message`" :class="error ? 'error' : 'muted'">{{ message }}</p>
  </div>
</template>

<style scoped>
.field {
  display: grid;
  gap: 0.375rem;
}

label {
  font-size: var(--small);
  font-weight: 600;
}

input,
textarea {
  background: #fff;
  border: 1.5px solid #8b8e99;
  border-radius: var(--radius);
  min-height: 52px;
  padding: 0.75rem 1rem;
  resize: vertical;
  width: 100%;
}

[aria-invalid='true'] {
  border: 2.5px solid var(--ink);
  padding: calc(0.75rem - 1px) calc(1rem - 1px);
}

p {
  font-size: var(--small);
  line-height: 1.5;
}

.error {
  font-weight: 500;
}
</style>

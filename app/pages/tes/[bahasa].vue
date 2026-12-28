<script setup lang="ts">
definePageMeta({ layout: 'focus' })

const route = useRoute()
const language = String(route.params.bahasa)

const { data: questions, error: loadError } = await useFetch(`/api/placement/${language}`, { default: () => [] })
if (loadError.value) throw pageError(loadError.value)

useSeoMeta({ title: `Tes level bahasa ${LANGUAGES[language as Language].name}`, robots: 'noindex' })

const UNKNOWN = 'Belum tahu'
const position = ref(0)
const answers = ref<Record<string, string>>({})
const question = computed(() => questions.value[position.value]!)
const isLast = computed(() => position.value === questions.value.length - 1)

// English sentences have no script of their own to detect.
const langOf = (text: string) => detectLang(text) ?? (language === 'inggris' ? 'en' : undefined)

const heading = useTemplateRef('heading')
const problem = ref('')
const isSending = ref(false)

async function goTo(next: number) {
  problem.value = ''
  position.value = next
  await nextTick()
  heading.value?.focus()
}

async function submit() {
  if (!answers.value[question.value.id]) {
    problem.value = `Pilih satu jawaban, atau pilih "${UNKNOWN}".`
    return
  }
  if (!isLast.value) return goTo(position.value + 1)

  isSending.value = true
  try {
    const { id } = await $fetch(`/api/placement/${language}`, {
      method: 'POST',
      body: {
        answers: Object.fromEntries(
          Object.entries(answers.value).map(([id, answer]) => [id, answer === UNKNOWN ? null : answer]),
        ),
      },
    })
    await navigateTo(`/tes/hasil/${id}`)
  } catch {
    problem.value = 'Jawabanmu belum terkirim. Cek koneksi internet, lalu coba lagi.'
  } finally {
    isSending.value = false
  }
}
</script>

<template>
  <div class="container test">
    <div class="progress">
      <div class="bars" aria-hidden="true">
        <span v-for="(item, index) in questions" :key="item.id" :class="index <= position && `tone-${language}`" />
      </div>
      <p class="small muted">Soal {{ position + 1 }} dari {{ questions.length }}</p>
    </div>

    <form @submit.prevent="submit">
      <fieldset :aria-describedby="problem ? 'masalah' : undefined">
        <legend>
          <h1 ref="heading" tabindex="-1" :lang="langOf(question.prompt)">
            <template v-for="(part, index) in question.prompt.split('___')" :key="index">
              <template v-if="index"><span class="blank" aria-hidden="true" /><span class="sr-only" lang="id"> (kosong) </span></template>{{ part }}
            </template>
          </h1>
          <span v-if="question.hint" class="lead">{{ question.hint }}</span>
        </legend>

        <label v-for="option in [...question.options, UNKNOWN]" :key="option">
          <input v-model="answers[question.id]" type="radio" :name="question.id" :value="option" @change="problem = ''" />
          <span :lang="option === UNKNOWN ? undefined : langOf(option)">{{ option }}</span>
        </label>
      </fieldset>

      <p id="masalah" class="problem" role="alert">{{ problem }}</p>

      <div class="actions">
        <NuxtLink v-if="position === 0" to="/tes" class="link">Kembali</NuxtLink>
        <button v-else class="link" type="button" @click="goTo(position - 1)">Kembali</button>
        <button class="button" type="submit" :disabled="isSending">{{ isLast ? 'Lihat hasil' : 'Lanjut' }}</button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.test {
  max-width: calc(45rem + 2 * var(--gutter));
  padding-block: clamp(1rem, 4vw, 3.5rem) 4rem;
}

.progress {
  display: grid;
  gap: 0.75rem;
  margin-bottom: clamp(1.75rem, 3vw, 2.5rem);
}

.bars {
  display: flex;
  gap: 4px;
}

.bars span {
  flex: 1;
  height: 8px;
}

.bars span:not([class*='tone-']) {
  background: var(--line);
}

fieldset {
  border: 0;
  display: grid;
  gap: 0.625rem;
  min-width: 0;
  padding: 0;
}

legend {
  display: grid;
  gap: 0.5rem;
  margin-bottom: clamp(1.75rem, 3vw, 2.5rem);
  padding: 0;
}

h1 {
  font-size: clamp(1.6875rem, 1.2rem + 2vw, 2.75rem);
  letter-spacing: 0;
  line-height: 1.4;
}

.blank {
  border-bottom: 3px solid currentColor;
  display: inline-block;
  margin-inline: 0.15em;
  width: 2em;
}

label {
  align-items: center;
  border: 1.5px solid #8b8e99;
  border-radius: var(--radius);
  cursor: pointer;
  display: flex;
  font-size: var(--lead);
  gap: 0.875rem;
  min-height: 60px;
  padding: 0.875rem 1.375rem;
}

label:hover {
  background: var(--surface);
}

label:has(:checked) {
  font-weight: 600;
  outline: 2.5px solid var(--ink);
  outline-offset: -2.5px;
}

label:has(:focus-visible) {
  outline: 3px solid var(--focus);
  outline-offset: 2px;
}

input {
  accent-color: var(--ink);
  flex: none;
  height: 1.125rem;
  margin: 0;
  outline: none;
  width: 1.125rem;
}

.problem {
  font-weight: 500;
  min-height: 1.55em;
  padding-top: 0.75rem;
}

.actions {
  align-items: center;
  display: flex;
  justify-content: space-between;
  margin-top: 1rem;
}
</style>

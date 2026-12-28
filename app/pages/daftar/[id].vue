<script setup lang="ts">
import { z } from 'zod'
import type { FetchError } from 'ofetch'

const route = useRoute()

const { data: course, error, refresh } = await useFetch(`/api/classes/${route.params.id}`)
if (!course.value) throw pageError(error.value)

const title = `Daftar kelas ${courseName(course.value)}`
useSeoMeta({ title })

const form = reactive({ name: '', email: '', phone: '', goal: '' })
type Field = keyof typeof form
const errors = ref<Partial<Record<Field, string[]>>>({})
const problem = ref('')
const isSending = ref(false)
const formElement = useTemplateRef('formElement')

const validate = () => registrationSchema.safeParse({ ...form, classId: course.value!.id })

// While typing, only errors that are already on screen get checked again.
watch(form, () => {
  if (!Object.keys(errors.value).length) return
  const result = validate()
  const current: Partial<Record<Field, string[]>> = result.success ? {} : z.flattenError(result.error).fieldErrors
  errors.value = Object.fromEntries(
    Object.keys(errors.value)
      .filter((field) => current[field as Field])
      .map((field) => [field, current[field as Field]]),
  )
})

async function showErrors(fields: Partial<Record<Field, string[]>>) {
  errors.value = fields
  await nextTick()
  formElement.value?.querySelector<HTMLElement>('[aria-invalid]')?.focus()
}

async function submit() {
  problem.value = ''
  const result = validate()
  if (!result.success) return showErrors(z.flattenError(result.error).fieldErrors)

  isSending.value = true
  try {
    const { code } = await $fetch('/api/registrations', { method: 'POST', body: result.data })
    await navigateTo(`/pendaftaran/${code}`)
  } catch (caught) {
    const response = (caught as FetchError).data as { message?: string; data?: Partial<Record<Field, string[]>> } | undefined
    if (response?.data) await showErrors(response.data)
    else {
      problem.value = response?.message ?? 'Pendaftaranmu belum terkirim. Cek koneksi internet, lalu coba lagi.'
      // The class may have filled up in the meantime.
      await refresh()
    }
  } finally {
    isSending.value = false
  }
}
</script>

<template>
  <div v-if="course" class="container page">
    <div class="page-title">
      <h1>{{ title }}</h1>
      <p v-if="course.seatsLeft > 0" class="lead">Ini web contoh. Pakai data karangan saja, jangan data aslimu.</p>
    </div>

    <div class="columns">
      <ClassSummary :course="course" />

      <div v-if="course.seatsLeft === 0" class="full">
        <p class="notice" role="alert">{{ problem || 'Kelas ini sudah penuh.' }}</p>
        <NuxtLink :to="{ path: '/jadwal', query: { bahasa: course.language } }" class="button">
          Lihat kelas {{ LANGUAGES[course.language].name }} lain
        </NuxtLink>
      </div>

      <form v-else ref="formElement" novalidate @submit.prevent="submit">
        <FormField v-model="form.name" label="Nama lengkap" name="name" autocomplete="name" :error="errors.name?.[0]" />
        <FormField
          v-model="form.email"
          label="Email"
          name="email"
          type="email"
          autocomplete="email"
          :error="errors.email?.[0]"
        />
        <FormField
          v-model="form.phone"
          label="Nomor WhatsApp"
          name="phone"
          type="tel"
          autocomplete="tel"
          hint="Staf menghubungi lewat nomor ini. Contoh: 081200000001."
          :error="errors.phone?.[0]"
        />
        <FormField v-model="form.goal" label="Alasan belajar (boleh kosong)" name="goal" multiline :error="errors.goal?.[0]" />
        <p v-if="problem" class="notice" role="alert">{{ problem }}</p>
        <button class="button" type="submit" :disabled="isSending">
          {{ isSending ? 'Mengirim...' : 'Kirim pendaftaran' }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.columns {
  align-items: start;
  display: grid;
  gap: 2.25rem clamp(2rem, 8vw, 8.75rem);
  grid-template-columns: minmax(0, 1fr) minmax(0, 26.25rem);
  margin-top: clamp(1.75rem, 3vw, 2.75rem);
}

/* The class comes first in the code, for phones and screen readers. */
.summary {
  grid-column: 2;
  grid-row: 1;
}

form,
.full {
  display: grid;
  gap: 1.375rem;
  grid-column: 1;
  justify-items: start;
}

form > * {
  width: 100%;
}

form .button {
  width: auto;
}

@media (max-width: 859px) {
  .columns {
    grid-template-columns: minmax(0, 1fr);
  }

  .summary {
    grid-column: 1;
  }

  form .button {
    width: 100%;
  }
}
</style>

<script setup lang="ts">
import type { FetchError } from 'ofetch'

definePageMeta({
  middleware: () => {
    if (useUserSession().loggedIn.value) return navigateTo('/staf/pendaftar')
  },
})
useSeoMeta({ title: 'Halaman staf', robots: 'noindex' })

const { fetch: refreshSession } = useUserSession()
const password = ref('')
const problem = ref('')
const isSending = ref(false)

async function enter(send: () => Promise<unknown>) {
  problem.value = ''
  isSending.value = true
  try {
    await send()
    await refreshSession()
    await navigateTo('/staf/pendaftar')
  } catch (caught) {
    problem.value =
      (caught as FetchError).statusCode === 401
        ? 'Kata sandinya salah.'
        : 'Belum bisa masuk. Cek koneksi internet, lalu coba lagi.'
  } finally {
    isSending.value = false
  }
}

const enterAsStaff = () => {
  if (!password.value) return (problem.value = 'Isi kata sandinya dulu.')
  return enter(() => $fetch('/api/staff/login', { method: 'POST', body: { password: password.value } }))
}
const enterAsGuest = () => enter(() => $fetch('/api/staff/guest', { method: 'POST' }))
</script>

<template>
  <div class="container page">
    <div class="narrow">
      <h1>Halaman staf</h1>
      <form novalidate @submit.prevent="enterAsStaff">
        <FormField
          v-model="password"
          label="Kata sandi staf"
          name="password"
          type="password"
          autocomplete="current-password"
          :error="problem"
        />
        <button class="button" type="submit" :disabled="isSending">Masuk</button>
      </form>
      <section aria-labelledby="tamu">
        <h2 id="tamu">Cuma mau lihat-lihat?</h2>
        <p class="muted">Tamu bisa membuka semua data contoh, tapi perubahannya tidak disimpan.</p>
        <button class="button outline" type="button" :disabled="isSending" @click="enterAsGuest">Masuk sebagai tamu</button>
      </section>
    </div>
  </div>
</template>

<style scoped>
.narrow,
form,
section {
  display: grid;
  gap: 1.375rem;
}

.narrow {
  max-width: 30rem;
}

form,
section {
  justify-items: start;
}

.field {
  width: 100%;
}

section {
  border-top: 1.5px solid var(--line);
  gap: 0.75rem;
  padding-top: 1.5rem;
}

h2 {
  font-size: var(--h3);
  font-weight: 600;
}

.button.outline {
  margin-top: 0.25rem;
}
</style>

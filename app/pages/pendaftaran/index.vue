<script setup lang="ts">
import type { FetchError } from 'ofetch'

useSeoMeta({ title: 'Cek pendaftaran', description: 'Lihat status pendaftaranmu dengan kode pendaftaran.' })

const input = ref('')
const problem = ref('')
const isChecking = ref(false)

async function submit() {
  // "7kq2mx" and "la 7kq2mx" work too.
  const letters = input.value.toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^LA(?=.{6}$)/, '')
  if (letters.length !== 6) {
    problem.value = 'Kodenya terdiri dari LA dan 6 huruf atau angka, misalnya LA-7KQ2MX.'
    return
  }

  const code = `LA-${letters}`
  isChecking.value = true
  try {
    await $fetch(`/api/registrations/${code}`)
    await navigateTo(`/pendaftaran/${code}`)
  } catch (caught) {
    problem.value =
      (caught as FetchError).statusCode === 404
        ? 'Kode ini tidak ditemukan. Cek lagi huruf dan angkanya.'
        : 'Statusnya belum bisa dicek. Cek koneksi internet, lalu coba lagi.'
  } finally {
    isChecking.value = false
  }
}
</script>

<template>
  <div class="container page">
    <form novalidate @submit.prevent="submit">
      <h1>Cek pendaftaran</h1>
      <FormField
        v-model="input"
        label="Kode pendaftaran"
        name="code"
        autocomplete="off"
        autocapitalize="characters"
        spellcheck="false"
        hint="Kodenya muncul setelah kamu mendaftar, misalnya LA-7KQ2MX."
        :error="problem"
        @input="problem = ''"
      />
      <button class="button" type="submit" :disabled="isChecking">Cek status</button>
    </form>
  </div>
</template>

<style scoped>
form {
  display: grid;
  gap: 1.375rem;
  justify-items: start;
  max-width: 35rem;
}

.field {
  width: 100%;
}
</style>

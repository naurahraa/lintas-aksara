<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const isMissing = computed(() => props.error.statusCode === 404)
// Our own API sends a clear message in Indonesian. Nuxt's own 404 message is in English.
const heading = computed(() => {
  if (!isMissing.value) return 'Ada yang salah di server'
  return /tidak ditemukan/.test(props.error.message) ? props.error.message.replace(/\.$/, '') : 'Halaman ini tidak ada'
})

useHead({ title: heading })
</script>

<template>
  <NuxtLayout>
    <div class="container page">
      <div class="message">
        <h1>{{ heading }}</h1>
        <p class="lead">
          {{ isMissing ? 'Alamatnya mungkin salah ketik atau sudah tidak dipakai.' : 'Coba muat ulang halaman ini sebentar lagi.' }}
        </p>
        <button class="button" type="button" @click="clearError({ redirect: '/' })">Kembali ke beranda</button>
      </div>
    </div>
  </NuxtLayout>
</template>

<style scoped>
.message {
  display: grid;
  gap: 1.25rem;
  justify-items: start;
  max-width: 40rem;
}
</style>

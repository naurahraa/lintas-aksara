<script setup lang="ts">
const { siteUrl } = useRuntimeConfig().public

useSeoMeta({
  ogSiteName: 'Lintas Aksara',
  ogType: 'website',
  ogLocale: 'id_ID',
  ogImage: `${siteUrl}/og.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Lintas Aksara: kelas kecil bahasa Inggris, Jepang, dan Korea',
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <NuxtLoadingIndicator color="#17181c" :height="3" />
  <a class="skip-link" href="#isi">Langsung ke isi</a>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

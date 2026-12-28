<!-- For the placement test: no menu and no footer, so nothing pulls people away. -->
<template>
  <header class="container bar">
    <NuxtLink to="/" class="home" aria-label="Lintas Aksara, beranda"><AppLogo /></NuxtLink>
    <NuxtLink to="/tes" class="link">Keluar</NuxtLink>
  </header>
  <main id="isi">
    <slot />
  </main>
</template>

<style scoped>
.bar {
  align-items: center;
  display: flex;
  justify-content: space-between;
  min-height: clamp(4rem, 7vw, 5.25rem);
}

.home {
  text-decoration: none;
}
</style>

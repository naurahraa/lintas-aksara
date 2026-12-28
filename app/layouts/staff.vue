<script setup lang="ts">
const { user, clear } = useUserSession()

async function signOut() {
  await clear()
  await navigateTo('/staf')
}
</script>

<template>
  <header class="bar">
    <div class="container inner">
      <NuxtLink to="/" class="home" aria-label="Lintas Aksara, beranda"><AppLogo /></NuxtLink>
      <div class="account">
        <span class="role muted">{{ user?.role === 'staff' ? 'Masuk sebagai staf' : 'Masuk sebagai tamu' }}</span>
        <button class="link" type="button" @click="signOut">Keluar</button>
      </div>
    </div>
  </header>
  <main id="isi">
    <slot />
  </main>
</template>

<style scoped>
.bar {
  border-bottom: 1.5px solid var(--line);
}

.inner {
  align-items: center;
  display: flex;
  justify-content: space-between;
  min-height: clamp(4rem, 7vw, 5.25rem);
}

.home {
  text-decoration: none;
}

.account {
  display: flex;
  font-size: var(--small);
  gap: 1.75rem;
}

@media (max-width: 599px) {
  .role {
    display: none;
  }
}
</style>

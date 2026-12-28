<script setup lang="ts">
const isOpen = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => (isOpen.value = false))

const LINKS = [
  { to: '/jadwal', label: 'Jadwal' },
  { to: '/tes', label: 'Tes level' },
  { to: '/pendaftaran', label: 'Cek pendaftaran' },
  { to: '/faq', label: 'FAQ' },
]
</script>

<template>
  <header class="navbar" @keydown.esc="isOpen = false">
    <div class="container inner">
      <NuxtLink to="/" class="home" aria-label="Lintas Aksara, beranda"><AppLogo /></NuxtLink>

      <button class="toggle" type="button" :aria-expanded="isOpen" aria-controls="menu" @click="isOpen = !isOpen">
        <span class="sr-only">Menu</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <path :d="isOpen ? 'M6 6l12 12M18 6 6 18' : 'M4 8h16M4 16h16'" />
        </svg>
      </button>

      <nav id="menu" :class="{ open: isOpen }" aria-label="Utama">
        <NuxtLink v-for="link in LINKS" :key="link.to" :to="link.to" class="item">{{ link.label }}</NuxtLink>
        <NuxtLink to="/tes" class="button">Mulai tes</NuxtLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  background: #fff;
  position: relative;
  z-index: 10;
}

.inner {
  align-items: center;
  display: flex;
  justify-content: space-between;
  min-height: clamp(4rem, 7vw, 5.25rem);
}

.home,
.item {
  text-decoration: none;
}

nav {
  align-items: center;
  display: flex;
  font-size: var(--small);
  gap: 2.25rem;
}

.item:hover,
.item.router-link-active {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.4em;
}

.toggle {
  background: none;
  border: 0;
  display: none;
  height: 44px;
  margin-right: -10px;
  place-items: center;
  width: 44px;
}

@media (max-width: 759px) {
  .toggle {
    display: grid;
  }

  nav {
    background: #fff;
    border-bottom: 1.5px solid var(--line);
    display: none;
    font-size: 1.125rem;
    gap: 0;
    inset: 100% 0 auto;
    padding: 0 var(--gutter) 1.5rem;
    position: absolute;
  }

  nav.open {
    align-items: stretch;
    display: flex;
    flex-direction: column;
  }

  .item {
    border-top: 1.5px solid var(--line);
    padding: 0.875rem 0;
  }

  nav .button {
    margin-top: 0.5rem;
  }
}
</style>

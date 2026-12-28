<template>
  <footer>
    <div class="container inner">
      <div class="about">
        <AppLogo />
        <p>
          Lintas Aksara cuma web contoh untuk portfolio, bukan lembaga sungguhan. Semua kelas, pengajar, dan pendaftar di
          sini karangan.
        </p>
      </div>
      <nav aria-label="Bawah">
        <NuxtLink to="/jadwal">Jadwal</NuxtLink>
        <NuxtLink to="/tes">Tes level</NuxtLink>
        <NuxtLink to="/pendaftaran">Cek pendaftaran</NuxtLink>
        <NuxtLink to="/faq">Pertanyaan umum</NuxtLink>
        <NuxtLink to="/staf">Halaman staf</NuxtLink>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
footer {
  background: var(--ink);
  color: #fff;
  font-size: var(--small);
}

.inner {
  display: flex;
  flex-wrap: wrap;
  gap: 1.75rem 4rem;
  justify-content: space-between;
  padding-block: clamp(2.5rem, 5vw, 3.5rem);
}

.about {
  display: grid;
  gap: 1rem;
  max-width: 32.5rem;
}

nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 2rem;
}

nav a {
  padding-block: 0.25rem;
  text-decoration: none;
}

nav a:hover {
  text-decoration: underline;
  text-underline-offset: 0.3em;
}

:focus-visible {
  outline-color: #fff;
}

@media (max-width: 759px) {
  .inner {
    flex-direction: column;
  }

  nav {
    flex-direction: column;
    font-size: 1rem;
    order: 1;
  }
}
</style>

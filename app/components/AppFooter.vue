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
  display: grid;
  gap: 1.75rem 4rem;
  grid-template-columns: minmax(0, 1fr) auto;
  padding-block: clamp(2.5rem, 5vw, 3.5rem);
}

.about {
  display: grid;
  gap: 1rem;
  max-width: 32.5rem;
}

/* Two columns of links, filled from top to bottom. */
nav {
  align-content: start;
  display: grid;
  gap: 0.5rem 3rem;
  grid-auto-flow: column;
  grid-template-rows: repeat(3, auto);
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
    grid-template-columns: minmax(0, 1fr);
  }

  nav {
    column-gap: 1.75rem;
    font-size: 1rem;
    justify-content: start;
  }
}
</style>

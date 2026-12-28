<script setup lang="ts">
const route = useRoute()

const { data: registration, error } = await useFetch(`/api/registrations/${route.params.code}`)
if (!registration.value) throw pageError(error.value)
const { code, firstName, status, course, createdOn, createdTime } = registration.value

const TITLES: Record<Status, string> = {
  baru: `Pendaftaranmu sudah masuk, ${firstName}`,
  dihubungi: `Staf sudah menghubungimu, ${firstName}`,
  diterima: `Kamu diterima, ${firstName}`,
  batal: `Pendaftaran ${firstName} dibatalkan`,
}

const doneSteps = { baru: 1, dihubungi: 2, diterima: 3, batal: 0 }[status]
const STEPS = [
  { title: 'Pendaftaran masuk', text: `${formatDate(createdOn)}, ${createdTime}` },
  {
    title: 'Staf menghubungi lewat WhatsApp',
    text: doneSteps >= 2 ? 'Cek pesan yang masuk di nomormu.' : 'Paling lambat 2 hari kerja.',
  },
  {
    title: 'Diterima di kelas',
    text: doneSteps >= 3 ? `Kelas pertamamu ${formatDate(course.startsOn)}.` : 'Kursimu aman setelah pembayaran.',
  },
]
const stateOf = (index: number) => (index < doneSteps ? 'done' : index === doneSteps ? 'current' : 'later')
const STATE_LABELS = { done: 'Selesai', current: 'Berikutnya', later: 'Belum' }

useSeoMeta({ title: `Pendaftaran ${code}`, robots: 'noindex' })
</script>

<template>
  <div class="container page">
    <h1>{{ TITLES[status] }}</h1>

    <div class="columns">
      <div class="left">
        <div class="code">
          <p class="small muted">Kode pendaftaran</p>
          <p class="value">{{ code }}</p>
          <p class="small">Simpan kode ini untuk mengecek status pendaftaranmu.</p>
        </div>

        <div v-if="status === 'batal'" class="cancelled">
          <p>Kursinya sudah dibuka lagi untuk orang lain. Kalau masih mau ikut, daftar lagi di kelas yang ada.</p>
          <NuxtLink to="/jadwal" class="button">Lihat jadwal</NuxtLink>
        </div>
        <ol v-else>
          <li v-for="(step, index) in STEPS" :key="step.title" :class="stateOf(index)">
            <strong>{{ step.title }}</strong>
            <span class="sr-only"> ({{ STATE_LABELS[stateOf(index)] }})</span>
            <span class="small muted">{{ step.text }}</span>
          </li>
        </ol>
      </div>

      <ClassSummary :course="course" />
    </div>
  </div>
</template>

<style scoped>
.columns {
  align-items: start;
  display: grid;
  gap: 2.25rem clamp(2rem, 8vw, 8.75rem);
  grid-template-columns: minmax(0, 1fr) minmax(0, 26.25rem);
  margin-top: clamp(1.5rem, 3vw, 2.5rem);
}

.left {
  display: grid;
  gap: clamp(2rem, 3vw, 2.5rem);
}

.code {
  background: var(--surface);
  border-radius: var(--radius);
  padding: clamp(1.25rem, 2vw, 1.5rem) clamp(1.25rem, 2vw, 1.75rem);
}

.value {
  font-size: var(--h1);
  font-weight: 700;
  letter-spacing: -0.01em;
  line-height: 1.25;
}

li {
  display: grid;
  min-height: 4.5rem;
  padding-left: 2.125rem;
  position: relative;
}

li:last-child {
  min-height: 0;
}

li strong {
  font-weight: 600;
}

li::before {
  background: #fff;
  border: 2.5px solid var(--ink);
  border-radius: 50%;
  content: '';
  height: 18px;
  left: 0;
  position: absolute;
  top: 4px;
  width: 18px;
}

li:not(:last-child)::after {
  background: var(--line);
  bottom: 0;
  content: '';
  left: 8px;
  position: absolute;
  top: 26px;
  width: 2px;
}

.done::before {
  background: var(--ink);
}

.later::before {
  border-color: #8b8e99;
}

.later strong {
  color: var(--muted);
}

.cancelled {
  display: grid;
  gap: 1.25rem;
  justify-items: start;
}

@media (max-width: 859px) {
  .columns {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>

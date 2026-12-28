<script setup lang="ts">
import type { FetchError } from 'ofetch'
import type { StaffRegistration } from '#shared/types'

definePageMeta({ layout: 'staff', middleware: 'staff' })
useSeoMeta({ title: 'Pendaftar', robots: 'noindex' })

const { user } = useUserSession()
const isGuest = computed(() => user.value?.role !== 'staff')

const language = useQueryFilter('bahasa')
const status = useQueryFilter('status')
const search = useQueryFilter('cari')

// Waits until the typing stops, so not every letter becomes a request.
const searchInput = ref(search.value)
let timer: ReturnType<typeof setTimeout>
watch(searchInput, (value) => {
  clearTimeout(timer)
  timer = setTimeout(() => (search.value = value.trim()), 300)
})
onBeforeUnmount(() => clearTimeout(timer))

const { data, refresh } = await useFetch('/api/staff/registrations', {
  query: { bahasa: language, status, cari: search },
  default: () => ({ registrations: [] as StaffRegistration[], waiting: 0 }),
})
const { data: classes, refresh: refreshClasses } = await useFetch('/api/classes', { default: () => [] })

const message = ref('')

// Status changes that the server doesn't have (yet). What a guest changes only lives here.
const changes = ref<Record<number, Status>>({})
const statusOf = (registration: StaffRegistration) => changes.value[registration.id] ?? registration.status

async function changeStatus(registration: StaffRegistration, event: Event) {
  const next = (event.target as HTMLSelectElement).value as Status
  const done = `Status ${registration.name} sekarang ${STATUSES[next]}.`
  changes.value[registration.id] = next

  if (isGuest.value) {
    message.value = `${done} Karena kamu tamu, ini kembali seperti semula setelah halaman dimuat ulang.`
    return
  }

  try {
    await $fetch(`/api/staff/registrations/${registration.id}`, { method: 'PATCH', body: { status: next } })
    await Promise.all([refresh(), refreshClasses()])
    message.value = done
  } catch (caught) {
    message.value = (caught as FetchError).data?.message ?? 'Status belum tersimpan. Coba lagi.'
  }
  delete changes.value[registration.id]
}

const formatPhone = (phone: string) => phone.replace(/^(\d{4})(\d{4})(\d+)$/, '$1-$2-$3')
</script>

<template>
  <div class="container staff">
    <div class="page-title">
      <h1>Pendaftar</h1>
      <p class="lead">
        {{ data.waiting ? `${data.waiting} pendaftar baru belum dihubungi.` : 'Semua pendaftar sudah dihubungi.' }}
      </p>
    </div>

    <p v-if="isGuest" class="notice">Kamu masuk sebagai tamu. Datanya contoh, dan perubahan status tidak disimpan.</p>

    <div class="filters" role="search">
      <input v-model="searchInput" type="search" placeholder="Cari nama atau kode" aria-label="Cari nama atau kode" />
      <select v-model="language" class="select" aria-label="Bahasa">
        <option value="">Semua bahasa</option>
        <option v-for="id in LANGUAGE_IDS" :key="id" :value="id">{{ LANGUAGES[id].name }}</option>
      </select>
      <select v-model="status" class="select" aria-label="Status">
        <option value="">Semua status</option>
        <option v-for="id in STATUS_IDS" :key="id" :value="id">{{ STATUSES[id] }}</option>
      </select>
    </div>

    <p class="message small" role="status">{{ message }}</p>

    <table v-if="data.registrations.length">
      <caption class="sr-only">Daftar pendaftar, dari yang paling baru</caption>
      <thead>
        <tr>
          <th scope="col">Nama</th>
          <th scope="col">Kelas</th>
          <th scope="col">Tes level</th>
          <th scope="col">Masuk</th>
          <th scope="col">Status</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in data.registrations" :key="item.id" :class="{ cancelled: statusOf(item) === 'batal' }">
          <th scope="row" class="name">
            {{ item.name }}
            <span>{{ item.email }}</span>
            <span>{{ formatPhone(item.phone) }}</span>
          </th>
          <td class="course">
            <span class="swatch" :class="`tone-${item.language}`" aria-hidden="true" />{{ courseName(item) }}
            <span>{{ formatDays(item.days) }}</span>
          </td>
          <td class="test">
            <template v-if="item.testLevel">Level {{ item.testLevel }}, {{ item.testScore }} dari 8</template>
            <span v-else>Tidak ikut tes</span>
          </td>
          <td class="date">{{ formatShortDate(item.createdOn) }}, {{ item.createdTime }}</td>
          <td class="status">
            <select class="select" :value="statusOf(item)" :aria-label="`Status ${item.name}`" @change="changeStatus(item, $event)">
              <option v-for="id in STATUS_IDS" :key="id" :value="id">{{ STATUSES[id] }}</option>
            </select>
          </td>
        </tr>
      </tbody>
    </table>
    <p v-else class="notice">Tidak ada pendaftar dengan pilihan ini.</p>

    <section aria-labelledby="kursi">
      <h2 id="kursi">Kursi terisi per kelas</h2>
      <SeatOverview :classes="classes" />
    </section>
  </div>
</template>

<style scoped>
.staff {
  padding-block: clamp(1.75rem, 4vw, 3.5rem) clamp(4rem, 8vw, 7.5rem);
}

.notice {
  margin-top: 1.5rem;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.625rem;
  margin-top: 1.5rem;
}

.filters input {
  border: 1.5px solid #8b8e99;
  border-radius: var(--radius);
  font-size: var(--small);
  min-height: 44px;
  padding: 0.5rem 0.875rem;
  width: 18.75rem;
}

.filters .select {
  width: 11.25rem;
}

.message {
  font-weight: 500;
  min-height: 1.5em;
  padding-block: 0.625rem;
}

table {
  border-collapse: collapse;
  width: 100%;
}

thead th {
  border-bottom: 2px solid var(--ink);
  font-size: var(--small);
  font-weight: 600;
  padding: 0 1.5rem 0.625rem 0;
  text-align: left;
}

tbody tr {
  border-bottom: 1.5px solid var(--line);
}

tbody th,
td {
  font-size: var(--small);
  padding: 0.875rem 1.5rem 0.875rem 0;
  text-align: left;
}

.name {
  font-size: var(--body);
  font-weight: 600;
}

.name span,
.course span:last-child,
.test span {
  color: var(--muted);
  display: block;
  font-size: var(--small);
  font-weight: 400;
  line-height: 1.5;
}

.course {
  font-size: var(--body);
}

.swatch {
  display: inline-block;
  height: 14px;
  margin-right: 0.625rem;
  vertical-align: -1px;
  width: 14px;
}

.status {
  padding-right: 0;
  width: 16rem;
}

.cancelled .name,
.cancelled .course {
  color: var(--muted);
}

section {
  margin-top: clamp(2.5rem, 5vw, 4.5rem);
}

h2 {
  margin-bottom: 0.875rem;
}

@media (max-width: 899px) {
  thead {
    clip-path: inset(50%);
    height: 1px;
    overflow: hidden;
    position: absolute;
    width: 1px;
  }

  table,
  tbody {
    display: block;
  }

  tbody tr {
    display: grid;
    gap: 0.25rem 1rem;
    grid-template-columns: 1fr auto;
    padding-block: 1.125rem;
  }

  tbody th,
  td {
    padding: 0;
  }

  .date {
    color: var(--muted);
    grid-column: 2;
    grid-row: 1;
    line-height: 1.75;
  }

  .course,
  .test,
  .status {
    grid-column: 1 / -1;
    width: auto;
  }

  .course span:last-child {
    display: inline;
    margin-left: 0.5rem;
  }

  .status {
    margin-top: 0.5rem;
  }
}

@media (max-width: 759px) {
  .filters input {
    font-size: 1rem;
    width: 100%;
  }

  .filters .select {
    flex: 1;
    width: auto;
  }
}
</style>

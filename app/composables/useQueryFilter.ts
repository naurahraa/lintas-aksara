import type { LocationQueryRaw } from 'vue-router'

// The query of a navigation that is still running. Without it, two quick changes
// would both start from the old address, and the first change would be lost.
let pending: LocationQueryRaw | undefined

// Keeps a filter in the address bar, so a filtered list can be shared and
// survives a reload.
export function useQueryFilter(name: string) {
  const route = useRoute()
  const router = useRouter()

  return computed<string>({
    get: () => String(route.query[name] ?? ''),
    set: (value) => {
      const query = { ...(pending ?? route.query), [name]: value || undefined }
      pending = query
      router.replace({ query }).finally(() => {
        if (pending === query) pending = undefined
      })
    },
  })
}

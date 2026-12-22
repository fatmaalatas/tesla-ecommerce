import { defineStore } from 'pinia'
import { ref } from 'vue'

const STORAGE_KEY = 'volta-favorites'
interface StoredFavorites { owner: string | null, ids: string[] }

export const useFavoritesStore = defineStore('favorites', () => {
  const ids = ref<string[]>([])
  const isHydrated = ref(false)
  let owner: string | null = null

  const has = (id: string): boolean => ids.value.includes(id)

  function hydrate(): void {
    if (isHydrated.value || import.meta.server) return
    isHydrated.value = true
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as StoredFavorites | null
      if (saved && Array.isArray(saved.ids)) {
        ids.value = saved.ids
        owner = saved.owner
      }
    } catch { /* Bozuk kayıt boş liste sayılır. */ }
  }

  function persist(): void {
    if (import.meta.server) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ owner, ids: ids.value } satisfies StoredFavorites))
    if (owner) {
      useNuxtApp().$backend.saveFavorites(owner, ids.value)
        .catch(() => useUiStore().notify('Favoriler kaydedilemedi.', 'error'))
    }
  }

  async function syncUser(uid: string | null): Promise<void> {
    hydrate()
    if (uid === null) {
      if (owner !== null) {
        owner = null
        ids.value = []
        persist()
      }
      return
    }
    try {
      const remote = await useNuxtApp().$backend.getFavorites(uid)
      if (remote) ids.value = owner === null ? [...new Set([...remote, ...ids.value])] : remote
      owner = uid
      persist()
    } catch {
      useUiStore().notify('Favorileriniz yüklenemedi.', 'error')
    }
  }

  /** Eklendiyse true, çıkarıldıysa false döner. */
  function toggle(id: string): boolean {
    hydrate()
    const added = !has(id)
    ids.value = added ? [...ids.value, id] : ids.value.filter(x => x !== id)
    persist()
    return added
  }

  return { ids, has, hydrate, syncUser, toggle }
})

import { initializeApp, type FirebaseOptions } from 'firebase/app'
import {
  connectAuthEmulator, createUserWithEmailAndPassword, getAuth, onAuthStateChanged,
  sendPasswordResetEmail, signInWithEmailAndPassword, signOut, updateProfile as updateAuthProfile
} from 'firebase/auth'
import {
  collection, connectFirestoreEmulator, deleteDoc, doc, getDoc, getDocs,
  initializeFirestore, query, setDoc, where
} from 'firebase/firestore'
import type { Review, User } from '~~/types'
import type { CartDocument, UserBackend, UserCollections } from './userBackend'

export function createFirebaseBackend(options: FirebaseOptions, useEmulator: boolean): UserBackend {
  const app = initializeApp(options)
  const auth = getAuth(app)
  const db = initializeFirestore(app, { ignoreUndefinedProperties: true })
  if (useEmulator) {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
    connectFirestoreEmulator(db, '127.0.0.1', 8080)
  }

  /** users/{uid} kaydı yoksa Auth bilgisinden oluşturur. */
  async function loadProfile(uid: string, email: string, displayName: string): Promise<User> {
    const ref = doc(db, 'users', uid)
    const snapshot = await getDoc(ref)
    if (snapshot.exists()) return snapshot.data() as User
    const user: User = { uid, email, displayName, role: 'user', createdAt: new Date().toISOString() }
    await setDoc(ref, user)
    return user
  }

  let notify: (user: User | null) => void = () => {}

  return {
    isDemo: false,
    onAuthChange(callback) {
      notify = callback
      onAuthStateChanged(auth, async (account) => {
        if (!account) return callback(null)
        const email = account.email ?? ''
        const name = account.displayName ?? email.split('@')[0] ?? ''
        try {
          callback(await loadProfile(account.uid, email, name))
        } catch {
          // Profil okunamasa da oturum geçerlidir.
          callback({ uid: account.uid, email, displayName: name, role: 'user', createdAt: '' })
        }
      })
    },
    async register(name, email, password) {
      const { user } = await createUserWithEmailAndPassword(auth, email, password)
      await updateAuthProfile(user, { displayName: name })
      const profile: User = { uid: user.uid, email, displayName: name, role: 'user', createdAt: new Date().toISOString() }
      await setDoc(doc(db, 'users', user.uid), profile)
      notify(profile)
    },
    async login(email, password) { await signInWithEmailAndPassword(auth, email, password) },
    logout: () => signOut(auth),
    resetPassword: email => sendPasswordResetEmail(auth, email),
    async updateProfile(user) {
      await setDoc(doc(db, 'users', user.uid), user)
      if (auth.currentUser) await updateAuthProfile(auth.currentUser, { displayName: user.displayName })
    },
    async getCart(uid) {
      const snapshot = await getDoc(doc(db, 'carts', uid))
      return snapshot.exists() ? snapshot.data() as CartDocument : null
    },
    saveCart: (uid, cart) => setDoc(doc(db, 'carts', uid), cart),
    async getFavorites(uid) {
      const snapshot = await getDoc(doc(db, 'favorites', uid))
      return snapshot.exists() ? (snapshot.data() as { productIds: string[] }).productIds : null
    },
    saveFavorites: (uid, productIds) => setDoc(doc(db, 'favorites', uid), { productIds }),
    async list<K extends keyof UserCollections>(name: K, uid: string) {
      const result = await getDocs(query(collection(db, name), where('userId', '==', uid)))
      return result.docs.map(d => d.data() as UserCollections[K])
    },
    save: (name, item) => setDoc(doc(db, name, item.id), item),
    remove: (name, id) => deleteDoc(doc(db, name, id)),
    async productReviews(productId) {
      const result = await getDocs(query(collection(db, 'reviews'), where('productId', '==', productId)))
      return result.docs.map(d => d.data() as Review)
    }
  }
}

import { initializeApp, type FirebaseOptions } from 'firebase/app'
import {
  connectAuthEmulator, createUserWithEmailAndPassword, getAuth, onAuthStateChanged,
  sendPasswordResetEmail, signInWithEmailAndPassword, signOut, updateProfile as updateAuthProfile, type User as Account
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

  async function resolveUser(account: Account): Promise<User> {
    const email = account.email ?? ''
    const name = account.displayName ?? email.split('@')[0] ?? ''
    try {
      return await loadProfile(account.uid, email, name)
    } catch {
      // Profil okunamasa da oturum geçerlidir.
      return { uid: account.uid, email, displayName: name, role: 'user', createdAt: '' }
    }
  }

  let notify: (user: User | null) => void = () => {}
  let isSigningIn = false

  /** Giriş ve kayıt, profil yüklenip bir kez bildirildikten sonra tamamlanmış sayılır. */
  async function signIn(action: () => Promise<Account>): Promise<void> {
    isSigningIn = true
    try {
      notify(await resolveUser(await action()))
    } finally {
      isSigningIn = false
    }
  }

  return {
    isDemo: false,
    onAuthChange(callback) {
      notify = callback
      onAuthStateChanged(auth, async (account) => {
        if (isSigningIn) return
        callback(account ? await resolveUser(account) : null)
      })
    },
    register: (name, email, password) => signIn(async () => {
      const { user } = await createUserWithEmailAndPassword(auth, email, password)
      await updateAuthProfile(user, { displayName: name })
      return user
    }),
    login: (email, password) => signIn(async () => (await signInWithEmailAndPassword(auth, email, password)).user),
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

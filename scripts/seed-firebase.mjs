/**
 * Test kullanıcısı ve örnek sipariş oluşturur: npm run seed
 * Firebase ayarlarını ve SEED_EMAIL / SEED_PASSWORD değerlerini .env dosyasından okur.
 */
import { readFileSync } from 'node:fs'
import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { connectFirestoreEmulator, doc, getDoc, getFirestore, setDoc } from 'firebase/firestore'

const env = process.env
const need = (name) => {
  if (!env[name]) throw new Error(`${name} .env dosyasında tanımlı değil`)
  return env[name]
}
const app = initializeApp({
  apiKey: need('NUXT_PUBLIC_FIREBASE_API_KEY'),
  authDomain: env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: need('NUXT_PUBLIC_FIREBASE_PROJECT_ID'),
  appId: env.NUXT_PUBLIC_FIREBASE_APP_ID
})
const auth = getAuth(app)
const db = getFirestore(app)
if (env.NUXT_PUBLIC_FIREBASE_EMULATOR === 'true') {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  connectFirestoreEmulator(db, '127.0.0.1', 8080)
}

const email = need('SEED_EMAIL')
const password = need('SEED_PASSWORD')
const { user } = await createUserWithEmailAndPassword(auth, email, password).catch((error) => {
  if (error.code === 'auth/email-already-in-use') return signInWithEmailAndPassword(auth, email, password)
  throw error
})
const now = new Date().toISOString()
await setDoc(doc(db, 'users', user.uid), { uid: user.uid, email, displayName: 'Test Kullanıcısı', role: 'user', createdAt: now })
const address = { id: `seed-address-${user.uid}`, userId: user.uid, title: 'Ev', fullName: 'Test Kullanıcısı', phone: '05321112233', addressLine1: 'Örnek Mahallesi 1. Sokak No 2', city: 'İstanbul', state: 'Kadıköy', postalCode: '34700', country: 'Türkiye', isDefault: true }
await setDoc(doc(db, 'addresses', address.id), address)

const products = JSON.parse(readFileSync(new URL('../server-api/src/data/products.json', import.meta.url), 'utf8'))
const product = products.find(p => p.inStock)
const orderRef = doc(db, 'orders', `seed-order-${user.uid}`)
// Kurallar siparişin değiştirilmesine izin vermez; betik ikinci kez çalışırsa atlanır.
const exists = await getDoc(orderRef).then(s => s.exists(), () => false)
if (!exists) {
  await setDoc(orderRef, {
    id: orderRef.id, userId: user.uid, orderNumber: 'VLT-ORNEK1',
    items: [{ id: product.id, productId: product.id, product, quantity: 1, image: product.images[0], price: product.price, total: product.price }],
    shippingAddress: address, billingAddress: address, status: 'delivered', paymentStatus: 'paid', paymentMethod: 'credit_card', cardLast4: '4242',
    shippingMethod: 'pickup', subtotal: product.price, discount: 0, shippingCost: 0, total: product.price,
    tax: Math.round(product.price - product.price / 1.2), createdAt: now
  })
}
console.log('Test kullanıcısı ve örnek sipariş hazır.')
process.exit(0)

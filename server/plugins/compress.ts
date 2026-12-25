import { promisify } from 'node:util'
import { gzip } from 'node:zlib'

const pack = promisify(gzip)

/** Sunucuda üretilen HTML'i sıkıştırır; hazır dosyaları (JS, CSS) `compressPublicAssets` sıkıştırır. */
export default defineNitroPlugin((nitro) => {
  if (import.meta.dev || import.meta.prerender) return
  nitro.hooks.hook('beforeResponse', async (event, response) => {
    if (typeof response.body !== 'string' || response.body.length < 1024) return
    if (!getRequestHeader(event, 'accept-encoding')?.includes('gzip')) return
    response.body = await pack(response.body)
    setResponseHeader(event, 'content-encoding', 'gzip')
    appendResponseHeader(event, 'vary', 'Accept-Encoding')
    removeResponseHeader(event, 'content-length')
  })
})

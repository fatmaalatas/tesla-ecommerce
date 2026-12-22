import type { ApiResponse } from '~~/types'

export function useApi() {
  const config = useRuntimeConfig()
  const baseURL = (config.public.apiBase as string) || 'http://localhost:3001/api'

  async function request<T = unknown>(
    endpoint: string,
    options: Parameters<typeof $fetch>[1] = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await $fetch<ApiResponse<T>>(endpoint, {
        baseURL,
        ...options,
      })
      return {
        success: response.success ?? true,
        data: response.data,
        error: response.error,
        message: response.message,
        statusCode: response.statusCode || 200,
      }
    } catch (err: unknown) {
      let errorMessage = 'Bir ağ hatası oluştu. Lütfen internet bağlantınızı kontrol edin.'
      let statusCode = 500

      if (err && typeof err === 'object') {
        const fetchError = err as {
          status?: number
          statusCode?: number
          data?: { message?: string; error?: string }
          message?: string
        }
        statusCode = fetchError.status || fetchError.statusCode || 500

        if (fetchError.data?.message) {
          errorMessage = fetchError.data.message
        } else if (fetchError.data?.error) {
          errorMessage = fetchError.data.error
        } else if (fetchError.message) {
          if (fetchError.message.includes('fetch failed') || fetchError.message.includes('Failed to fetch')) {
            errorMessage = 'Sunucuya ulaşılamıyor. Lütfen daha sonra tekrar deneyin.'
          } else {
            errorMessage = fetchError.message
          }
        }
      }

      return {
        success: false,
        error: errorMessage,
        message: errorMessage,
        statusCode,
      }
    }
  }

  /** useAsyncData içinde kullanılır: veriyi doğrudan döner, hatada durum kodlu istisna atar. */
  async function fetchData<T>(endpoint: string, query?: Record<string, unknown>): Promise<T> {
    const response = await request<T>(endpoint, { query })
    if (!response.success || response.data === undefined) {
      throw createError({ statusCode: response.statusCode ?? 500, message: response.message ?? 'Veri alınamadı.' })
    }
    return response.data
  }

  type FetchOptions = Parameters<typeof $fetch>[1]
  type FetchBody = NonNullable<FetchOptions>['body']

  return {
    fetchData,
    get: <T = unknown>(endpoint: string, options?: FetchOptions) =>
      request<T>(endpoint, { ...options, method: 'GET' }),
    post: <T = unknown>(endpoint: string, body?: FetchBody, options?: FetchOptions) =>
      request<T>(endpoint, { ...options, method: 'POST', body }),
    put: <T = unknown>(endpoint: string, body?: FetchBody, options?: FetchOptions) =>
      request<T>(endpoint, { ...options, method: 'PUT', body }),
    delete: <T = unknown>(endpoint: string, options?: FetchOptions) =>
      request<T>(endpoint, { ...options, method: 'DELETE' }),
    request,
  }
}

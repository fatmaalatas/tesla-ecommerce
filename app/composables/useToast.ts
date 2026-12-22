export function useToast() {
  const ui = useUiStore()
  return {
    success: (message: string) => ui.notify(message, 'success'),
    error: (message: string) => ui.notify(message, 'error'),
    info: (message: string) => ui.notify(message, 'info')
  }
}

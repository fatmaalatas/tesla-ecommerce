import { computed, reactive } from 'vue'
import type { Rule } from '~/utils/validators'

/** Alan hatasını, alandan çıkılınca veya form gönderilmek istenince gösterir. */
export function useFormValidation<T extends Record<string, string>>(
  values: T,
  rules: Partial<Record<keyof T & string, Rule[]>>
) {
  const touched = reactive<Record<string, boolean>>({})
  const fields = Object.keys(rules) as Array<keyof T & string>

  const problem = (field: keyof T & string): string => {
    for (const rule of rules[field] ?? []) {
      const message = rule(values[field] ?? '')
      if (message) return message
    }
    return ''
  }

  const errors = computed(() =>
    Object.fromEntries(fields.map(f => [f, touched[f] ? problem(f) : ''])) as Record<keyof T & string, string>)

  function touch(field: keyof T & string): void { touched[field] = true }
  function validate(): boolean {
    fields.forEach(touch)
    return fields.every(f => !problem(f))
  }
  function reset(): void { fields.forEach((f) => { touched[f] = false }) }

  return { errors, touch, validate, reset }
}

import { mergeConfig } from 'vitest/config'
import base from './vitest.config'

const config = mergeConfig(base, { test: { testTimeout: 20000, hookTimeout: 20000 } })
config.test.include = ['tests/**/*.emulator.ts']
export default config

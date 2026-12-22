// Relative on purpose: the original core messages define the keys, also when a tenant replaces en.ts.
import type { en } from './en'

export type MessageKey = keyof typeof en
export type Messages = Record<MessageKey, string>

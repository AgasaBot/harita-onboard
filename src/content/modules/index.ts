import type { Module } from '../types'
import { module as m1 } from './m1-harita-story'
import { module as m2 } from './m2-vision-values'
import { module as m3 } from './m3-obi-island'
import { module as m4 } from './m4-nickel-mining'
import { module as m5 } from './m5-ore-to-battery'
import { module as m6 } from './m6-sustainability'
import { module as m7 } from './m7-safety-k3'
import { module as m8 } from './m8-ethics-conduct'
import { module as m9 } from './m9-life-growth'

export const MODULES: Module[] = [m1, m2, m3, m4, m5, m6, m7, m8, m9]

export const MODULE_MAP: Record<string, Module> = Object.fromEntries(
  MODULES.map(m => [m.id, m]),
)

export function modulesOfSet(setId: string): Module[] {
  return MODULES.filter(m => m.setId === setId).sort((a, b) => a.order - b.order)
}

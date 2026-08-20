// User accounts — stored client-side (this build has no backend), with salted
// SHA-256 password hashes and the same shape a real API would return.
import { storage } from './storage'
import { ROLES, type RoleId } from '../content/people'

export interface User {
  id: string
  name: string
  username: string
  role: RoleId
  roleTitle: string
  department: string
  site: string
  startDate: string
  isHR: boolean
  avatarHue: number
  passHash: string
  salt: string
  /** true = temporary password set by HR; must be changed at first sign-in */
  temp?: boolean
  createdAt: string
}

const USERS_KEY = 'harita-onboard:users'

export const SITES = [
  'Site Kawasi, Obi Island',
  'Jakarta Head Office',
  'Labuha, South Halmahera',
  'Ternate Representative Office',
]

// --- hashing ----------------------------------------------------------------

function randomSalt(): string {
  const bytes = new Uint8Array(16)
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(bytes)
  else for (let i = 0; i < 16; i++) bytes[i] = Math.floor(Math.random() * 256)
  return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('')
}

async function hash(salt: string, password: string): Promise<string> {
  const data = `${salt}:${password}`
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(data))
    return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('')
  }
  // Non-secure-context fallback (FNV-1a x4) — still never stores plaintext.
  let out = ''
  for (let k = 0; k < 4; k++) {
    let h = 0x811c9dc5 ^ k
    for (let i = 0; i < data.length; i++) {
      h ^= data.charCodeAt(i)
      h = Math.imul(h, 0x01000193)
    }
    out += (h >>> 0).toString(16).padStart(8, '0')
  }
  return out
}

// --- store ------------------------------------------------------------------

export function listUsers(): User[] {
  try {
    const raw = storage.get(USERS_KEY)
    if (raw) return JSON.parse(raw) as User[]
  } catch {
    /* corrupted store reads as empty */
  }
  return []
}

function saveUsers(users: User[]) {
  storage.set(USERS_KEY, JSON.stringify(users))
}

export function getUser(id: string): User | null {
  return listUsers().find(u => u.id === id) ?? null
}

export function findByUsername(username: string): User | null {
  const q = username.trim().toLowerCase()
  return listUsers().find(u => u.username.toLowerCase() === q) ?? null
}

export function suggestUsername(name: string): string {
  const base = name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z\s]/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .join('.')
  if (!base) return 'user'
  let candidate = base
  let n = 1
  while (findByUsername(candidate)) candidate = `${base}${++n}`
  return candidate
}

function hueFromString(s: string): number {
  let h = 0
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) % 360
  return h
}

export function generateTempPassword(): string {
  const words = ['Obi', 'Kawasi', 'Nikel', 'Harita', 'Maluku']
  const word = words[Math.floor(Math.random() * words.length)]
  const digits = String(Math.floor(1000 + Math.random() * 9000))
  return `${word}${digits}`
}

export interface NewUserInput {
  name: string
  username: string
  password: string
  role: RoleId
  isHR?: boolean
  roleTitle?: string
  site?: string
  startDate?: string
  temp?: boolean
}

export async function addUser(input: NewUserInput): Promise<User | { error: string }> {
  const name = input.name.trim()
  const username = input.username.trim().toLowerCase()
  if (name.length < 2) return { error: 'Please enter the full name.' }
  if (!/^[a-z0-9._-]{3,32}$/.test(username))
    return { error: 'Username: 3–32 chars, letters/numbers/dots only.' }
  if (findByUsername(username)) return { error: `Username "${username}" is already taken.` }
  if (input.password.length < 6) return { error: 'Password needs at least 6 characters.' }

  const roleInfo = ROLES[input.role]
  const salt = randomSalt()
  const user: User = {
    id: `u-${username}`,
    name,
    username,
    role: input.role,
    roleTitle: input.isHR ? (input.roleTitle ?? 'People Development') : (input.roleTitle ?? roleInfo.title),
    department: input.isHR ? 'Human Resources & GA' : roleInfo.department,
    site: input.site ?? SITES[0],
    startDate: input.startDate ?? new Date().toISOString().slice(0, 10),
    isHR: !!input.isHR,
    avatarHue: hueFromString(username),
    passHash: await hash(salt, input.password),
    salt,
    temp: !!input.temp,
    createdAt: new Date().toISOString(),
  }
  saveUsers([...listUsers(), user])
  return user
}

export async function verifyLogin(
  username: string,
  password: string,
): Promise<User | { error: string }> {
  const user = findByUsername(username)
  if (!user) return { error: 'No account with that username.' }
  const h = await hash(user.salt, password)
  if (h !== user.passHash) return { error: 'Wrong password — try again.' }
  return user
}

export async function changePassword(id: string, newPassword: string): Promise<User | { error: string }> {
  if (newPassword.length < 6) return { error: 'Password needs at least 6 characters.' }
  const users = listUsers()
  const idx = users.findIndex(u => u.id === id)
  if (idx < 0) return { error: 'Account not found.' }
  const salt = randomSalt()
  users[idx] = {
    ...users[idx],
    salt,
    passHash: await hash(salt, newPassword),
    temp: false,
  }
  saveUsers(users)
  return users[idx]
}

export function removeUser(id: string) {
  saveUsers(listUsers().filter(u => u.id !== id))
  storage.remove(`harita-onboard:progress:${id}`)
}

// --- sample workspace -------------------------------------------------------

export const SAMPLE_FLAG = 'harita-onboard:sample-loaded'
export const SAMPLE_PASSWORD = 'obi2026'

export function sampleLoaded(): boolean {
  return !!storage.get(SAMPLE_FLAG)
}

/** Creates the three sample accounts (dewi = HR) and seeds realistic progress
 *  for the two employees. Used from the first-run setup screen. */
export async function loadSampleWorkspace(): Promise<void> {
  const samples: NewUserInput[] = [
    { name: 'Dewi Kartika', username: 'dewi', password: SAMPLE_PASSWORD, role: 'community-relations', isHR: true, roleTitle: 'People Development Lead', site: SITES[1], startDate: '2019-02-11' },
    { name: 'Rizky Pratama', username: 'rizky', password: SAMPLE_PASSWORD, role: 'process-engineer', site: SITES[0], startDate: '2026-08-03' },
    { name: 'Nadia Salsabila', username: 'nadia', password: SAMPLE_PASSWORD, role: 'hse-officer', site: SITES[0], startDate: '2026-08-10' },
  ]
  for (const s of samples) {
    if (!findByUsername(s.username)) await addUser(s)
  }
  // Progress seeding is computed from the real content in seed.ts.
  const { seedSampleProgress } = await import('./seed')
  seedSampleProgress({ rizky: 'u-rizky', nadia: 'u-nadia' })
  storage.set(SAMPLE_FLAG, '1')
}

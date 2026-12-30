// Names on the leaderboard are public. Most bad words are only refused as whole words, because many real names
// contain them by accident: Nwankwo, Oshitelu, Dickson, Nazir, Kikelomo.
const ANYWHERE = /(fuck|cunt|nigger|nigga|faggot|bitch|hitler|asshole|pussy)/
const WORDS = new Set(['shit', 'whore', 'slut', 'porn', 'penis', 'vagina', 'cock', 'nazi', 'rapist', 'wanker', 'kkk'])
const LOOKALIKE: Record<string, string> = { '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't' }

/** The name tidied up, or null if it cannot go on the leaderboard. 2 to 16 letters, numbers, spaces, hyphens or apostrophes. */
export function cleanName(input: unknown): string | null {
  if (typeof input !== 'string') return null
  const name = input.normalize('NFC').replace(/\s+/g, ' ').trim()
  if (!/^[\p{L}\p{M}\p{N} _'-]{2,16}$/u.test(name) || !/[\p{L}\p{N}]/u.test(name)) return null
  const plain = name.toLowerCase().replace(/[013457]/g, (c) => LOOKALIKE[c])
  if (ANYWHERE.test(plain.replace(/[^a-z]/g, ''))) return null
  return plain.split(/[^a-z]+/).some((w) => WORDS.has(w)) ? null : name
}

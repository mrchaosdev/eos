/** 0x12A4…89F2 — keeps the checksum casing so truncation never changes identity. */
export function truncateAddress(address: string, lead = 6, tail = 4): string {
  if (address.length <= lead + tail + 1) return address
  return `${address.slice(0, lead)}…${address.slice(-tail)}`
}

export function truncateHash(hash: string): string {
  return truncateAddress(hash, 8, 6)
}

import { getAddress, isAddress } from "viem"
import { z } from "zod"

import { supportedChainId } from "@/lib/chain/chains"

export const INVALID_ADDRESS_MESSAGE = "Address is not valid for the selected network."

/** Accepts any-case hex addresses and normalizes them to EIP-55 checksum form. */
export const targetAddressSchema = z
  .string()
  .trim()
  .refine((value) => isAddress(value, { strict: false }), INVALID_ADDRESS_MESSAGE)
  .transform((value) => getAddress(value))

export const observeInputSchema = z.object({
  address: targetAddressSchema,
  chainId: z.number().int().default(supportedChainId),
})

export type ObserveInput = z.infer<typeof observeInputSchema>

export function parseTargetAddress(value: string): `0x${string}` | null {
  const result = targetAddressSchema.safeParse(value)
  return result.success ? result.data : null
}

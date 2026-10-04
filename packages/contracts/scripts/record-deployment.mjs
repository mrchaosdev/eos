// Copies the EoSRegistry address from the latest Foundry broadcast into
// deployments/<chainId>.json, which is the only place the web app reads it from.
// Usage: node scripts/record-deployment.mjs [chainId]
import { readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const chainId = Number(process.argv[2] ?? 46630)

const broadcast = JSON.parse(
  readFileSync(path.join(root, `broadcast/Deploy.s.sol/${chainId}/run-latest.json`), "utf8"),
)
const creation = broadcast.transactions.find(
  (tx) => tx.transactionType === "CREATE" && tx.contractName === "EoSRegistry",
)
if (!creation) throw new Error("No EoSRegistry CREATE transaction found in broadcast")

const receipt = broadcast.receipts.find((r) => r.transactionHash === creation.hash)
const file = path.join(root, `deployments/${chainId}.json`)
const current = JSON.parse(readFileSync(file, "utf8"))

const next = {
  ...current,
  EoSRegistry: creation.contractAddress,
  deployBlock: receipt ? Number(BigInt(receipt.blockNumber)) : null,
  deployTx: creation.hash,
}
writeFileSync(file, JSON.stringify(next, null, 2) + "\n")
console.log(`recorded EoSRegistry ${next.EoSRegistry} on chain ${chainId}`)

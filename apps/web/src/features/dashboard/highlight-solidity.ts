export type SolidityTokenKind = "plain" | "comment" | "keyword" | "type" | "string" | "number"

export type SolidityToken = { text: string; kind: SolidityTokenKind }

const KEYWORDS =
  "pragma|solidity|contract|interface|library|abstract|function|returns|return|event|emit|modifier|mapping|struct|enum|public|external|internal|private|view|pure|payable|constant|immutable|memory|storage|calldata|indexed|if|else|for|while|do|break|continue|require|revert|assert|import|is|using|new|delete|override|virtual|constructor|fallback|receive|unchecked|error|this|msg|true|false"
const TYPES = "address|bool|string|bytes\\d*|u?int\\d*|fixed|ufixed"

const TOKEN = new RegExp(
  [
    String.raw`(\/\/.*$)`, // 1 line comment
    String.raw`(\/\*)`, // 2 block comment start
    String.raw`("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')`, // 3 string
    String.raw`\b(${KEYWORDS})\b`, // 4 keyword
    String.raw`\b(${TYPES})\b`, // 5 type
    String.raw`\b(0x[0-9a-fA-F]+|\d+(?:\.\d+)?(?:e\d+)?)\b`, // 6 number
  ].join("|"),
  "g",
)

/**
 * A deliberately small Solidity highlighter for read-only display: comments, keywords,
 * elementary types, strings and numbers. Block comments may span lines.
 */
export function highlightSolidity(source: string): SolidityToken[][] {
  let inBlock = false
  return source.split(/\r?\n/).map((line) => {
    const tokens: SolidityToken[] = []
    let rest = line

    while (rest.length > 0) {
      if (inBlock) {
        const end = rest.indexOf("*/")
        if (end === -1) {
          tokens.push({ text: rest, kind: "comment" })
          rest = ""
        } else {
          tokens.push({ text: rest.slice(0, end + 2), kind: "comment" })
          rest = rest.slice(end + 2)
          inBlock = false
        }
        continue
      }

      TOKEN.lastIndex = 0
      const m = TOKEN.exec(rest)
      if (!m) {
        tokens.push({ text: rest, kind: "plain" })
        break
      }
      if (m.index > 0) tokens.push({ text: rest.slice(0, m.index), kind: "plain" })
      if (m[2]) {
        tokens.push({ text: "/*", kind: "comment" })
        inBlock = true
        rest = rest.slice(m.index + 2)
        continue
      }
      const kind: SolidityTokenKind = m[1]
        ? "comment"
        : m[3]
          ? "string"
          : m[4]
            ? "keyword"
            : m[5]
              ? "type"
              : "number"
      tokens.push({ text: m[0], kind })
      rest = rest.slice(m.index + m[0].length)
    }
    return tokens
  })
}

import { describe, expect, it } from "vitest"

import { highlightSolidity } from "@/features/dashboard/highlight-solidity"

const kinds = (line: ReturnType<typeof highlightSolidity>[number]) =>
  line.filter((t) => t.kind !== "plain").map((t) => `${t.kind}:${t.text}`)

describe("highlightSolidity", () => {
  it("tags keywords, types, strings, numbers and line comments", () => {
    const [line] = highlightSolidity(`uint8 public decimals = 18; // "x"`)
    expect(kinds(line!)).toEqual(["type:uint8", "keyword:public", "number:18", `comment:// "x"`])
  })

  it("carries block comments across lines and keeps every character", () => {
    const source = "a /* one\ntwo */ string s = 'q';"
    const lines = highlightSolidity(source)
    expect(lines.map((l) => l.map((t) => t.text).join(""))).toEqual(source.split("\n"))
    expect(kinds(lines[1]!)).toEqual(["comment:two */", "type:string", "string:'q'"])
  })
})

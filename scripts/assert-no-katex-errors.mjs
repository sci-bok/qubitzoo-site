#!/usr/bin/env node

import { readdir, readFile } from "node:fs/promises"
import { extname, join, relative, resolve } from "node:path"

const root = resolve(process.argv[2] ?? "public")
const failures = []

async function scan(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) {
      await scan(path)
      continue
    }
    if (extname(entry.name) !== ".html") continue
    const html = await readFile(path, "utf8")
    if (html.includes("katex-error")) failures.push(relative(root, path))
  }
}

await scan(root)

if (failures.length > 0) {
  console.error(`KaTeX render errors found in ${failures.length} page(s):`)
  for (const failure of failures) console.error(`- ${failure}`)
  process.exit(1)
}

console.log("KaTeX render validation: 0 errors")

#!/usr/bin/env node
const { spawnSync } = require('node:child_process')
const input = process.argv[2]
const source = input ? `--input=${input}` : '--url=https://raw.githubusercontent.com/thiagobodruk/biblia/master/json/acf.json'
console.warn('Source: thiagobodruk/biblia ACF JSON. Confirm upstream translation and repository licensing before production distribution.')
const result = spawnSync(process.execPath, ['scripts/import-bible.js', source, '--code=acf', '--name=Almeida Corrigida Fiel', '--tradition=protestant'], { stdio:'inherit', env:process.env })
process.exit(result.status ?? 1)

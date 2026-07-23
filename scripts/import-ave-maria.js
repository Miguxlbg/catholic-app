#!/usr/bin/env node
const { spawnSync } = require('node:child_process')
const input = process.argv[2]
const source = input ? `--input=${input}` : '--url=https://raw.githubusercontent.com/fidalgobr/bibliaAveMariaJSON/master/bibliaAveMaria.json'
console.warn('Ave Maria is a commercial Editora Ave Maria translation. Use this importer only for personal/demo use unless you have explicit publication rights.')
const result = spawnSync(process.execPath, ['scripts/import-bible.js', source, '--code=ave_maria', '--name=Bíblia Ave Maria', '--tradition=catholic'], { stdio:'inherit', env:process.env })
process.exit(result.status ?? 1)

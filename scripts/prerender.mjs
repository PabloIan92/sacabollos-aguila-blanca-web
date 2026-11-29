import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const htmlPath = resolve('dist/index.html')
const template = readFileSync(htmlPath, 'utf8')
const { render } = await import(pathToFileURL(resolve('dist-server/entry-server.js')).href)
const html = template.replace('<div id="root"></div>', `<div id="root">${render()}</div>`)
if (html === template) throw new Error('prerender: no se encontró el contenedor root')
writeFileSync(htmlPath, html)
console.log('prerender OK')

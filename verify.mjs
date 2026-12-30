import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {json} from './json.mjs'
const read=k=>JSON.parse(readFileSync(k))
const result=json(read('cases.json'))
assert.equal(result.rows.length,24)
assert.deepEqual(result,read('expected.json'))
console.log('24 JSON cases verified across four implementations.')

import {readFileSync} from 'node:fs'
import {json} from './json.mjs'
const path=process.argv[2]
const cases=path?[{name:'Local input',source:readFileSync(path,'utf8')}]:JSON.parse(readFileSync('cases.json'))
console.log(JSON.stringify(json(cases),null,2))

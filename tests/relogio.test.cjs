const {test} = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const {clock, stamp} = require('../skills/motion-production/scripts/render.cjs')
const example = require('../skills/motion-production/assets/exemplo/roteiro.json')

function run(change){
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'motion-test-'))
  const file = path.join(dir,'roteiro.json')
  try{
    const ep = structuredClone(example)
    change(ep)
    fs.writeFileSync(file,JSON.stringify(ep))
    return clock(file)
  }finally{
    if(fs.existsSync(file))fs.unlinkSync(file)
    fs.rmdirSync(dir)
  }
}

test('dez planos e um minuto',()=>{
  const tl = run(()=>{})
  assert.deepEqual(tl.planos.map(p=>p.inicio/24),[0,5,11,17,23,29,35,41,47,53])
  assert.equal(stamp(1440),'00:01:00,000')
  assert.equal(stamp(25),'00:00:01,042')
  assert.equal(tl.planos[9].n,168)
})
test('respeita entrada tardia e pausa de reação',()=>{
  const tl=run(e=>{e.tempos[1]=[12,36,65,99]})
  assert.equal(tl.cues[0].a,12)
  assert.equal(tl.cues[2].b,99)
  assert.equal(tl.cues[3].a,120)
})
test('aceita redistribuir tempos sem alterar o total',()=>{
  const tl=run(e=>{e.quadros=[120,120,168,144,144,144,144,144,144,168]})
  assert.equal(tl.planos[2].inicio,240)
})
test('rejeita durações e marcas inválidas',()=>{
  for(const bad of [[0,44,44,119],[0,40,58,121],[0,12],[-2,35,70,100]]){
    assert.throws(()=>run(e=>{e.tempos[1]=bad}), /Marcas/)
  }
  assert.throws(()=>run(e=>{e.quadros=Array(10).fill(120)}), /1440/)
  assert.throws(()=>run(e=>{e.frases[0]='Uma||duas'}), /vazio/)
})

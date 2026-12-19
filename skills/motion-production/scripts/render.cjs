#!/usr/bin/env node
/* Relógio único para gesto, enquadramento, legendas e montagem. */
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const {spawn, execFileSync} = require('node:child_process')
const {once} = require('node:events')
const {createRequire} = require('node:module')
const local = createRequire(path.resolve('package.json'))
const ff = process.env.FFMPEG || 'ffmpeg'
const fail = message => { throw new Error(message) }
const read = file => fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'')
const two = n => String(n).padStart(2,'0')
const fps = 24
function clock(file) {
  const ep = JSON.parse(read(file))
  if (!ep.titulo?.trim() || !ep.nome?.trim() || !ep.movimento?.trim() ||
      !ep.fonte?.trim() || !ep.nota?.trim()) fail('Faltam nome, título, movimento, fonte ou nota')
  if (ep.capitulos?.length !== 10 || ep.frases?.length !== 10) fail('Use dez capítulos e dez blocos de frases')
  const counts = ep.quadros ?? [120,144,144,144,144,144,144,144,144,168]
  if (counts.length !== 10 || counts.some(n=>!Number.isInteger(n)||n<=0) ||
      counts.reduce((s,n)=>s+n,0)!==1440) fail('Os dez planos devem somar 1440 quadros')
  if (Object.keys(ep.tempos ?? {}).some(k=>!/^([1-9]|10)$/.test(k))) fail('Plano inválido em tempos')
  let cursor=0
  const cues=[]
  const planos=ep.frases.map((line,p)=>{
    const n=counts[p], inicio=cursor, frases=line.split('|').map(x=>x.trim())
    if (!ep.capitulos[p]?.trim() || frases.some(s=>!s)) fail('Texto vazio no plano '+(p+1))
    const weights=frases.map(s=>Math.max(9,Array.from(s).length))
    const total=weights.reduce((s,w)=>s+w,0)
    let sum=0
    const marcas=ep.tempos?.[p+1] ?? [0,...weights.map(w=>Math.round(n*(sum+=w)/total))]
    if (!Array.isArray(marcas) || marcas.length!==frases.length+1 ||
        marcas.some((k,i)=>!Number.isInteger(k)||k<0||k>n||(i && k<=marcas[i-1])))
      fail('Marcas inválidas no plano '+(p+1))
    frases.forEach((texto,i)=>cues.push({texto,a:inicio+marcas[i],b:inicio+marcas[i+1]}))
    cursor+=n
    return {inicio,n,marcas,frases,capitulo:ep.capitulos[p]}
  })
  return {titulo:ep.titulo, fps, planos, cues}
}
function stamp(k){
  const ms=Math.round(k*1000/fps)
  return '00:'+two(Math.floor(ms/60000))+':'+two(Math.floor(ms/1000)%60)+','+String(ms%1000).padStart(3,'0')
}
async function main(){
  const [where,outArg,mode='--prova']=process.argv.slice(2)
  if(!where||!outArg||!['--prova','--video','--validar'].includes(mode))
    fail('node render.cjs pasta-do-episodio destino [--validar|--prova|--video]')
  const src=path.resolve(where), out=path.resolve(outArg)
  const tl=clock(path.join(src,'roteiro.json'))
  const scene=path.join(src,'cena.js')
  if(!fs.existsSync(scene)) fail('Falta cena.js')
  fs.mkdirSync(out,{recursive:true})
  if(['silencioso.mp4','dublado.mp4'].some(f=>fs.existsSync(path.join(out,f))))
    fail('Destino já renderizado. Escolha outra versão para preservar o vídeo e as marcas.')
  const put=(name,value)=>fs.writeFileSync(path.join(out,name),value)
  put('tempo.json', JSON.stringify(tl,null,2)+'\n')
  put('legendas.srt',tl.cues.map(({texto,a,b},i)=>[i+1,stamp(a)+' --> '+stamp(b),texto,''].join('\n')).join('\n'))
  if(mode==='--validar')return console.log('10 planos, 1440 quadros, '+tl.cues.length+' legendas')
  const {chromium}=require(process.env.PLAYWRIGHT_PATH || local.resolve('playwright'))
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH || undefined,
    args:['--enable-webgl','--disable-background-timer-throttling']})
  try{
    const page=await browser.newPage({viewport:{width:720,height:1280}})
    let error
    page.on('pageerror',e=>{error=e})
    await page.setContent('<canvas width="1080" height="1920"></canvas>')
    const three=process.env.THREE_PATH || path.join(path.dirname(local.resolve('three')),'three.min.js')
    await page.addScriptTag({path:path.resolve(three)})
    for(const f of ['professor.js','cena.js']){
      const file=path.join(src,f)
      if(fs.existsSync(file)) await page.addScriptTag({path:file})
    }
    if(error) throw error
    await page.evaluate(({planos,fps})=>{
      const canvas=document.querySelector('canvas'), c=canvas.getContext('2d',{alpha:false})
      if(typeof window.cena!=='function')throw Error('Defina window.cena')
      function legenda(s) {
        if(!s)return
        c.font='bold 36px Arial, sans-serif'
        const lines=['']
        for(const word of s.split(/\s+/)){
          const test=(lines.at(-1)+' '+word).trim()
          if(c.measureText(test).width>558)lines.push(word)
          else lines[lines.length-1]=test
        }
        if(lines.length>2 || lines.some(x=>!x||c.measureText(x).width>558))
          throw Error('Encurte a legenda: '+s)
        const w=Math.ceil(Math.max(...lines.map(s=>c.measureText(s).width)))+42
        const h=lines.length*44+24
        c.beginPath()
        c.roundRect(345-w/2,1060-h,w,h,18)
        c.fillStyle='rgba(11,22,37,0.93)'
        c.fill()
        c.fillStyle='white'
        c.textAlign='center'
        c.textBaseline='middle'
        lines.forEach((s,i)=>c.fillText(s,345,1060-h+35+44*i))
      }
      // Falhar cedo, inclusive se a prova não mostrar uma legenda problemática.
      for(const b of planos)for(const s of b.frases)legenda(s)
      window.frame=(p,k)=>{
        const b=planos[p], m=b.marcas
        const i=b.frases.findIndex((s,j)=>k>=m[j] && k<m[j+1])
        c.save()
        c.setTransform(1.5,0,0,1.5,0,0)
        c.fillStyle='#122237'
        c.fillRect(0,0,720,1280)
        c.save()
        window.cena(c,p,k/Math.max(1,b.n-1),(b.inicio+k)/fps,m.map(q=>q/b.n),
          {i,k,n:b.n,texto:b.frases[i]||'',fps,quadros:m})
        c.restore()
        legenda(b.frases[i])
        c.restore()
        return canvas.toDataURL('image/jpeg',.95).split(',')[1]
      }
    },tl)
    const grab=async(p,ks)=>{
      const images=await page.evaluate(([p,ks])=>ks.map(k=>frame(p,k)),[p,ks])
      if(error) throw error
      return images.map(d=>Buffer.from(d,'base64'))
    }
    const input=['-nostdin','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','pipe:0']
    if(mode==='--prova'){
      const sheet=[]
      for(const [p,b] of tl.planos.entries())sheet.push(...await grab(p,[p?Math.floor(b.n*.19):0,Math.floor(b.n*.71)]))
      execFileSync(ff,['-y',...input,'-vf','scale=216:384,tile=5x4','-frames:v','1','-q:v','2','-update','1','prova.jpg'],
        {input:Buffer.concat(sheet),cwd:out,windowsHide:true})
      console.log('20 amostras em '+path.join(out,'prova.jpg'))
      return
    }
    const final=path.join(out,'silencioso.mp4')
    const tmp=path.join(out,'parcial-'+process.pid+'.mp4')
    const proc=spawn(ff,['-n',...input,'-an','-filter_threads','2','-vf',
      'scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p',
      '-c:v','libx264','-preset','veryfast','-crf','18','-threads','4','-colorspace','bt709',
      '-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',tmp],
      {stdio:['pipe','ignore','inherit'],windowsHide:true})
    const closed=new Promise(resolve=>{
      proc.on('error',e=>{error=e})
      proc.on('close',resolve)
    })
    proc.stdin.on('error',e=>{error=e})
    try{
      for(const [p,b] of tl.planos.entries()){
        for(let k=0;k<b.n;k+=4){
          const ks=Array.from({length:Math.min(4,b.n-k)},(_,i)=>k+i)
          for(const jpg of await grab(p,ks)){
            if(error)throw error
            if(!proc.stdin.write(jpg))await once(proc.stdin,'drain')
          }
        }
        console.log((p+1)+'/10 '+b.capitulo)
      }
    }finally{
      proc.stdin.end()
      const status=await closed
      if(error)throw error
      if(status!==0)fail('FFmpeg encerrou com código '+status)
    }
    fs.renameSync(tmp,final)
    console.log(final)
  }finally{await browser.close()}
}
module.exports={clock,stamp}
if(require.main===module)main().catch(e=>{console.error(e.message);process.exitCode=1})

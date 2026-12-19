// Demonstração original. Geometria em 3D, contagem e textos em 2D.
window.cena = (() => {
  const T=window.THREE
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
  renderer.setSize(1080,1920,false)
  const scene=new T.Scene()
  const camera=new T.OrthographicCamera(-2,2,32/9,-32/9,.1,60)
  const key=new T.DirectionalLight(0xfff4de,2.65)
  key.position.set(3,8,5)
  scene.add(key,new T.HemisphereLight(0xe4f2ff,0x9fb2d3,1.8))
  const box=new T.BoxGeometry(.985,.985,.985)
  const outlines=new T.EdgesGeometry(box)
  const ink=new T.LineBasicMaterial({color:0x093250})
  const units=Array.from({length:8},(_,j)=>{
    const m=new T.Mesh(box,new T.MeshStandardMaterial({color:j<4?0x19c6c6:0xff9235,roughness:.62}))
    m.add(new T.LineSegments(outlines,ink))
    scene.add(m)
    return m
  })
  const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
  const mix=(a,b,w)=>a+(b-a)*w
  const headings=['2 ou 8?','1 unidade','2 na frente','E atrás?','2 × 2 = 4','Mais um andar','4 + 4','2 × 2 × 2','8 unidades','E se for 3?']
  // azimute, elevação, meia-largura, centro X/Y/Z
  const poses=[
    [.73,.47,2.30,0,0,0],[.47,.46,1.55,-.5,-.5,.5],
    [.18,.23,1.78,0,-.5,.5],[.08,1.48,1.84,0,-.5,0],
    [0,1.56,1.67,0,-.5,0],[.57,.32,2.15,0,0,0],
    [.78,.38,2.37,0,0,0],[.12,.24,2.12,0,0,0],
    [.79,.59,2.43,0,0,0],[.73,.47,2.30,0,0,0]
  ]
  return (c,p,u,t,marcas,{k,quadros:m})=>{
    const travel=smooth(k/(m[1]||1))
    const [a,e,r,x,y,z]=poses[p].map((v,i)=>mix(poses[(p+9)%10][i],v,travel))
    camera.position.set(x+12*Math.cos(e)*Math.sin(a),y+12*Math.sin(e),z+12*Math.cos(e)*Math.cos(a))
    camera.lookAt(x,y,z)
    // Deixe o público contar. Aproxime só até a peça focada preencher o plano.
    camera.zoom=2/r*(1+.048*Math.sin(Math.PI*u)**2)
    camera.updateProjectionMatrix()
    const pulse=Math.sin(Math.PI*u)
    units.forEach((unit,j)=>{
      const row=(j>>1)%2
      const top=j>=4
      let w=1
      if(p===0 && j)w=1-smooth((u-.58)*2.4)
      if(p===1 && j)w=0
      if(p===2 && j)w=j===1?smooth(k/m[1]):0
      if(p===3 && j>=2)w=top?0:smooth((k-m[1]-(j-2)*8)/(m[2]-m[1]-8))
      if((p===4||p===5) && top)w=0
      if(p===6 && top)w=smooth((k-(j-4)*m[2]/4)/(m[2]/4))
      unit.visible=w>.0001
      const highlighted=(p===4 && (k<m[1]?row===0:row===1)) ||
        (p===6 && j===4+Math.floor(4*k/m[2])) || (p===8 && k>=m[2])
      unit.material.emissive.setHex(highlighted?0x5b491d:0)
      unit.scale.setScalar(p===0?w:Math.min(1,3*w))
      const spread=1+(p===0?.20*pulse:p===8?.24*pulse:0)
      unit.position.set((j%2-.5)*spread,(top?.5:-.5)*spread,(.5-row)*spread)
      if(p===2 && j===1)unit.position.x+=1.2*(1-w)
      if(p===3 && row)unit.position.z-=1.25*(1-w)
      if(p===6 && top)unit.position.y+=1.2*(1-w)
      if(p===7)unit.position.y+=(top?1:-1)*.23*pulse
    })
    const wash=c.createLinearGradient(0,0,0,1280)
    wash.addColorStop(0,'#123c54')
    wash.addColorStop(1,'#09162c')
    c.fillStyle=wash
    c.fillRect(0,0,720,1280)
    c.fillStyle='#689eae'
    for(let i=0;i<15;i++)for(let j=0;j<14;j++)c.fillRect(37+i*46,284+j*46,2,2)
    c.textAlign='center'
    c.fillStyle='#80eadc'
    c.font='bold 23px Arial'
    c.fillText('V O L U M E',360,153)
    c.font='bold 59px Arial'
    c.fillStyle='#fff3db'
    c.fillText(p===9 && k<m[2]?'2³ = 8':headings[p],360,234)
    renderer.render(scene,camera)
    c.drawImage(renderer.domElement,0,-57,720,1280)
    c.fillStyle='#73dbd3'
    c.fillRect(80,1098,560*t/60,4)
  }
})()

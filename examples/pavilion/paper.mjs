import {beat} from './scene.mjs'
const rad = Math.PI/180
export function paper(p) {
  const gather = beat(p,.23,.88)
  const wall = beat(p,.1,.76)
  const angle = rad*43*gather
  const side = rad*90*wall
  const tilt = rad*(90-64*beat(p,.06,.93))
  const yaw = rad*23*beat(p,.32,.94)
  const nodes = [[0,0]]
  for(let i=0;i<8;i++){
    const [x,h]=nodes[i]
    const length=i===0||i===7?145:82
    const q=i===0?side:i===7?-side:i%2?angle:-angle
    nodes.push([x+length*Math.cos(q), h+length*Math.sin(q)])
  }
  const halfH=Math.max(...nodes.map(n=>n[1]))/2
  const points=nodes.map(([x,h])=>[-154,154].map(d=>{
    const dx=x-nodes[8][0]/2
    const u=450+dx*Math.cos(yaw)+d*Math.sin(yaw)
    const v=260+(d*Math.cos(yaw)-dx*Math.sin(yaw))*Math.sin(tilt)-(h-halfH)*Math.cos(tilt)
    return u.toFixed(2)+','+v.toFixed(2)
  }))
  const faces=Array.from({length:8},(_,j)=>{
    const i=7-j
    const target=i===0||i===7?[136,160,183]:i%2?[186,210,217]:[255,254,249]
    const q=i===0||i===7?wall:gather
    return {
      fill:'rgb('+target.map((c,k)=>Math.round(c*q+[255,254,249][k]*(1-q))).join(',')+')',
      coords:[points[i][0],...points[i+1],points[i][1]].join(' ')
    }
  })
  return {faces, crease:points[4].join(' ')}
}

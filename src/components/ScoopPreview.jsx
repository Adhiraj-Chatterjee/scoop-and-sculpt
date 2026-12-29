import {useId,memo} from 'react'
import {flavors,vessels} from '../catalog'

const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const wave=i=>Math.abs(Math.sin(i*78.233+1.3)*43758.54)%1
const sauce="M-86 -14 Q-70 -88 3 -86 Q63 -85 83 -25 Q86 -9 77 -8 C65 -8 77 -36 60 -32 C43 -28 69 21 48 23 C32 25 50 -24 23 -22 C6 -21 16 -7 4 -7 C-13 -6 2 -30 -19 -27 C-40 -24 -22 9 -38 11 C-58 12 -35 -43 -61 -34 C-76 -28 -69 -8 -86 -14Z"

function Crumble({honey=false,small=false}){
  const colors=honey?['#f39816','#ffcb4d','#bd550b']:['#849421','#c3d456','#546523']
  return series(small?17:40,i=>{
    const x=(wave(i)-.5)*(small?86:145)
    const y=small?wave(i+56)*46-20:-84+46*wave(i+56)+x*x/170
    return <g key={i} transform={'translate('+x+' '+y+') rotate('+wave(i+70)*360+') scale('+(small?1.35:.45+wave(i+8))+')'}>
      <path d="M-7 -4L1 -6 8 -1 6 5 -6 4Z" fill={colors[i%3]}/>
      <path d="M-7 -4L1 -6 8 -1 0 0Z" fill="#fff9b3" opacity=".65"/>
      <path d="M0 0L8 -1 6 5 -6 4Z" fill="#63260a" opacity=".29"/>
    </g>
  })
}
export function ToppingIcon({i}){
  const color=i===1?'#642b16':'#d77719'
  return <svg viewBox="-60 -43 120 86" aria-hidden="true">
    {i%2===0?<Crumble small honey={i===2}/>:<g transform="rotate(-12)">
      <path d="M-45 15C-32 0 24 -22 25 -27S-36 -24 -30 -18S48 -8 44 0S-28 18 -19 23Q-10 29 36 23" stroke={color} strokeWidth="15" fill="none" strokeLinecap="round"/>
      <path d="M-44 11L-6 -10M-23 -22L5 -25M-6 -19L34 -8M0 12L37 1M-12 21L15 21" stroke="#fff" opacity=".55" strokeWidth="3" strokeLinecap="round"/>
    </g>}
  </svg>
}
function Base({v,id}){
  const paint=k=>'url(#'+id+k+')'
  return <>
    <defs>
      <linearGradient id={id+'cone'}><stop stopColor="#a04814"/><stop offset=".28" stopColor="#ffca70"/><stop offset=".6" stopColor="#e68c32"/><stop offset="1" stopColor="#833007"/></linearGradient>
      <linearGradient id={id+'cup'}><stop stopColor="#c28074"/><stop offset=".24" stopColor="#fff1df"/><stop offset=".66" stopColor="#ffc2b2"/><stop offset="1" stopColor="#b96862"/></linearGradient>
      <radialGradient id={id+'bun'} cx=".4" cy=".28" r=".72"><stop stopColor="#fff3b3"/><stop offset=".54" stopColor="#f7a641"/><stop offset=".89" stopColor="#a73609"/><stop offset="1" stopColor="#632109"/></radialGradient>
      <pattern id={id+'grid'} width="24" height="28" patternUnits="userSpaceOnUse">
        {['#782c02','#ffc16d','#ffe0a1'].map((c,i)=><path key={c} d="M0 0L24 28M24 0L0 28" transform={'translate(0 '+(1-i)+')'} stroke={c} strokeWidth={[7,5,2][i]}/>)}
      </pattern>
    </defs>
    {v===0?<g>
      <path id={id+'shape'} d="M-88 -7Q0 -35 88 -7L4 211Q0 220 -4 211Z" fill={paint('cone')}/>
      <path d="M-88 -7Q0 -35 88 -7L4 211Q0 220 -4 211Z" fill={paint('grid')} opacity=".78"/>
      <path d="M-88 -7Q0 -35 88 -7L4 211Q0 220 -4 211Z" fill={paint('cone')} style={{mixBlendMode:'multiply'}} opacity=".62"/>
      <path d="M-86 0Q0 26 86 0" stroke={paint('cone')} strokeWidth="15" fill="none"/>
    </g>:v===1?<g fill={paint('bun')}>
      <rect x="-132" y="-52" width="264" height="140" rx="72"/>
      {[-79,0,79].map(x=><ellipse key={x} cx={x} cy="28" rx="58" ry="64"/>)}
      <path d="M-115 12Q0 55 114 12" stroke="#ffe5a0" strokeWidth="12" fill="none"/>
    </g>:<g fill={paint('cup')}>
      <ellipse cy="99" rx="71" ry="13"/>
      <path d="M-117 0Q-105 113 0 104Q105 113 117 0Z"/>
      <ellipse rx="119" ry="25" fill="#995043" stroke={paint('cup')} strokeWidth="10"/>
      <path d="M-98 38Q0 79 98 38" stroke="#fff5dc" strokeWidth="5" fill="none"/>
    </g>}
  </>
}
export function VesselIcon({v}){
  const id=useId()
  return <svg viewBox={v===0?'-115 -35 230 260':'-155 -115 310 265'} aria-hidden="true"><Base v={v} id={id}/></svg>
}
function Scoop({i,y,x,scale,t,id,detail}){
  const [name,,,light,mid,deep]=flavors[i]
  const fill='url(#'+id+')'
  return <g transform={'translate('+x+' '+y+') scale('+scale+')'}>
    <defs>
      <radialGradient id={id} cx=".34" cy=".22" r=".81">
        <stop stopColor={light}/><stop offset=".62" stopColor={mid}/><stop offset=".96" stopColor={deep}/><stop offset="1" stopColor={mid}/>
      </radialGradient>
    </defs>
    <ellipse cy="34" rx="86" ry="27" fill="#46130a" opacity=".33" style={{filter:'blur(7px)'}}/>
    <g filter={detail?'url(#texture)':'none'}>
      <path fill={fill} d="M-96 7C-97 -115 91 -119 96 4Q118 39 83 39Q64 59 33 48Q6 67 -23 51Q-56 62 -71 43Q-112 46 -96 7Z"/>
      {series(14,k=><ellipse key={k} cx={k*14-91} cy={23+20*Math.sin(k*.246)} rx={11+wave(k)*8} ry={10+wave(k+2)*9} fill={fill} opacity=".58"/>)}
      {detail&&series(55,k=>{
        const a=wave(k+10)*6.28,r=82*Math.sqrt(wave(k+5))
        return <ellipse key={k} cx={r*Math.cos(a)} cy={r*.71*Math.sin(a)-14} rx={wave(k)*3+.7} ry={wave(k+9)*2+1} fill={k%3?deep:light} opacity={.14+wave(k)*.4}/>
      })}
    </g>
    <path className="drip" d="M-62 33Q-53 37 -55 57C-56 76 -39 74 -42 59Q-46 37 -32 37" fill={mid}/>
    <path d="M-82 -6Q-77 -38 -53 -48" stroke="white" strokeLinecap="round" strokeWidth="7" opacity=".4" fill="none"/>
    {[1,3].map(n=>t.includes(n)&&<g key={n} transform={n===3?'translate(-6 -9) scale(.85)':''}>
      <path d={sauce} fill={n===1?'#542313':'#ca5e0e'} stroke={n===1?'#3a130b':'#a94e0a'} strokeWidth="2"/>
      <path d="M-72 -42Q-40 -87 14 -77M42 -68Q54 -63 60 -55M45 -12L46 12M-43 -15L-43 1" stroke="#fff5dc" strokeWidth="4" opacity=".55" strokeLinecap="round" fill="none"/>
    </g>)}
    {t.includes(0)&&<Crumble/>}{t.includes(2)&&<Crumble honey/>}
  </g>
}
export default memo(function ScoopPreview({v,s,t,detail=false}){
  const id=useId()
  const bottom=[220,108,125][v],top=Math.max(0,s.length-1)*80+135
  const h=top+bottom+30
  return <svg className="dessert" viewBox={[-h*.5,-top,h,h].join(' ')} role="img" aria-label={[vessels[v][0],...s.map(i=>flavors[i][0])].join(', ')}>
    {detail&&<defs><filter id="texture" x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".12" numOctaves="4" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="12" xChannelSelector="R" yChannelSelector="G" result="rough"/>
      <feColorMatrix in="noise" type="saturate" values="0"/>
      <feComposite in2="rough" operator="in"/>
      <feBlend in2="rough" mode="soft-light"/>
    </filter></defs>}
    <ellipse cy={bottom+6} rx="82" ry="9" fill="#713712" opacity=".25" style={{filter:'blur(6px)'}}/>
    <g transform={v===0?'rotate(9 0 45)':''} style={{isolation:'isolate'}}>
      <Base v={v} id={id}/>
      {s.map((i,k)=><Scoop key={k+':'+i} i={i} y={-30-k*80} x={[0,-8,3][k]} scale={1.08-.075*k} t={k===s.length-1?t:[]} id={id+'s'+k} detail={detail}/>)}
    </g>
  </svg>
})

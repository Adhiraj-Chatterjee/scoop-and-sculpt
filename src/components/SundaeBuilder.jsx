import {useState} from 'react'
import {Check,Shuffle,RotateCcw,ShoppingBag} from 'lucide-react'
import {custom,flavors,vessels,toppings,toggle} from '../catalog'
import ScoopPreview,{VesselIcon,ToppingIcon} from './ScoopPreview'
import RadialGauge from './RadialGauge'

export default function SundaeBuilder({add}){
  const [v,setV]=useState(0)
  const [s,setS]=useState([3,2,1])
  const [t,setT]=useState([0,1])
  const item=custom({v,s,t})
  function surprise(){
    const pool=flavors.map((_,i)=>i)
    setS(Array.from({length:3},()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0]))
    setT([Math.floor(Math.random()*4)])
    setV(Math.floor(Math.random()*3))
  }
  return <>
    <div className="heading">
      <h1>Build your <i>sundae</i></h1>
      <button className="reset" onClick={()=>{setV(0);setS([]);setT([])}}><RotateCcw/>Reset</button>
    </div>
    <div className="studio">
      <section aria-label="Live preview" className="preview shadow-neu-card">
        <div className="live"><b/>Live preview</div>
        <svg className="doodles" viewBox="0 0 440 500" aria-hidden="true">
          {[[92,136,1],[125,107,.5],[357,314,1.1],[332,346,.42],[80,326,.48],[367,145,.56]].map(([x,y,r])=>
            <path key={x} transform={'translate('+x+' '+y+') scale('+r+')'} d="M0 -21Q2 -3 16 0Q2 2 0 21Q-2 2 -16 0Q-2 -3 0 -21Z" fill={r<.6?'#df8966':'#fffaf1'}/>)}
        </svg>
        <ScoopPreview {...{v,s,t}} detail/>
        <button className="surprise shadow-neu-flat" onClick={surprise}><Shuffle/>Surprise me</button>
      </section>
      <section className="controls shadow-neu-card" aria-label="Sundae options">
        <div>
          <h2><b>1</b>Choose your base</h2>
          <div className="rocker shadow-neu-pressed">
            {vessels.map(([name],i)=><button key={name} aria-pressed={v===i} onClick={()=>setV(i)}><VesselIcon v={i}/>{name}</button>)}
          </div>
        </div>
        <div>
          <h2><b>2</b>Pick your scoops<small>{s.length} / 3 scoops</small></h2>
          <div className="flavors">
            {flavors.map(([name,,,light,mid,deep],i)=><button key={name} aria-pressed={s.includes(i)} onClick={()=>setS(toggle(s,i,3))}>
              <span className={s.includes(i)?'shadow-neu-pressed':'shadow-neu-flat'}>
                <i style={{background:'radial-gradient(circle at 32% 22%,'+light+','+mid+' 53%,'+deep+')'}}/>
                {s.includes(i)&&<Check/>}
              </span>{name}</button>)}
          </div>
        </div>
        <div>
          <h2><b>3</b>Toppings &amp; drizzle<small>Optional</small></h2>
          <div className="pads">
            {toppings.map(([name,,,color],i)=><button key={name} className={t.includes(i)?'shadow-neu-pressed':'shadow-neu-flat'} aria-pressed={t.includes(i)} onClick={()=>setT(toggle(t,i).sort())}>
              <i style={{'--led':color}}/><ToppingIcon i={i}/><span>{name}</span>
            </button>)}
          </div>
        </div>
        <div className="summary">
          <RadialGauge {...item}/>
          <button className="primary" disabled={!s.length} onClick={()=>add(item)}><ShoppingBag/>{s.length?'Add to tray':'Pick a scoop'}</button>
        </div>
      </section>
    </div>
  </>
}

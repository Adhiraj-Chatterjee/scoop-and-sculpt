import {useState} from 'react'
import {Plus} from 'lucide-react'
import {menu,categories,money} from '../catalog'
import ScoopPreview from './ScoopPreview'

export default function MenuGrid({add}){
  const [filter,setFilter]=useState(0)
  return <>
    <div className="heading"><h1>Dessert <i>menu</i></h1></div>
    <div className="switch filters shadow-neu-pressed">
      {categories.map((name,i)=><button key={name} aria-pressed={filter===i} onClick={()=>setFilter(i)}>{name}</button>)}
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-9">
      {menu.filter(x=>!filter||x.category===filter).map(item=>
        <article key={item.id} className="shadow-neu-card rounded-[30px] p-6">
          <ScoopPreview {...item}/>
          <h2>{item.name}</h2><p>{item.notes}</p>
          <div className="flex items-center justify-between mt-5 text-xl">
            <b>{money(item.price)}</b><button className="primary round" aria-label={'Add '+item.name} onClick={()=>add(item)}><Plus/></button>
          </div>
        </article>)}
    </div>
  </>
}

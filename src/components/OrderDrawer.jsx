import {useEffect,useRef,useState} from 'react'
import {Plus,Minus,X,Check,ShoppingBag,Trash2} from 'lucide-react'
import {adjust,money} from '../catalog'
import ScoopPreview from './ScoopPreview'

export default function OrderDrawer({items,setItems,close,offline}){
  const ref=useRef(null)
  const [done,setDone]=useState(false)
  useEffect(()=>{
    const dialog=ref.current
    dialog.showModal()
    return ()=>dialog.close()
  },[])
  const total=items.reduce((n,x)=>n+x.price*x.qty,0)
  return <dialog ref={ref} aria-labelledby="tray-title" onCancel={close} onClick={e=>{if(e.target===ref.current)close()}}>
    <div className="flex flex-col h-full p-6 gap-6">
      <div className="flex justify-between items-center">
        <h2 id="tray-title">My tray</h2><button className="round shadow-neu-flat" onClick={close} aria-label="Close tray"><X/></button>
      </div>
      {offline&&<p>Storage unavailable. Your tray lasts until you reload.</p>}
      {items.length?<><div className="overflow-y-auto grow p-3 -mx-3">
        {items.map(item=>{
          const change=n=>setItems(rows=>adjust(rows,item,n))
          return <div key={item.id} className="shadow-neu-flat rounded-3xl mb-6 p-4">
            <div className="flex items-center gap-3">
              <ScoopPreview {...item}/>
              <div><b>{item.name}</b>
                <div className="flex gap-2 flex-wrap mt-2">{item.badges?.map((x,i)=><small key={i} className="shadow-neu-pressed px-3 py-1 rounded-full">{x}</small>)}</div>
              </div>
            </div>
            <div className="flex gap-4 items-center mt-4">
              <button aria-label={'Decrease '+item.name} className="round shadow-neu-pill" onClick={()=>change(-1)}>{item.qty===1?<Trash2/>:<Minus/>}</button>
              {item.qty}<button aria-label={'Increase '+item.name} className="round shadow-neu-pill" onClick={()=>change(1)}><Plus/></button>
              <b className="ml-auto">{money(item.price*item.qty)}</b>
            </div>
          </div>
        })}
      </div>
      <div className="flex justify-between text-xl"><b>Total</b><b>{money(total)}</b></div>
      <p>Demo checkout only. No payment or order will be sent.</p>
      <button className="primary shrink-0" onClick={()=>{setDone(true);setItems([])}}>Confirm checkout</button></>:
      <div className="m-auto text-center" role="status">
        <div className="success shadow-neu-pressed">{done?<Check/>:<ShoppingBag/>}</div>
        <h2>{done?'Demo complete!':'Your tray is empty'}</h2>
        <button className="primary mt-6 w-full" onClick={close}>Keep exploring</button>
      </div>}
    </div>
  </dialog>
}

import {useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import Navbar from './components/Navbar'
import SundaeBuilder from './components/SundaeBuilder'
import MenuGrid from './components/MenuGrid'
import OrderDrawer from './components/OrderDrawer'
import {adjust,restore} from './catalog'
import './index.css'

function read(key){
  try{return JSON.parse(localStorage.getItem(key))}catch{return null}
}
function App(){
  const [dark,setDark]=useState(()=>read('sculpt.dark')===true)
  const [items,setItems]=useState(()=>restore(read('sculpt.tray')))
  const [open,setOpen]=useState(false)
  const [menu,setMenu]=useState(false)
  const [offline,setOffline]=useState(false)
  useEffect(()=>{
    document.documentElement.classList.toggle('dark',dark)
    try{
      localStorage.setItem('sculpt.dark',JSON.stringify(dark))
      localStorage.setItem('sculpt.tray',JSON.stringify(items))
    }catch{setOffline(true)}
  },[dark,items])
  function add(item){
    setItems(rows=>adjust(rows,item,1))
    setOpen(true)
  }
  return <>
    <Navbar {...{dark,setDark,menu,setMenu}} count={items.reduce((a,x)=>a+x.qty,0)} show={()=>setOpen(true)}/>
    <main>
      <div hidden={menu}><SundaeBuilder add={add}/></div>
      {menu&&<MenuGrid add={add}/>}
    </main>
    {open&&<OrderDrawer {...{items,setItems,offline}} close={()=>setOpen(false)}/>}
  </>
}
createRoot(document.getElementById('root')).render(<App/>)

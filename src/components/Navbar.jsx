import {Sun,Moon,ShoppingBag,IceCreamCone,LayoutGrid} from 'lucide-react'
export default function Navbar({dark,setDark,menu,setMenu,count,show}){
  return <header>
    <div className="brand font-display"><svg width="39" height="50" viewBox="0 0 42 56" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
        <path fill="#efb670" d="M8 25L21 53 34 25Z"/>
        <path d="M14 28l11 12m3-12L17 40" opacity=".6"/>
        <path fill="#ff9aa6" d="M6 19C6-2 35-2 36 19C43 25 34 31 29 27C24 32 17 31 13 27C4 31-1 23 6 19Z"/>
        <path d="M13 15q1-4 6-5" stroke="white" fill="none" strokeLinecap="round"/>
      </g></svg>Scoop <i>&amp;</i> Sculpt</div>
    <nav className="switch shadow-neu-pressed" aria-label="Shop">
      <button aria-pressed={!menu} onClick={()=>setMenu(false)}><IceCreamCone/>Builder</button>
      <button aria-pressed={menu} onClick={()=>setMenu(true)}><LayoutGrid/>Menu</button>
    </nav>
    <div className="flex gap-4 items-center justify-end">
      <button className="theme shadow-neu-pressed" role="switch" aria-label="Midnight Gelato" aria-checked={dark} onClick={()=>setDark(!dark)}><Sun/><Moon/></button>
      <button className="tray shadow-neu-flat" onClick={show} aria-label={'Order tray, '+count+' items'}><ShoppingBag/><span>My tray</span><b>{count}</b></button>
    </div>
  </header>
}

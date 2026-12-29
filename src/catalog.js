export const vessels = [
  ['Waffle Cone',40,90],['Warm Brioche',70,180],['Chilled Ceramic Cup',0,0]
]
export const flavors = [
  ['Vanilla',80,120,'#fff9e5','#f6dda8','#ba824f'],
  ['Strawberry',90,115,'#ffe5df','#ff98a2','#bd384f'],
  ['Mango',90,110,'#fff6ae','#ffb529','#cf5910'],
  ['Pistachio',100,135,'#f5ffcd','#b6d47b','#557535'],
  ['Chocolate',95,150,'#daa17d','#905039','#391912'],
  ['Blueberry',95,120,'#f7e4ff','#b09cda','#59377c']
]
export const toppings = [
  ['Roasted Pistachios',30,40,'#88ab40'],['Hot Fudge',35,65,'#874527'],
  ['Honeycomb Crunch',25,55,'#f49a18'],['Salted Caramel',30,60,'#d47125']
]
export const categories=['All','Gelato & Scoops','Warm Pastries','Sundaes']
export const menu=[
  ['Alphonso Gold','Mango gelato with golden honeycomb',165,1,0,[2],[2]],
  ['Berry Cloud','Strawberry, blueberry and vanilla bean',255,3,2,[5,0,1],[]],
  ['Pistachio Bun','Toasted brioche with roasted pistachios',215,2,1,[3],[0]],
  ['Midnight Melt','Belgian chocolate with hot fudge',195,1,0,[4,4],[1]],
  ['Caramel Pillow','Warm brioche, vanilla and sea salt',185,2,1,[0],[3]],
  ['Mango Sunset','Chocolate, mango and pistachio crunch',245,3,2,[4,2],[0,1]]
].map(([name,notes,price,category,v,s,t],i)=>({name,notes,price,category,v,s,t,id:'menu'+i}))
export const money=n=>'₹'+n.toLocaleString('en-IN')
export function custom({v,s,t}){
  const parts=[vessels[v],...s.map(i=>flavors[i]),...t.map(i=>toppings[i])]
  const sum=k=>parts.reduce((a,p)=>a+p[k],0)
  return {id:JSON.stringify([v,s,t]),name:'Custom '+vessels[v][0],v,s,t,
    price:sum(1),kcal:sum(2),badges:parts.slice(1).map(p=>p[0])}
}
export function toggle(list,i,limit=Infinity){
  return list.includes(i)?list.filter(x=>x!==i):[...list,i].slice(-limit)
}
export function adjust(items,item,delta){
  const qty=(items.find(x=>x.id===item.id)?.qty||0)+delta
  if(qty<=0)return items.filter(x=>x.id!==item.id)
  if(qty===delta)return [...items,{...item,qty}]
  return items.map(x=>x.id===item.id?{...item,qty}:x)
}
export function restore(rows){
  if(!Array.isArray(rows))return []
  return rows.flatMap(row=>{
    if(!Number.isSafeInteger(row?.qty)||row.qty<1)return []
    const preset=menu.find(x=>x.id===row.id)
    if(preset)return [{...preset,qty:row.qty}]
    const valid=(xs,max)=>Array.isArray(xs)&&xs.length<=max&&xs.every(i=>Number.isInteger(i)&&i>=0&&i<max)
    if(!Number.isInteger(row.v)||!vessels[row.v]||!valid(row.s,6)||!row.s.length||row.s.length>3||!valid(row.t,4))return []
    return [{...custom(row),qty:row.qty}]
  })
}


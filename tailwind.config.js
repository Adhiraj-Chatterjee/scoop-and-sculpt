const pair=(n,b,inset='')=>[1,-1].map(s=>
  inset+' '+n*s+'px '+n*s+'px '+b+'px var(--shadow-'+(s===1?'dark':'light')+')'
).join(', ')
export default {
  darkMode:'class',
  content:['./index.html','./src/**/*.{js,jsx}'],
  theme:{extend:{
    boxShadow:{
      'neu-flat':pair(5,11),
      'neu-pressed':pair(4,8,'inset'),
      'neu-pill':pair(3,7),
      'neu-card':pair(10,24)
    },
    fontFamily:{display:['Fraunces','Georgia','serif']}
  }}
}

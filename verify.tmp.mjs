import {createServer} from 'vite'
const s=await createServer({server:{middlewareMode:true},appType:'custom',logLevel:'silent'})
const m=await s.ssrLoadModule('/src/data/products.js')
console.log(m.products.filter(p=>p.category==='Bangles').map(p=>p.name+'='+p.price+' '+!!p.showPrice))
await s.close()

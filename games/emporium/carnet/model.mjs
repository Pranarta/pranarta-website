export function buildModel(kinds){
 const ids=Object.keys(kinds),catalog={}
 const solve=(family,path,tier,index)=>{
  let cost=Infinity,winner=null
  for(const route of family.paths){
   if(route[tier]!==index)continue
   let sum=0
   for(let i=0;i<6;i++)if(path[i]!==route[i])sum+=256+(1<<(5-i))
   if(sum<cost){cost=sum;winner=route}
  }
  return winner.slice()
 }
 for(const id of ids){
  const f=kinds[id],rows=[3,6,2+f.arts.length,3,6,f.finals.length]
  const count=r=>rows[r], offset=row=>rows.slice(0,row).reduce((a,b)=>a+b,0)
  const options=(row,i)=>row===1||row===4?[i>>1]:row===2&&i>1?f.arts[i-2]:row===5?f.finals[i]:[]
  const parents=(r,i)=>options(r,i).length?options(r,i):Array.from({length:rows[r-1]||0},(_,j)=>j)
  let paths=[[]]
  for(let r=0;r<6;r++){
   const next=[]
   for(const p of paths)for(let i=0;i<count(r);i++){
    if(!r||parents(r,i).includes(p[r-1]))next.push([...p,i])
   }
   paths=next
  }
  catalog[id]={...f,rows,offset,parents,paths}
 }
 return {solve,catalog}
}
